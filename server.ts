import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI, Type, Modality } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Converts raw 16-bit PCM little-endian buffer (at 24kHz mono) into a standard playable WAV buffer
function pcmToWav(pcmBuffer: Buffer, sampleRate = 24000, numChannels = 1): Buffer {
  const wavHeader = Buffer.alloc(44);
  const totalDataLen = pcmBuffer.length;
  const totalFileLen = totalDataLen + 36;
  const byteRate = sampleRate * numChannels * 2;
  const blockAlign = numChannels * 2;

  wavHeader.write("RIFF", 0);
  wavHeader.writeUInt32LE(totalFileLen, 4);
  wavHeader.write("WAVE", 8);
  wavHeader.write("fmt ", 12);
  wavHeader.writeUInt32LE(16, 16); // SubChunk1Size (16 for PCM)
  wavHeader.writeUInt16LE(1, 20); // AudioFormat (1 for PCM)
  wavHeader.writeUInt16LE(numChannels, 22);
  wavHeader.writeUInt32LE(sampleRate, 24);
  wavHeader.writeUInt32LE(byteRate, 28);
  wavHeader.writeUInt16LE(blockAlign, 32);
  wavHeader.writeUInt16LE(16, 34); // BitsPerSample
  wavHeader.write("data", 36);
  wavHeader.writeUInt32LE(totalDataLen, 40);

  return Buffer.concat([wavHeader, pcmBuffer]);
}

// In-memory cache for audio buffers to avoid repeated TTS API calls and provide instant responses
const audioCache = new Map<string, Buffer>();

// Lazy-initialized Gemini client
let aiClient: GoogleGenAI | null = null;
function getAIClient(): GoogleGenAI | null {
  if (!aiClient && process.env.GEMINI_API_KEY) {
    aiClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// Helper to robustly call Gemini models with automatic fallback if primary model is unavailable or rate-limited
async function generateWithFallback(
  ai: GoogleGenAI,
  params: Parameters<typeof ai.models.generateContent>[0]
) {
  const primaryModel = params.model || "gemini-3.8-flash";
  const fallbackModels = ["gemini-3.1-flash-lite", "gemini-flash-latest"];
  const modelsToTry = [primaryModel, ...fallbackModels.filter((m) => m !== primaryModel)];

  let lastError: any = null;
  for (const model of modelsToTry) {
    try {
      const result = await ai.models.generateContent({
        ...params,
        model,
      });
      return result;
    } catch (err: any) {
      lastError = err;
      console.warn(`Model ${model} failed, attempting fallback:`, err.message || err);
      // Brief pause before trying fallback
      await new Promise((resolve) => setTimeout(resolve, 200));
    }
  }
  throw lastError;
}

// Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", hasAiKey: Boolean(process.env.GEMINI_API_KEY) });
});

// Native German Audio Pronunciation Endpoint
app.get("/api/dictionary/audio", async (req, res) => {
  try {
    const text = typeof req.query.text === "string" ? req.query.text.trim() : "";
    if (!text) {
      return res.status(400).json({ error: "Text parameter is required" });
    }

    const safeText = text.slice(0, 250);
    const voice =
      typeof req.query.voice === "string" &&
      ["Kore", "Fenrir", "Puck", "Charon", "Zephyr"].includes(req.query.voice)
        ? req.query.voice
        : "Kore";

    const cacheKey = `${voice}:${safeText.toLowerCase()}`;
    const cached = audioCache.get(cacheKey);
    if (cached) {
      res.setHeader("Content-Type", "audio/wav");
      res.setHeader("Content-Length", cached.length);
      res.setHeader("Cache-Control", "public, max-age=86400, immutable");
      return res.send(cached);
    }

    const ai = getAIClient();
    if (!ai) {
      return res.status(503).json({ error: "TTS service unavailable (missing API key)" });
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.1-flash-tts-preview",
      contents: [
        {
          parts: [{ text: safeText }],
        },
      ],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName: voice },
          },
        },
      },
    });

    const pcmBase64 = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (!pcmBase64) {
      return res.status(502).json({ error: "No audio stream returned from TTS model" });
    }

    const pcmBuffer = Buffer.from(pcmBase64, "base64");
    const wavBuffer = pcmToWav(pcmBuffer, 24000, 1);

    // Store in cache (limit cache size to prevent memory leaks)
    if (audioCache.size > 500) {
      const firstKey = audioCache.keys().next().value;
      if (firstKey) audioCache.delete(firstKey);
    }
    audioCache.set(cacheKey, wavBuffer);

    res.setHeader("Content-Type", "audio/wav");
    res.setHeader("Content-Length", wavBuffer.length);
    res.setHeader("Cache-Control", "public, max-age=86400, immutable");
    return res.send(wavBuffer);
  } catch (err: any) {
    console.error("Audio generation error:", err);
    return res
      .status(500)
      .json({ error: "Audio generation failed: " + (err.message || "Unknown error") });
  }
});

const BUILTIN_LEXICON: Record<string, any> = {
  ball: {
    german: "Ball",
    article: "der",
    plural: "die Bälle",
    partOfSpeech: "noun",
    level: "A1",
    english: ["ball"],
    ipa: "[bal]",
    definitionDe: "Ein runder Gegenstand, meist aus Leder, Gummi oder Kunststoff, mit dem man verschiedene Sportarten spielt.",
    examples: [
      { german: "Die Kinder spielen im Garten mit dem Ball.", english: "The children are playing in the garden with the ball." },
      { german: "Er wirft den Ball hoch in die Luft.", english: "He throws the ball high into the air." },
      { german: "Welcher Ball ist für Fußball am besten?", english: "Which ball is best for soccer?" }
    ],
    mnemonicOrTip: "Maskulin: der Ball. Plural mit Umlaut: die Bälle. Sportarten: Fußball, Basketball, Tennisball."
  },
  haus: {
    german: "Haus",
    article: "das",
    plural: "die Häuser",
    partOfSpeech: "noun",
    level: "A1",
    english: ["house", "home", "building"],
    ipa: "[haʊ̯s]",
    definitionDe: "Ein Gebäude, in dem Menschen wohnen oder arbeiten.",
    examples: [
      { german: "Wir wohnen in einem kleinen Haus mit Garten.", english: "We live in a small house with a garden." },
      { german: "Ich bin müde und gehe jetzt nach Hause.", english: "I am tired and going home now." }
    ],
    mnemonicOrTip: "Neutrum: das Haus. Plural: die Häuser. Redewendungen: zu Hause (at home), nach Hause (homeward)."
  },
  buch: {
    german: "Buch",
    article: "das",
    plural: "die Bücher",
    partOfSpeech: "noun",
    level: "A1",
    english: ["book"],
    ipa: "[buːx]",
    definitionDe: "Eine gebundene Sammlung beschriebener oder bedruckter Blätter.",
    examples: [
      { german: "Ich lese jeden Abend ein spannendes Buch.", english: "I read an exciting book every evening." }
    ],
    mnemonicOrTip: "Neutrum: das Buch. Plural mit Umlaut: die Bücher. Kompositum: das Wörterbuch."
  },
  hund: {
    german: "Hund",
    article: "der",
    plural: "die Hunde",
    partOfSpeech: "noun",
    level: "A1",
    english: ["dog", "hound"],
    ipa: "[hʊnt]",
    definitionDe: "Ein vierbeiniges Haustier, oft der beste Freund des Menschen genannt.",
    examples: [
      { german: "Unser Hund bellt fröhlich im Garten.", english: "Our dog is barking cheerfully in the garden." }
    ],
    mnemonicOrTip: "Maskulin: der Hund. Plural: die Hunde."
  },
  katze: {
    german: "Katze",
    article: "die",
    plural: "die Katzen",
    partOfSpeech: "noun",
    level: "A1",
    english: ["cat"],
    ipa: "[ˈkat͡sə]",
    definitionDe: "Ein kleines Haustier mit weichem Fell, das schnurrt und Mäuse fängt.",
    examples: [
      { german: "Die Katze schläft gerne in der Sonne.", english: "The cat likes to sleep in the sun." }
    ],
    mnemonicOrTip: "Feminin: die Katze. Plural: die Katzen."
  },
  muede: {
    german: "müde",
    partOfSpeech: "adjective",
    level: "A1",
    english: ["tired", "sleepy"],
    ipa: "[ˈmyːdə]",
    definitionDe: "Das Bedürfnis nach Schlaf habend; erschöpft.",
    examples: [
      { german: "Ich bin so müde, ich gehe jetzt ins Bett.", english: "I am so tired, I am going to bed now." }
    ],
    mnemonicOrTip: "Umlaut ü mit gerundeten Lippen aussprechen. Steigerung: müder, am müdesten."
  },
  müde: {
    german: "müde",
    partOfSpeech: "adjective",
    level: "A1",
    english: ["tired", "sleepy"],
    ipa: "[ˈmyːdə]",
    definitionDe: "Das Bedürfnis nach Schlaf habend; erschöpft.",
    examples: [
      { german: "Ich bin so müde, ich gehe jetzt ins Bett.", english: "I am so tired, I am going to bed now." }
    ],
    mnemonicOrTip: "Umlaut ü mit gerundeten Lippen aussprechen. Steigerung: müder, am müdesten."
  }
};

// AI Dictionary Lookup Endpoint
app.post("/api/dictionary/lookup", async (req, res) => {
  const rawWord = req.body?.word;
  const trimmedWord = typeof rawWord === "string" ? rawWord.trim().slice(0, 80) : "";

  try {
    if (!trimmedWord) {
      return res.status(400).json({ error: "Word parameter is required" });
    }

    const ai = getAIClient();

    if (!ai) {
      return res.status(503).json({
        error: "AI service temporarily unavailable (API key not configured)",
      });
    }

    const prompt = `You are an authoritative German lexicographer and German language teacher. Analyze the German word or English query: "${trimmedWord}".
Provide comprehensive, strictly accurate grammatical details.
If the query is in English, provide the standard German translation as the primary entry.
For nouns: Always specify the correct definite article (der, die, or das) and the plural form with article (e.g. "die Häuser").
For verbs: Specify the 3rd person singular present, Präteritum (simple past), Partizip II (past participle), and whether it takes 'haben' or 'sein'.
For prepositions: Specify whether it governs Akkusativ, Dativ, Genitiv, or is a Wechselpräposition.
If it is a compound noun (Kompositum), break it down into its constituent words with meanings.
Give 2 to 3 clear, authentic German example sentences with natural English translations.
Assign the standard CEFR proficiency level (A1, A2, B1, B2, C1, or C2).
Include a helpful memory tip or mnemonic if possible.`;

    const response = await generateWithFallback(ai, {
      model: "gemini-3.8-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            german: { type: Type.STRING, description: "German word in standard form" },
            article: {
              type: Type.STRING,
              description: "For nouns: der, die, or das. Empty string or null if not a noun.",
            },
            plural: {
              type: Type.STRING,
              description: "Plural form including article (e.g., die Bücher) or n/a",
            },
            partOfSpeech: {
              type: Type.STRING,
              description: "noun, verb, adjective, adverb, preposition, conjunction, idiom, or expression",
            },
            level: {
              type: Type.STRING,
              description: "CEFR level: A1, A2, B1, B2, C1, or C2",
            },
            english: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Common English translations",
            },
            ipa: {
              type: Type.STRING,
              description: "IPA phonetic transcription (e.g. [ˈapfl̩])",
            },
            definitionDe: {
              type: Type.STRING,
              description: "Simple German explanation / definition",
            },
            examples: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  german: { type: Type.STRING },
                  english: { type: Type.STRING },
                },
                required: ["german", "english"],
              },
              description: "2-3 authentic example sentences",
            },
            verbDetails: {
              type: Type.OBJECT,
              properties: {
                present3rd: { type: Type.STRING, description: "er/sie/es form, e.g. sieht" },
                pastPrateritum: { type: Type.STRING, description: "Präteritum, e.g. sah" },
                pastParticiple: { type: Type.STRING, description: "Partizip II, e.g. gesehen" },
                auxiliary: { type: Type.STRING, description: "haben or sein" },
                isSeparable: { type: Type.BOOLEAN, description: "True if separable prefix verb" },
                isReflexive: { type: Type.BOOLEAN, description: "True if reflexive (sich)" },
              },
            },
            prepositionCase: {
              type: Type.STRING,
              description: "Akkusativ, Dativ, Genitiv, Wechselpräposition (Akk/Dat), or null",
            },
            compoundParts: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  part: { type: Type.STRING },
                  meaning: { type: Type.STRING },
                },
                required: ["part", "meaning"],
              },
              description: "Compound noun breakdown if applicable",
            },
            synonyms: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            antonyms: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            mnemonicOrTip: {
              type: Type.STRING,
              description: "Mnemonic or article memory rule to remember the word/gender",
            },
          },
          required: ["german", "partOfSpeech", "level", "english", "examples"],
        },
      },
    });

    const text = response.text?.trim();
    if (!text) {
      return res.status(502).json({ error: "Empty response from language model" });
    }

    const data = JSON.parse(text);
    return res.json({ result: data });
  } catch (err: any) {
    console.error("Dictionary lookup error:", err);
    // If external AI fails or has 503 spike, check if word is in built-in lexicon
    const normalizedKey = trimmedWord.toLowerCase().trim();
    if (BUILTIN_LEXICON[normalizedKey]) {
      return res.json({ result: BUILTIN_LEXICON[normalizedKey] });
    }

    return res.status(500).json({
      error: "Failed to look up word: " + (err.message || "Unknown error"),
    });
  }
});

// AI Grammar Breakdown / Conjugation Table generator
app.post("/api/dictionary/explain-grammar", async (req, res) => {
  try {
    const { word } = req.body;
    if (!word) {
      return res.status(400).json({ error: "Word is required" });
    }

    const ai = getAIClient();
    if (!ai) {
      return res.status(503).json({ error: "AI service not available" });
    }

    const prompt = `Provide an exhaustive, accurate grammatical table and practical usage note for the German word "${word}".
If it is a verb, include:
- Conjugation tables with columns: ["Person", "Präsens", "Präteritum", "Perfekt"] covering all persons: ich, du, er/sie/es, wir, ihr, sie/Sie
- Imperative forms (du, ihr, Sie) and auxiliary verb (haben/sein)
- Whether it is separable or reflexive with examples
If it is a noun, include:
- Declension table across the 4 German cases (Nominativ, Genitiv, Dativ, Akkusativ) with columns: ["Kasus", "Singular (bestimmt)", "Singular (unbestimmt)", "Plural (bestimmt)"]
- Exact endings for Genitiv Singular (e.g. -s/-es) and Dativ Plural (e.g. -n/-en)
- Gender rule explanation (why it has der/die/das if applicable, e.g. suffix -ung, -heit, -keit, -schaft, etc.)
If it is an adjective or preposition, explain its declension/comparative or case government with clear examples.`;

    const response = await generateWithFallback(ai, {
      model: "gemini-3.8-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are a concise German grammar expert. Return structured, beautifully formatted JSON.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            summary: { type: Type.STRING },
            tables: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  heading: { type: Type.STRING },
                  columns: { type: Type.ARRAY, items: { type: Type.STRING } },
                  rows: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING },
                    },
                  },
                },
                required: ["heading", "columns", "rows"],
              },
            },
            keyNotes: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
          },
          required: ["title", "summary", "tables", "keyNotes"],
        },
      },
    });

    const text = response.text?.trim();
    if (!text) {
      return res.status(502).json({ error: "No response received" });
    }

    const data = JSON.parse(text);
    return res.json({ result: data });
  } catch (err: any) {
    console.error("Explain grammar error:", err);
    return res.status(500).json({ error: err.message || "Server error" });
  }
});

// Vite Middleware for development, static serve for production
async function start() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

start();
