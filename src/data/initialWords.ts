import { GermanWord } from '../types';

export const INITIAL_WORDS: GermanWord[] = [
  // User Example Noun
  {
    id: 'w-gepaeckabfertigung',
    german: 'Gepäckabfertigung',
    article: 'die',
    plural: 'die Gepäckabfertigungen',
    partOfSpeech: 'noun',
    level: 'B1',
    english: ['baggage check-in', 'baggage handling', 'handling of baggage', 'luggage check-in'],
    ipa: '[ɡəˈpɛkʔapˌfɛʁtɪɡʊŋ]',
    definitionDe: 'Prozess der Bearbeitung und Kontrolle von Gepäck an Flughäfen oder Bahnhöfen.',
    category: 'Travel & Transport',
    compoundParts: [
      { part: 'Gepäck', meaning: 'luggage / baggage' },
      { part: 'Abfertigung', meaning: 'clearance / check-in / handling' }
    ],
    examples: [
      { german: 'Die Gepäckabfertigung öffnet zwei Stunden vor dem Abflug.', english: 'Baggage check-in opens two hours before departure.' },
      { german: 'Am Schalter für die Gepäckabfertigung gab es eine lange Warteschlange.', english: 'There was a long queue at the baggage handling counter.' }
    ],
    mnemonicOrTip: 'Nouns ending in -ung are always feminine ("die"). E.g. die Abfertigung, die Wohnung, die Zeitung.'
  },
  // A1 Nouns
  {
    id: 'w-1',
    german: 'Apfel',
    article: 'der',
    plural: 'die Äpfel',
    partOfSpeech: 'noun',
    level: 'A1',
    english: ['apple'],
    ipa: '[ˈapfl̩]',
    definitionDe: 'Eine runde, knackige Frucht, die auf Bäumen wächst.',
    category: 'Food & Drink',
    examples: [
      { german: 'Ich esse jeden Morgen einen frischen Apfel.', english: 'I eat a fresh apple every morning.' },
      { german: 'Die Äpfel in diesem Korb sind rot und süß.', english: 'The apples in this basket are red and sweet.' }
    ],
    mnemonicOrTip: 'Nouns ending in -el that denote fruits or masculine tools often take "der". Think: Der Apfel fällt nicht weit vom Stamm.'
  },
  {
    id: 'w-2',
    german: 'Sonne',
    article: 'die',
    plural: 'die Sonnen',
    partOfSpeech: 'noun',
    level: 'A1',
    english: ['sun'],
    ipa: '[ˈzɔnə]',
    definitionDe: 'Der Stern im Zentrum unseres Sonnensystems; spendet Licht und Wärme.',
    category: 'Nature & Weather',
    examples: [
      { german: 'Heute scheint die Sonne den ganzen Tag.', english: 'Today the sun is shining all day.' },
      { german: 'Wir sitzen gerne in der Sonne.', english: 'We like sitting in the sun.' }
    ],
    mnemonicOrTip: 'Most German two-syllable nouns ending in -e are feminine ("die"). E.g. die Sonne, die Lampe, die Blume.'
  },
  {
    id: 'w-3',
    german: 'Buch',
    article: 'das',
    plural: 'die Bücher',
    partOfSpeech: 'noun',
    level: 'A1',
    english: ['book'],
    ipa: '[buːx]',
    definitionDe: 'Gedruckte oder beschriebene Blätter, die gebunden sind.',
    category: 'Daily Life',
    examples: [
      { german: 'Sie liest ein spannendes Buch über Geschichte.', english: 'She is reading an exciting book about history.' },
      { german: 'Auf dem Tisch liegen viele alte Bücher.', english: 'Many old books are lying on the table.' }
    ],
    mnemonicOrTip: 'Neutral objects of quiet activity often take "das": das Buch, das Heft, das Blatt.'
  },
  {
    id: 'w-4',
    german: 'Kaffee',
    article: 'der',
    plural: 'die Kaffees',
    partOfSpeech: 'noun',
    level: 'A1',
    english: ['coffee'],
    ipa: '[ˈkafe]',
    definitionDe: 'Ein heißes, aromatisches Getränk aus gerösteten Kaffeebohnen.',
    category: 'Food & Drink',
    examples: [
      { german: 'Möchtest du eine Tasse schwarzen Kaffee trinken?', english: 'Would you like to drink a cup of black coffee?' },
      { german: 'Der Kaffee schmeckt heute besonders gut.', english: 'The coffee tastes especially good today.' }
    ],
    mnemonicOrTip: 'Most popular hot caffeinated and alcoholic beverages are masculine: der Kaffee, der Tee, der Wein, der Saft (exception: das Bier).'
  },
  {
    id: 'w-5',
    german: 'Stadt',
    article: 'die',
    plural: 'die Städte',
    partOfSpeech: 'noun',
    level: 'A1',
    english: ['city', 'town'],
    ipa: '[ʃtat]',
    definitionDe: 'Eine größere, geschlossene Siedlung mit eigener Verwaltung.',
    category: 'Travel & Places',
    examples: [
      { german: 'Berlin ist die größte Stadt in Deutschland.', english: 'Berlin is the largest city in Germany.' },
      { german: 'Wir fahren am Wochenende in die Stadt zum Einkaufen.', english: 'We are going into the city on the weekend for shopping.' }
    ],
    mnemonicOrTip: 'Notice the vowel change (Umlaut) in the plural: Stadt -> Städte.'
  },
  {
    id: 'w-6',
    german: 'Haus',
    article: 'das',
    plural: 'die Häuser',
    partOfSpeech: 'noun',
    level: 'A1',
    english: ['house', 'home'],
    ipa: '[haʊ̯s]',
    definitionDe: 'Ein Gebäude zum Wohnen oder Arbeiten.',
    category: 'Daily Life',
    examples: [
      { german: 'Unser Haus hat einen schönen Garten mit Blumen.', english: 'Our house has a lovely garden with flowers.' },
      { german: 'Nach der Arbeit fahre ich direkt nach Hause.', english: 'After work I go straight home.' }
    ],
    mnemonicOrTip: 'Note the idiom: "nach Hause" (to home/homeward), "zu Hause" (at home).'
  },
  {
    id: 'w-7',
    german: 'Bahnhof',
    article: 'der',
    plural: 'die Bahnhöfe',
    partOfSpeech: 'noun',
    level: 'A1',
    english: ['train station'],
    ipa: '[ˈbaːnˌhoːf]',
    definitionDe: 'Eine Station, an der Züge halten und Fahrgäste ein- und aussteigen.',
    category: 'Travel & Places',
    compoundParts: [
      { part: 'Bahn', meaning: 'railway / train tracks' },
      { part: 'Hof', meaning: 'courtyard / yard / station' }
    ],
    examples: [
      { german: 'Entschuldigung, wie komme ich zum Hauptbahnhof?', english: 'Excuse me, how do I get to the main train station?' },
      { german: 'Der Zug fährt pünktlich am Bahnhof ab.', english: 'The train departs punctually at the station.' }
    ],
    mnemonicOrTip: 'In German compound words, the last element always dictates the gender: der Hof -> der Bahnhof.'
  },
  {
    id: 'w-8',
    german: 'Wasser',
    article: 'das',
    plural: 'die Wässer',
    partOfSpeech: 'noun',
    level: 'A1',
    english: ['water'],
    ipa: '[ˈvasɐ]',
    definitionDe: 'Eine durchsichtige, geschmacklose Flüssigkeit; lebensnotwendig.',
    category: 'Food & Drink',
    examples: [
      { german: 'Ein Glas stilles Wasser, bitte.', english: 'A glass of still water, please.' },
      { german: 'Trinkst du lieber Wasser mit oder ohne Kohlensäure?', english: 'Do you prefer sparkling or still water?' }
    ],
    mnemonicOrTip: 'Das Wasser is neuter. In Germany, if you order "Wasser", you usually get sparkling unless you say "stilles Wasser".'
  },
  {
    id: 'w-9',
    german: 'Schlüssel',
    article: 'der',
    plural: 'die Schlüssel',
    partOfSpeech: 'noun',
    level: 'A1',
    english: ['key'],
    ipa: '[ˈʃlʏsl̩]',
    definitionDe: 'Ein Werkzeug aus Metall zum Öffnen und Schließen von Schlössern.',
    category: 'Daily Life',
    examples: [
      { german: 'Ich habe meinen Haustürschlüssel in der Tasche vergessen.', english: 'I forgot my front door key in my bag.' },
      { german: 'Wo liegt der Schlüssel für das Auto?', english: 'Where is the key for the car?' }
    ],
    mnemonicOrTip: 'Nouns ending in -el often keep the same form in the plural: der Schlüssel -> die Schlüssel.'
  },
  {
    id: 'w-10',
    german: 'Zeitung',
    article: 'die',
    plural: 'die Zeitungen',
    partOfSpeech: 'noun',
    level: 'A1',
    english: ['newspaper'],
    ipa: '[ˈtsaɪ̯tʊŋ]',
    definitionDe: 'Ein periodisch erscheinendes Druckwerk mit aktuellen Nachrichten.',
    category: 'Daily Life',
    examples: [
      { german: 'Mein Großvater liest jeden Morgen die Zeitung beim Frühstück.', english: 'My grandfather reads the newspaper every morning at breakfast.' },
      { german: 'Hast du das heute in der Zeitung gesehen?', english: 'Did you see that in the newspaper today?' }
    ],
    mnemonicOrTip: 'Golden rule: Words ending in -ung are 100% feminine ("die") and pluralize with -en!'
  },
  {
    id: 'w-11',
    german: 'Frühstück',
    article: 'das',
    plural: 'die Frühstücke',
    partOfSpeech: 'noun',
    level: 'A1',
    english: ['breakfast'],
    ipa: '[ˈfʁyːˌʃtʏk]',
    definitionDe: 'Die erste Mahlzeit des Tages am Morgen.',
    category: 'Food & Drink',
    compoundParts: [
      { part: 'früh', meaning: 'early' },
      { part: 'Stück', meaning: 'piece' }
    ],
    examples: [
      { german: 'Was isst du normalerweise zum Frühstück?', english: 'What do you normally eat for breakfast?' },
      { german: 'Das Hotel bietet ein reichhaltiges Frühstück an.', english: 'The hotel offers a hearty breakfast.' }
    ],
    mnemonicOrTip: 'Literally "early piece"! Since "das Stück" is neuter, "das Frühstück" is also neuter.'
  },

  // Compound nouns & B1-B2 Nouns
  {
    id: 'w-12',
    german: 'Kühlschrank',
    article: 'der',
    plural: 'die Kühlschränke',
    partOfSpeech: 'noun',
    level: 'A2',
    english: ['refrigerator', 'fridge'],
    ipa: '[ˈkyːlˌʃʁaŋk]',
    definitionDe: 'Ein Haushaltsgerät zum Kühlen und Frischhalten von Lebensmitteln.',
    category: 'Daily Life',
    compoundParts: [
      { part: 'kühl', meaning: 'cool / chilly' },
      { part: 'Schrank', meaning: 'cupboard / cabinet' }
    ],
    examples: [
      { german: 'Stell die Milch bitte sofort zurück in den Kühlschrank.', english: 'Please put the milk back into the fridge immediately.' },
      { german: 'Im Kühlschrank ist nichts mehr zu essen.', english: 'There is nothing left to eat in the fridge.' }
    ],
    mnemonicOrTip: 'A "cool cupboard"! Compound word gender matches the last word: der Schrank -> der Kühlschrank.'
  },
  {
    id: 'w-13',
    german: 'Krankenhaus',
    article: 'das',
    plural: 'die Krankenhäuser',
    partOfSpeech: 'noun',
    level: 'A2',
    english: ['hospital'],
    ipa: '[ˈkʁaŋkn̩ˌhaʊ̯s]',
    definitionDe: 'Eine Anstalt zur ärztlichen Behandlung kranker Menschen.',
    category: 'Health & Body',
    compoundParts: [
      { part: 'Kranken', meaning: 'sick people' },
      { part: 'Haus', meaning: 'house' }
    ],
    examples: [
      { german: 'Sie arbeitet als Ärztin im städtischen Krankenhaus.', english: 'She works as a doctor in the municipal hospital.' },
      { german: 'Er musste nach dem Unfall für zwei Tage ins Krankenhaus.', english: 'He had to go to the hospital for two days after the accident.' }
    ],
    mnemonicOrTip: 'Literally "sick people house". Matches "das Haus".'
  },
  {
    id: 'w-14',
    german: 'Handschuh',
    article: 'der',
    plural: 'die Handschuhe',
    partOfSpeech: 'noun',
    level: 'A2',
    english: ['glove'],
    ipa: '[ˈhantˌʃuː]',
    definitionDe: 'Ein Kleidungsstück für die Hand zum Schutz vor Kälte oder Schmutz.',
    category: 'Clothing',
    compoundParts: [
      { part: 'Hand', meaning: 'hand' },
      { part: 'Schuh', meaning: 'shoe' }
    ],
    examples: [
      { german: 'Im Winter trage ich immer warme Handschuhe.', english: 'In winter I always wear warm gloves.' },
      { german: 'Ich habe einen meiner Handschuhe im Bus verloren.', english: 'I lost one of my gloves on the bus.' }
    ],
    mnemonicOrTip: 'Literally "hand shoe"! Matches "der Schuh". German compounds are poetic and practical.'
  },
  {
    id: 'w-15',
    german: 'Sehenswürdigkeit',
    article: 'die',
    plural: 'die Sehenswürdigkeiten',
    partOfSpeech: 'noun',
    level: 'B1',
    english: ['sight', 'tourist attraction', 'landmark'],
    ipa: '[ˈzeːənsˌvʏʁdɪçkaɪ̯t]',
    definitionDe: 'Ein bemerkenswertes Denkmal, Bauwerk oder Kunstwerk, das Touristen anzieht.',
    category: 'Travel & Places',
    compoundParts: [
      { part: 'sehen', meaning: 'to see' },
      { part: 'würdig', meaning: 'worthy' },
      { part: '-keit', meaning: 'suffix denoting quality/feminine' }
    ],
    examples: [
      { german: 'Das Brandenburger Tor ist eine berühmte Sehenswürdigkeit.', english: 'The Brandenburg Gate is a famous sightseeing landmark.' },
      { german: 'In Wien gibt es unglaublich viele historische Sehenswürdigkeiten.', english: 'In Vienna there are an incredible number of historic sights.' }
    ],
    mnemonicOrTip: 'Literally "worthy of seeing-ness". Any noun ending in -keit is always feminine ("die").'
  },
  {
    id: 'w-16',
    german: 'Feierabend',
    article: 'der',
    plural: 'die Feierabende',
    partOfSpeech: 'noun',
    level: 'B1',
    english: ['end of the workday', 'quitting time', 'evening leisure'],
    ipa: '[ˈfaɪ̯ɐˌʔaːbn̩t]',
    definitionDe: 'Das Ende der täglichen Arbeitszeit und die anschließende Freizeit.',
    category: 'Work & Office',
    compoundParts: [
      { part: 'Feier', meaning: 'celebration' },
      { part: 'Abend', meaning: 'evening' }
    ],
    examples: [
      { german: 'Schönen Feierabend! Bis morgen!', english: 'Have a nice evening after work! See you tomorrow!' },
      { german: 'Nach 18 Uhr mache ich endlich Feierabend.', english: 'After 6 PM I finally finish work for the day.' }
    ],
    mnemonicOrTip: 'Celebration evening! The German concept of closing work and enjoying life.'
  },
  {
    id: 'w-17',
    german: 'Gemütlichkeit',
    article: 'die',
    plural: 'die Gemütlichkeiten',
    partOfSpeech: 'noun',
    level: 'B2',
    english: ['coziness', 'snugness', 'warm comfort'],
    ipa: '[ɡəˈmyːtlɪçkaɪ̯t]',
    definitionDe: 'Eine Atmosphäre von Wohlbehagen, Wärme, Ruhe und Herzlichkeit.',
    category: 'Emotions & Feelings',
    examples: [
      { german: 'Der Kamin und die Kerzen sorgen für echte Gemütlichkeit.', english: 'The fireplace and candles create genuine coziness.' },
      { german: 'Deutsche Weihnachtsmärkte sind bekannt für ihre Gemütlichkeit.', english: 'German Christmas markets are famous for their warmth and coziness.' }
    ],
    mnemonicOrTip: 'Untranslatable German cultural term! Like the Danish "hygge". Suffix -keit = always "die".'
  },
  {
    id: 'w-18',
    german: 'Fernsehen',
    article: 'das',
    plural: 'die Fernsehen',
    partOfSpeech: 'noun',
    level: 'A2',
    english: ['television', 'TV broadcasting'],
    ipa: '[ˈfɛʁnˌzeːən]',
    definitionDe: 'Das elektronische Übertragen und Empfangen von bewegten Bildern und Ton.',
    category: 'Daily Life',
    compoundParts: [
      { part: 'fern', meaning: 'far / distant' },
      { part: 'sehen', meaning: 'to see' }
    ],
    examples: [
      { german: 'Was läuft heute Abend im Fernsehen?', english: 'What is on TV tonight?' },
      { german: 'Sie schaut nicht gern fernsehen, sondern liest lieber.', english: 'She doesn\'t like watching television; she prefers reading.' }
    ],
    mnemonicOrTip: 'Nominalized verbs (verbs turned into nouns) always take "das"! E.g. das Essen, das Leben, das Fernsehen.'
  },
  {
    id: 'w-19',
    german: 'Wanderlust',
    article: 'die',
    plural: 'die Wanderlüste',
    partOfSpeech: 'noun',
    level: 'B1',
    english: ['wanderlust', 'desire to hike/travel'],
    ipa: '[ˈvandɐˌlʊst]',
    definitionDe: 'Die Freude und das Verlangen, in der Natur zu wandern und die Welt zu erkunden.',
    category: 'Nature & Weather',
    compoundParts: [
      { part: 'wandern', meaning: 'to hike / wander' },
      { part: 'Lust', meaning: 'joy / desire / lust' }
    ],
    examples: [
      { german: 'Sobald der Frühling kommt, packt mich die Wanderlust.', english: 'As soon as spring arrives, wanderlust grips me.' },
      { german: 'Die Berge wecken in vielen Menschen große Wanderlust.', english: 'The mountains awaken great wanderlust in many people.' }
    ],
    mnemonicOrTip: 'A famous German loanword in English! Remember in German, "die Lust" is feminine, so "die Wanderlust".'
  },
  {
    id: 'w-20',
    german: 'Flughafen',
    article: 'der',
    plural: 'die Flughäfen',
    partOfSpeech: 'noun',
    level: 'A2',
    english: ['airport'],
    ipa: '[ˈfluːkˌhaːfn̩]',
    definitionDe: 'Anlage mit Lande- und Startbahnen für Flugzeuge.',
    category: 'Travel & Places',
    compoundParts: [
      { part: 'Flug', meaning: 'flight' },
      { part: 'Hafen', meaning: 'harbor / port' }
    ],
    examples: [
      { german: 'Wir müssen zwei Stunden vor dem Abflug am Flughafen sein.', english: 'We have to be at the airport two hours before departure.' },
      { german: 'Der Flughafen Frankfurt ist ein großes internationales Drehkreuz.', english: 'Frankfurt Airport is a major international hub.' }
    ],
    mnemonicOrTip: 'Literally "flight harbor"! Matches "der Hafen".'
  },

  // Verbs (Regular & Irregular)
  {
    id: 'w-21',
    german: 'sprechen',
    partOfSpeech: 'verb',
    level: 'A1',
    english: ['to speak', 'to talk'],
    ipa: '[ˈʃpʁɛçn̩]',
    definitionDe: 'Worte mit der Stimme artikulieren; sich sprachlich äußern.',
    category: 'Communication',
    verbDetails: {
      present3rd: 'spricht',
      pastPrateritum: 'sprach',
      pastParticiple: 'gesprochen',
      auxiliary: 'haben',
      isSeparable: false,
      isReflexive: false
    },
    examples: [
      { german: 'Sprechen Sie Deutsch oder Englisch?', english: 'Do you speak German or English?' },
      { german: 'Er hat gestern lange mit seiner Mutter gesprochen.', english: 'He talked with his mother for a long time yesterday.' }
    ],
    mnemonicOrTip: 'Irregular verb with vowel change in present (e -> i): ich spreche, du sprichst, er spricht!'
  },
  {
    id: 'w-22',
    german: 'verstehen',
    partOfSpeech: 'verb',
    level: 'A1',
    english: ['to understand', 'to comprehend'],
    ipa: '[fɛɐ̯ˈʃteːən]',
    definitionDe: 'Den Sinn einer Aussage oder Sache geistig erfassen.',
    category: 'Communication',
    verbDetails: {
      present3rd: 'versteht',
      pastPrateritum: 'verstand',
      pastParticiple: 'verstanden',
      auxiliary: 'haben',
      isSeparable: false,
      isReflexive: false
    },
    examples: [
      { german: 'Ich verstehe diese Grammatikregel jetzt viel besser.', english: 'I understand this grammar rule much better now.' },
      { german: 'Hast du die Frage der Lehrerin verstanden?', english: 'Did you understand the teacher\'s question?' }
    ],
    mnemonicOrTip: 'Prefix "ver-" is non-separable (untrennbar) and never takes "ge-" in the participle (verstanden, not geverstanden).'
  },
  {
    id: 'w-23',
    german: 'aufstehen',
    partOfSpeech: 'verb',
    level: 'A1',
    english: ['to get up', 'to stand up'],
    ipa: '[ˈaʊ̯fˌʃteːən]',
    definitionDe: 'Vom Liegen oder Sitzen in den Stand kommen; das Bett verlassen.',
    category: 'Daily Life',
    verbDetails: {
      present3rd: 'steht auf',
      pastPrateritum: 'stand auf',
      pastParticiple: 'aufgestanden',
      auxiliary: 'sein',
      isSeparable: true,
      isReflexive: false
    },
    examples: [
      { german: 'Ich stehe unter der Woche um sechs Uhr morgens auf.', english: 'During the week I get up at six in the morning.' },
      { german: 'Bist du heute früh aufgestanden?', english: 'Did you get up early today?' }
    ],
    mnemonicOrTip: 'Separable verb! Prefix "auf" moves to the end in main clauses: "Er steht jeden Tag früh auf." Takes "sein" in Perfekt (movement/change of state).'
  },
  {
    id: 'w-24',
    german: 'sich freuen',
    partOfSpeech: 'verb',
    level: 'A2',
    english: ['to be pleased', 'to look forward to', 'to be glad'],
    ipa: '[zɪç ˈfʁɔɪ̯ən]',
    definitionDe: 'Ein Gefühl der Freude empfinden.',
    category: 'Emotions & Feelings',
    verbDetails: {
      present3rd: 'freut sich',
      pastPrateritum: 'freute sich',
      pastParticiple: 'gefreut',
      auxiliary: 'haben',
      isSeparable: false,
      isReflexive: true
    },
    examples: [
      { german: 'Ich freue mich auf das Wochenende!', english: 'I am looking forward to the weekend!' },
      { german: 'Wir haben uns sehr über dein Geschenk gefreut.', english: 'We were very happy about your gift.' }
    ],
    mnemonicOrTip: 'Key distinction: "freuen AUF" + Akk = looking forward to something in the future. "freuen ÜBER" + Akk = glad about something now/past.'
  },
  {
    id: 'w-25',
    german: 'entscheiden',
    partOfSpeech: 'verb',
    level: 'B1',
    english: ['to decide', 'to determine'],
    ipa: '[ʔɛntˈʃaɪ̯dn̩]',
    definitionDe: 'Nach Überlegung einen Entschluss fassen.',
    category: 'Work & Office',
    verbDetails: {
      present3rd: 'entscheidet',
      pastPrateritum: 'entschied',
      pastParticiple: 'entschieden',
      auxiliary: 'haben',
      isSeparable: false,
      isReflexive: true
    },
    examples: [
      { german: 'Ich kann mich einfach nicht entscheiden.', english: 'I simply cannot decide.' },
      { german: 'Das Gericht hat gestern über den Fall entschieden.', english: 'The court decided on the case yesterday.' }
    ],
    mnemonicOrTip: 'Often used reflexively: "sich für etwas entscheiden" = to decide on/opt for something.'
  },
  {
    id: 'w-26',
    german: 'mitbringen',
    partOfSpeech: 'verb',
    level: 'A2',
    english: ['to bring along', 'to bring with'],
    ipa: '[ˈmɪtˌbʁɪŋən]',
    definitionDe: 'Etwas oder jemanden beim Kommen mitnehmen.',
    category: 'Daily Life',
    verbDetails: {
      present3rd: 'bringt mit',
      pastPrateritum: 'brachte mit',
      pastParticiple: 'mitgebracht',
      auxiliary: 'haben',
      isSeparable: true,
      isReflexive: false
    },
    examples: [
      { german: 'Bringst du bitte eine Flasche Wein zur Party mit?', english: 'Will you please bring a bottle of wine along to the party?' },
      { german: 'Er hat leckeren Kuchen aus der Bäckerei mitgebracht.', english: 'He brought delicious cake from the bakery.' }
    ],
    mnemonicOrTip: 'Separable verb: "Ich bringe etwas mit." Past: "mitgebracht".'
  },
  {
    id: 'w-27',
    german: 'gefallen',
    partOfSpeech: 'verb',
    level: 'A2',
    english: ['to please', 'to appeal to', 'to like'],
    ipa: '[ɡəˈfaln̩]',
    definitionDe: 'Jemandem angenehm sein; Anklang finden.',
    category: 'Emotions & Feelings',
    verbDetails: {
      present3rd: 'gefällt',
      pastPrateritum: 'gefiel',
      pastParticiple: 'gefallen',
      auxiliary: 'haben',
      isSeparable: false,
      isReflexive: false
    },
    examples: [
      { german: 'Dieses Kleid gefällt mir sehr gut.', english: 'I like this dress very much (literally: this dress pleases me).' },
      { german: 'Wie hat dir der Film gefallen?', english: 'How did you like the movie?' }
    ],
    mnemonicOrTip: 'Grammar alert: The thing you like is the subject (Nominativ), and the person who likes it is in Dativ (mir, dir, ihm, ihr, uns).'
  },

  // Adjectives
  {
    id: 'w-28',
    german: 'gemütlich',
    partOfSpeech: 'adjective',
    level: 'A2',
    english: ['cozy', 'comfortable', 'snug'],
    ipa: '[ɡəˈmyːtlɪç]',
    definitionDe: 'Angenehm, behaglich und eine entspannte Stimmung verbreitend.',
    category: 'Daily Life',
    synonyms: ['behaglich', 'wohnlich', 'bequem'],
    antonyms: ['ungemütlich', 'kühl', 'hektisch'],
    examples: [
      { german: 'Dieses kleine Café ist wirklich unglaublich gemütlich.', english: 'This small cafe is really incredibly cozy.' },
      { german: 'Mach es dir auf dem Sofa gemütlich!', english: 'Make yourself comfortable on the couch!' }
    ],
    mnemonicOrTip: 'Root word: "Gemüt" (mind/soul/nature). Adjectives ending in -lich describe characteristics.'
  },
  {
    id: 'w-29',
    german: 'wichtig',
    partOfSpeech: 'adjective',
    level: 'A1',
    english: ['important', 'essential'],
    ipa: '[ˈvɪçtɪç]',
    definitionDe: 'Von großer Bedeutung oder Tragweite.',
    category: 'General',
    synonyms: ['bedeutsam', 'wesentlich', 'relevant'],
    antonyms: ['unwichtig', 'nebensächlich'],
    examples: [
      { german: 'Es ist sehr wichtig, jeden Tag neue Wörter zu wiederholen.', english: 'It is very important to review new words every day.' },
      { german: 'Ich habe heute einen wichtigen Termin beim Arzt.', english: 'I have an important appointment with the doctor today.' }
    ],
    mnemonicOrTip: 'Suffix -ig is pronounced "-ich" in standard high German ([ɪç]).'
  },
  {
    id: 'w-30',
    german: 'pünktlich',
    partOfSpeech: 'adjective',
    level: 'A2',
    english: ['punctual', 'on time'],
    ipa: '[ˈpʏŋktlɪç]',
    definitionDe: 'Zur genau vereinbarten Zeit erscheinend oder geschehend.',
    category: 'Work & Office',
    synonyms: ['zeitgerecht', 'auf die Minute'],
    antonyms: ['unpünktlich', 'verspätet'],
    examples: [
      { german: 'In Deutschland ist es höflich, pünktlich zu sein.', english: 'In Germany it is polite to be on time.' },
      { german: 'Der Zug nach München war ausnahmsweise pünktlich.', english: 'The train to Munich was on time for once.' }
    ],
    mnemonicOrTip: 'Derived from "Punkt" (point/dot) -> to the exact point in time!'
  },
  {
    id: 'w-31',
    german: 'schwierig',
    partOfSpeech: 'adjective',
    level: 'A2',
    english: ['difficult', 'challenging', 'hard'],
    ipa: '[ˈʃviːʁɪç]',
    definitionDe: 'Mit Mühe oder Hindernissen verbunden; nicht einfach.',
    category: 'General',
    synonyms: ['kompliziert', 'mühsam', 'knifflig'],
    antonyms: ['einfach', 'leicht'],
    examples: [
      { german: 'Die deutsche Grammatik kann anfangs schwierig sein.', english: 'German grammar can be difficult at first.' },
      { german: 'Das war eine schwierige Entscheidung für das Team.', english: 'That was a difficult decision for the team.' }
    ],
    mnemonicOrTip: 'Opposite of "leicht" or "einfach".'
  },
  {
    id: 'w-32',
    german: 'lecker',
    partOfSpeech: 'adjective',
    level: 'A1',
    english: ['delicious', 'tasty'],
    ipa: '[ˈlɛkɐ]',
    definitionDe: 'Einen sehr angenehmen Geschmack habend; köstlich.',
    category: 'Food & Drink',
    synonyms: ['köstlich', 'schmackhaft'],
    antonyms: ['ungenießbar', 'fad'],
    examples: [
      { german: 'Das Abendessen riecht schon super lecker.', english: 'Dinner already smells super delicious.' },
      { german: 'Vielen Dank für den leckeren Apfelkuchen!', english: 'Thank you very much for the delicious apple cake!' }
    ],
    mnemonicOrTip: 'Related to "lecken" (to lick - finger-licking good!).'
  },
  {
    id: 'w-muede',
    german: 'müde',
    partOfSpeech: 'adjective',
    level: 'A1',
    english: ['tired', 'sleepy', 'weary', 'fatigued'],
    ipa: '[ˈmyːdə]',
    definitionDe: 'Das Bedürfnis nach Schlaf oder Ausruhen habend; körperlich oder geistig erschöpft.',
    category: 'Daily Life',
    synonyms: ['schläfrig', 'erschöpft', 'kaputt', 'ausgelaugt'],
    antonyms: ['wach', 'munter', 'ausgeruht', 'fit'],
    examples: [
      { german: 'Ich bin so müde, ich gehe jetzt ins Bett.', english: 'I am so tired, I am going to bed now.' },
      { german: 'Nach der langen Autofahrt waren wir alle ziemlich müde.', english: 'After the long car drive, we were all quite tired.' },
      { german: 'Warum bist du heute so müde? Hast du schlecht geschlafen?', english: 'Why are you so tired today? Did you sleep badly?' }
    ],
    mnemonicOrTip: 'Common idiom: "todmüde" (dead tired / exhausted). Pronounce the "ü" with rounded lips [yː] like saying "ee" with whistling lips.'
  },
  {
    id: 'w-wach',
    german: 'wach',
    partOfSpeech: 'adjective',
    level: 'A1',
    english: ['awake', 'alert'],
    ipa: '[vax]',
    definitionDe: 'Nicht schlafend; aufmerksam und geistig rege.',
    category: 'Daily Life',
    synonyms: ['munter', 'aufmerksam'],
    antonyms: ['müde', 'schläfrig'],
    examples: [
      { german: 'Der starke Kaffee hat mich endlich wach gemacht.', english: 'The strong coffee finally woke me up.' },
      { german: 'Bist du schon wach oder schläfst du noch?', english: 'Are you already awake or still sleeping?' }
    ],
    mnemonicOrTip: 'Related to English "wake" and "watch".'
  },
  {
    id: 'w-gluecklich',
    german: 'glücklich',
    partOfSpeech: 'adjective',
    level: 'A1',
    english: ['happy', 'fortunate', 'lucky'],
    ipa: '[ˈɡlʏklɪç]',
    definitionDe: 'Von Freude und Zufriedenheit erfüllt.',
    category: 'Daily Life',
    synonyms: ['froh', 'zufrieden', 'selig'],
    antonyms: ['traurig', 'unglücklich'],
    examples: [
      { german: 'Sie ist sehr glücklich über die bestandene Prüfung.', english: 'She is very happy about passing the exam.' },
      { german: 'Ich bin glücklich, dich wiederzusehen.', english: 'I am happy to see you again.' }
    ],
    mnemonicOrTip: 'From "das Glück" (luck/happiness) + adjective suffix "-lich".'
  },
  {
    id: 'w-traurig',
    german: 'traurig',
    partOfSpeech: 'adjective',
    level: 'A1',
    english: ['sad', 'sorrowful'],
    ipa: '[ˈtʁaʊ̯ʁɪç]',
    definitionDe: 'Von Kummer oder Betrübnis erfüllt; nicht froh.',
    category: 'Daily Life',
    synonyms: ['betrübt', 'niedergeschlagen'],
    antonyms: ['fröhlich', 'glücklich'],
    examples: [
      { german: 'Warum bist du so traurig? Kann ich dir helfen?', english: 'Why are you so sad? Can I help you?' }
    ],
    mnemonicOrTip: 'From "die Trauer" (grief/sorrow).'
  },


  // Prepositions with Cases
  {
    id: 'w-33',
    german: 'mit',
    partOfSpeech: 'preposition',
    level: 'A1',
    english: ['with', 'by means of'],
    ipa: '[mɪt]',
    definitionDe: 'Drückt Begleitung, Werkzeug oder Transportmittel aus.',
    category: 'Grammar Essentials',
    prepositionCase: 'dativ',
    examples: [
      { german: 'Ich fahre mit dem Bus zur Arbeit.', english: 'I travel by bus to work.' },
      { german: 'Kommst du mit mir ins Kino?', english: 'Are you coming with me to the cinema?' }
    ],
    mnemonicOrTip: 'ALWAYS Dativ! Remember the rhyme: "Aus, bei, mit, nach, seit, von, zu — verlangen stets das Dativ-Du!"'
  },
  {
    id: 'w-34',
    german: 'für',
    partOfSpeech: 'preposition',
    level: 'A1',
    english: ['for'],
    ipa: '[fyːɐ̯]',
    definitionDe: 'Drückt Zweck, Bestimmung oder Empfänger aus.',
    category: 'Grammar Essentials',
    prepositionCase: 'akkusativ',
    examples: [
      { german: 'Dieses Geschenk ist für dich.', english: 'This gift is for you.' },
      { german: 'Ich brauche das Dokument für meinen Chef.', english: 'I need the document for my boss.' }
    ],
    mnemonicOrTip: 'ALWAYS Akkusativ! The mnemonic DOGFU: Durch, Ohne, Gegen, Für, Um always take Akkusativ.'
  },
  {
    id: 'w-35',
    german: 'in',
    partOfSpeech: 'preposition',
    level: 'A1',
    english: ['in', 'into', 'at'],
    ipa: '[ɪn]',
    definitionDe: 'Drückt Lage (wo?) oder Richtung (wohin?) aus.',
    category: 'Grammar Essentials',
    prepositionCase: 'wechselpräposition',
    examples: [
      { german: 'Ich bin in der Küche. (Wo? -> Dativ)', english: 'I am in the kitchen. (Where? -> Dative)' },
      { german: 'Ich gehe in die Küche. (Wohin? -> Akkusativ)', english: 'I am going into the kitchen. (Where to? -> Accusative)' }
    ],
    mnemonicOrTip: 'Two-way preposition (Wechselpräposition)! Location (Wo? No motion across border) = Dativ. Direction/Destination (Wohin?) = Akkusativ.'
  },
  {
    id: 'w-36',
    german: 'wegen',
    partOfSpeech: 'preposition',
    level: 'B1',
    english: ['because of', 'on account of', 'due to'],
    ipa: '[ˈveːɡn̩]',
    definitionDe: 'Gibt den Grund oder die Ursache für etwas an.',
    category: 'Grammar Essentials',
    prepositionCase: 'genitiv',
    examples: [
      { german: 'Wegen des schlechten Wetters blieben wir zu Hause.', english: 'Because of the bad weather, we stayed at home.' },
      { german: 'Wegen der Baustelle hat der Bus Verspätung.', english: 'Due to the construction site, the bus is delayed.' }
    ],
    mnemonicOrTip: 'Standard German takes Genitiv ("wegen des Wetters"). Colloquially in spoken German, people often use Dativ ("wegen dem Wetter"), but Genitiv is proper.'
  },

  // Idioms & Sayings (Redewendungen)
  {
    id: 'w-37',
    german: 'Ich verstehe nur Bahnhof',
    partOfSpeech: 'idiom',
    level: 'A2',
    english: ["It's all Greek to me", "I don't understand a single word"],
    ipa: '[ɪç fɛɐ̯ˈʃteːə nuːɐ̯ ˈbaːnˌhoːf]',
    definitionDe: 'Umgangssprachlich für: Ich verstehe überhaupt nichts davon.',
    category: 'Idioms & Slang',
    examples: [
      { german: 'Wenn die beiden über Quantenphysik reden, verstehe ich nur Bahnhof.', english: 'When those two talk about quantum physics, it\'s all Greek to me.' },
      { german: 'Kannst du das langsamer erklären? Ich verstehe nur Bahnhof.', english: 'Can you explain that more slowly? I don\'t understand anything.' }
    ],
    mnemonicOrTip: 'Originated around WWI when exhausted soldiers only wanted to hear about the train station ("Bahnhof") to go home!'
  },
  {
    id: 'w-38',
    german: 'Daumen drücken',
    partOfSpeech: 'idiom',
    level: 'A2',
    english: ['to cross one\'s fingers for someone', 'to wish luck'],
    ipa: '[ˈdaʊ̯mən ˈdʁʏkn̩]',
    definitionDe: 'Jemandem fest Glück und Erfolg für ein Vorhaben wünschen.',
    category: 'Idioms & Slang',
    examples: [
      { german: 'Morgen habe ich meine B1-Prüfung. Drück mir bitte die Daumen!', english: 'Tomorrow I have my B1 exam. Please keep your fingers crossed for me!' },
      { german: 'Wir drücken dir ganz fest die Daumen für das Bewerbungsgespräch.', english: 'We are crossing our fingers tightly for you for the job interview.' }
    ],
    mnemonicOrTip: 'Instead of crossing fingers, Germans squeeze/press their thumbs ("Daumen drücken") into their fists for luck!'
  },
  {
    id: 'w-39',
    german: 'Keine Ahnung',
    partOfSpeech: 'expression',
    level: 'A1',
    english: ['no idea', 'no clue'],
    ipa: '[ˈkaɪ̯nə ˈʔaːnʊŋ]',
    definitionDe: 'Ausdruck des Nichtwissens; ich habe davon überhaupt keine Kenntnis.',
    category: 'Daily Life',
    examples: [
      { german: 'Wie viel Uhr ist es? – Keine Ahnung, meine Uhr ist stehen geblieben.', english: 'What time is it? – No idea, my watch stopped.' },
      { german: 'Ich habe keine Ahnung, wo mein Schlüssel liegt.', english: 'I have no clue where my key is lying.' }
    ],
    mnemonicOrTip: 'Short for "Ich habe keine Ahnung." Very common in spoken German!'
  },
  {
    id: 'w-40',
    german: 'Kummerspeck',
    article: 'der',
    plural: 'die Kummerspecke',
    partOfSpeech: 'noun',
    level: 'B2',
    english: ['grief bacon', 'weight gained from emotional overeating'],
    ipa: '[ˈkʊmɐˌʃpɛk]',
    definitionDe: 'Gewichtszunahme, die durch emotionales Essen aus Frust oder Kummer entsteht.',
    category: 'Food & Drink',
    compoundParts: [
      { part: 'Kummer', meaning: 'grief / sorrow' },
      { part: 'Speck', meaning: 'bacon / body fat' }
    ],
    examples: [
      { german: 'Nach der Trennung hat er sich etwas Kummerspeck angegessen.', english: 'After the breakup he put on some grief weight.' },
      { german: 'Im Januar versuche ich, meinen Kummerspeck wieder abzutrainieren.', english: 'In January I try to work off my emotional-eating weight.' }
    ],
    mnemonicOrTip: 'Quintessential quirky German compound word! "Grief bacon". Matches "der Speck".'
  },
  {
    id: 'w-41',
    german: 'Ohrwurm',
    article: 'der',
    plural: 'die Ohrwürmer',
    partOfSpeech: 'noun',
    level: 'B1',
    english: ['catchy song', 'earworm'],
    ipa: '[ˈoːɐ̯ˌvʊʁm]',
    definitionDe: 'Eine Melodie oder ein Lied, das einem nicht mehr aus dem Kopf geht.',
    category: 'Daily Life',
    compoundParts: [
      { part: 'Ohr', meaning: 'ear' },
      { part: 'Wurm', meaning: 'worm' }
    ],
    examples: [
      { german: 'Dieses neue Lied im Radio ist ein echter Ohrwurm!', english: 'This new song on the radio is a real earworm!' },
      { german: 'Ich habe seit heute Morgen einen furchtbaren Ohrwurm.', english: 'I have had a terrible tune stuck in my head since this morning.' }
    ],
    mnemonicOrTip: 'Literally "ear worm". English borrowed the direct loan translation "earworm" from German!'
  },
  {
    id: 'w-42',
    german: 'Kugelschreiber',
    article: 'der',
    plural: 'die Kugelschreiber',
    partOfSpeech: 'noun',
    level: 'A1',
    english: ['ballpoint pen', 'pen'],
    ipa: '[ˈkuːɡl̩ˌʃʁaɪ̯bɐ]',
    definitionDe: 'Ein Schreibgerät mit einer winzigen rollenden Kugel an der Spitze.',
    category: 'Daily Life',
    compoundParts: [
      { part: 'Kugel', meaning: 'sphere / ball' },
      { part: 'Schreiber', meaning: 'writer' }
    ],
    examples: [
      { german: 'Kannst du mir kurz deinen Kugelschreiber leihen?', english: 'Can you briefly lend me your ballpoint pen?' },
      { german: 'Oft wird Kugelschreiber einfach mit "Kuli" abgekürzt.', english: 'Often ballpoint pen is simply shortened to "Kuli".' }
    ],
    mnemonicOrTip: 'Shortened everywhere as "der Kuli". Nouns ending in -er indicating instruments/agents are usually masculine ("der").'
  },
  {
    id: 'w-43',
    german: 'Wörterbuch',
    article: 'das',
    plural: 'die Wörterbücher',
    partOfSpeech: 'noun',
    level: 'A1',
    english: ['dictionary', 'lexicon'],
    ipa: '[ˈvœʁtɐˌbuːx]',
    definitionDe: 'Ein Nachschlagewerk, das Wörter verzeichnet und ihre Bedeutung oder Übersetzung erklärt.',
    category: 'Daily Life',
    compoundParts: [
      { part: 'Wörter', meaning: 'words' },
      { part: 'Buch', meaning: 'book' }
    ],
    examples: [
      { german: 'Ich schlage das unbekannte Wort im Wörterbuch nach.', english: 'I look up the unfamiliar word in the dictionary.' },
      { german: 'Ein gutes Wörterbuch ist unerlässlich beim Sprachenlernen.', english: 'A good dictionary is indispensable when learning languages.' }
    ],
    mnemonicOrTip: 'Literally "words book"! Matches "das Buch". Plural: die Wörterbücher.'
  },
  {
    id: 'w-44',
    german: 'nachschlagen',
    partOfSpeech: 'verb',
    level: 'A2',
    english: ['to look up', 'to consult (a book/reference)'],
    ipa: '[ˈnaːxˌʃlaːɡn̩]',
    definitionDe: 'In einem Buch oder Wörterbuch nach einer Information suchen.',
    category: 'Daily Life',
    verbDetails: {
      present3rd: 'schlägt nach',
      pastPrateritum: 'schlug nach',
      pastParticiple: 'nachgeschlagen',
      auxiliary: 'haben',
      isSeparable: true,
      isReflexive: false
    },
    examples: [
      { german: 'Wenn du die Übersetzung nicht weißt, schlage sie nach!', english: 'If you don\'t know the translation, look it up!' },
      { german: 'Er hat die genaue Definition im Lexikon nachgeschlagen.', english: 'He looked up the exact definition in the encyclopedia.' }
    ],
    mnemonicOrTip: 'Separable verb: "Ich schlage das Wort nach."'
  },
  {
    id: 'w-45',
    german: 'Fahrrad',
    article: 'das',
    plural: 'die Fahrräder',
    partOfSpeech: 'noun',
    level: 'A1',
    english: ['bicycle', 'bike'],
    ipa: '[ˈfaːɐ̯ˌʁaːt]',
    definitionDe: 'Ein zweirädriges Fahrzeug, das mit Muskelkraft über Pedale angetrieben wird.',
    category: 'Travel & Places',
    compoundParts: [
      { part: 'fahren', meaning: 'to drive / ride' },
      { part: 'Rad', meaning: 'wheel' }
    ],
    examples: [
      { german: 'Im Sommer fahre ich jeden Tag mit dem Fahrrad zur Uni.', english: 'In summer I ride to university every day by bicycle.' },
      { german: 'Mein Fahrrad hat leider einen platten Reifen.', english: 'Unfortunately my bicycle has a flat tire.' }
    ],
    mnemonicOrTip: 'Literally "riding wheel"! Matches "das Rad".'
  },
  {
    id: 'w-46',
    german: 'Schadenfreude',
    article: 'die',
    plural: 'die Schadenfreuden',
    partOfSpeech: 'noun',
    level: 'B2',
    english: ['pleasure derived from another\'s misfortune', 'schadenfreude'],
    ipa: '[ˈʃaːdn̩ˌfʁɔɪ̯də]',
    definitionDe: 'Boshafte Freude über das Missgeschick oder Unglück eines anderen.',
    category: 'Emotions & Feelings',
    compoundParts: [
      { part: 'Schaden', meaning: 'damage / harm / misfortune' },
      { part: 'Freude', meaning: 'joy / pleasure' }
    ],
    examples: [
      { german: 'Schadenfreude ist bekanntlich die schönste Freude, sagt das Sprichwort.', english: 'Malicious joy is supposedly the sweetest joy, as the proverb goes.' },
      { german: 'Er konnte seine Schadenfreude kaum verbergen, als sein Rivale stolperte.', english: 'He could barely hide his schadenfreude when his rival stumbled.' }
    ],
    mnemonicOrTip: 'Another famous German word adopted into global English! Matches "die Freude".'
  },
  {
    id: 'w-47',
    german: 'Weltschmerz',
    article: 'der',
    plural: 'die Weltschmerzen',
    partOfSpeech: 'noun',
    level: 'C1',
    english: ['world-weariness', 'mental depression caused by comparison of the world as it is with an ideal state'],
    ipa: '[ˈvɛltˌʃmɛʁts]',
    definitionDe: 'Ein Gefühl der Traurigkeit und Melancholie über die Unvollkommenheit der Welt.',
    category: 'Emotions & Feelings',
    compoundParts: [
      { part: 'Welt', meaning: 'world' },
      { part: 'Schmerz', meaning: 'pain / ache' }
    ],
    examples: [
      { german: 'Romantische Dichter des 19. Jahrhunderts litten oft an tiefem Weltschmerz.', english: 'Romantic poets of the 19th century often suffered from deep world-weariness.' },
      { german: 'An regnerischen Sonntagen packt mich manchmal eine Prise Weltschmerz.', english: 'On rainy Sundays a pinch of world-weariness sometimes grips me.' }
    ],
    mnemonicOrTip: 'Literally "world pain". Matches "der Schmerz".'
  },
  {
    id: 'w-48',
    german: 'Geduld',
    article: 'die',
    plural: 'die Gedulden',
    partOfSpeech: 'noun',
    level: 'A2',
    english: ['patience'],
    ipa: '[ɡəˈdʊlt]',
    definitionDe: 'Die Fähigkeit, ruhig auf etwas zu warten oder Schwierigkeiten zu ertragen.',
    category: 'Emotions & Feelings',
    examples: [
      { german: 'Beim Deutschlernen braucht man vor allem viel Geduld.', english: 'When learning German one needs above all a lot of patience.' },
      { german: 'Bitte haben Sie einen kleinen Moment Geduld!', english: 'Please have a short moment of patience!' }
    ],
    mnemonicOrTip: 'Die Geduld. Remember the phrase: "Geduld bringt Rosen" (Patience brings roses / Good things come to those who wait).'
  },
  {
    id: 'w-ball',
    german: 'Ball',
    article: 'der',
    plural: 'die Bälle',
    partOfSpeech: 'noun',
    level: 'A1',
    english: ['ball'],
    ipa: '[bal]',
    definitionDe: 'Ein runder Gegenstand, meist aus Leder, Gummi oder Kunststoff, mit dem man verschiedene Sportarten spielt.',
    category: 'Daily Life',
    synonyms: ['Kugel', 'Spielball'],
    examples: [
      { german: 'Die Kinder spielen im Garten mit dem Ball.', english: 'The children are playing in the garden with the ball.' },
      { german: 'Er wirft den Ball hoch in die Luft und fängt ihn wieder.', english: 'He throws the ball high into the air and catches it again.' },
      { german: 'Welcher Ball ist für Fußball am besten geeignet?', english: 'Which ball is best suited for soccer?' }
    ],
    mnemonicOrTip: 'Maskulin: der Ball. Im Plural Umlaut: die Bälle. Häufige Komposita: Fußball, Basketball, Tennisball, Wasserball.'
  },
  {
    id: 'w-haus',
    german: 'Haus',
    article: 'das',
    plural: 'die Häuser',
    partOfSpeech: 'noun',
    level: 'A1',
    english: ['house', 'building', 'home'],
    ipa: '[haʊ̯s]',
    definitionDe: 'Ein festes Gebäude, in dem Menschen wohnen oder arbeiten.',
    category: 'Daily Life',
    examples: [
      { german: 'Wir wohnen in einem gemütlichen Haus mit einem großen Garten.', english: 'We live in a cozy house with a large garden.' },
      { german: 'Ich bin müde und gehe jetzt nach Hause.', english: 'I am tired and going home now.' }
    ],
    mnemonicOrTip: 'Neutrum: das Haus. Plural mit Umlaut: die Häuser. Feste Redewendungen: "zu Hause" (at home), "nach Hause" (homeward).'
  },
  {
    id: 'w-buch',
    german: 'Buch',
    article: 'das',
    plural: 'die Bücher',
    partOfSpeech: 'noun',
    level: 'A1',
    english: ['book'],
    ipa: '[buːx]',
    definitionDe: 'Eine Sammlung von bedruckten oder beschriebenen Blättern, die zusammengebunden sind.',
    category: 'Daily Life',
    examples: [
      { german: 'Ich lese jeden Abend vor dem Schlafen ein Kapitel in meinem Buch.', english: 'Every evening before sleeping I read a chapter in my book.' },
      { german: 'Hast du das neue Buch von diesem Autor schon gelesen?', english: 'Have you already read the new book by this author?' }
    ],
    mnemonicOrTip: 'Neutrum: das Buch. Plural mit Umlaut: die Bücher. Komposita: das Wörterbuch (dictionary), das Lehrbuch (textbook).'
  },
  {
    id: 'w-hund',
    german: 'Hund',
    article: 'der',
    plural: 'die Hunde',
    partOfSpeech: 'noun',
    level: 'A1',
    english: ['dog', 'hound'],
    ipa: '[hʊnt]',
    definitionDe: 'Ein treues vierbeiniges Haustier, oft als bester Freund des Menschen bezeichnet.',
    category: 'Daily Life',
    examples: [
      { german: 'Unser Hund freut sich jedes Mal riesig, wenn wir nach Hause kommen.', english: 'Our dog is overjoyed every time we come home.' },
      { german: 'Sie geht jeden Morgen um sieben Uhr mit dem Hund spazieren.', english: 'She goes for a walk with the dog every morning at seven.' }
    ],
    mnemonicOrTip: 'Maskulin: der Hund. Plural: die Hunde. Bekanntes Sprichwort: "Hunde, die bellen, beißen nicht."'
  },
  {
    id: 'w-katze',
    german: 'Katze',
    article: 'die',
    plural: 'die Katzen',
    partOfSpeech: 'noun',
    level: 'A1',
    english: ['cat'],
    ipa: '[ˈkat͡sə]',
    definitionDe: 'Ein kleines Raub- und Haustier mit weichem Fell, Schnurrhaaren und scharfen Krallen.',
    category: 'Daily Life',
    examples: [
      { german: 'Die Katze schläft friedlich auf dem sonnigen Fensterbrett.', english: 'The cat is sleeping peacefully on the sunny windowsill.' }
    ],
    mnemonicOrTip: 'Feminin: die Katze (typische weibliche Endung -e). Plural: die Katzen.'
  },
  {
    id: 'w-auto',
    german: 'Auto',
    article: 'das',
    plural: 'die Autos',
    partOfSpeech: 'noun',
    level: 'A1',
    english: ['car', 'automobile'],
    ipa: '[ˈaʊ̯to]',
    definitionDe: 'Ein mehrspuriges Kraftfahrzeug für den Personenverkehr auf Straßen.',
    category: 'Travel & Places',
    examples: [
      { german: 'Er fährt jeden Morgen mit dem Auto zur Arbeit.', english: 'He drives to work by car every morning.' },
      { german: 'Das neue Auto ist sehr sparsam und leise.', english: 'The new car is very economical and quiet.' }
    ],
    mnemonicOrTip: 'Neutrum: das Auto. Wörter aus dem Griechischen/Lateinischen auf -o sind fast immer Neutrum. Plural endet auf -s: die Autos.'
  },
  {
    id: 'w-tisch',
    german: 'Tisch',
    article: 'der',
    plural: 'die Tische',
    partOfSpeech: 'noun',
    level: 'A1',
    english: ['table', 'desk'],
    ipa: '[tɪʃ]',
    definitionDe: 'Ein Möbelstück mit einer ebenen horizontalen Platte auf einem oder mehreren Beinen.',
    category: 'Daily Life',
    examples: [
      { german: 'Das Abendessen steht schon dampfend auf dem Tisch.', english: 'Dinner is already steaming on the table.' },
      { german: 'Wir setzen uns alle zusammen an den großen Tisch.', english: 'We all sit down together at the large table.' }
    ],
    mnemonicOrTip: 'Maskulin: der Tisch. Plural: die Tische. Redewendung: "die Karten auf den Tisch legen" (put cards on the table / be honest).'
  },
  {
    id: 'w-stuhl',
    german: 'Stuhl',
    article: 'der',
    plural: 'die Stühle',
    partOfSpeech: 'noun',
    level: 'A1',
    english: ['chair'],
    ipa: '[ʃtuːl]',
    definitionDe: 'Ein einzelnes Sitzmöbel mit einer Rückenlehne.',
    category: 'Daily Life',
    examples: [
      { german: 'Bitte nimm dir einen Stuhl und setz dich zu uns.', english: 'Please take a chair and sit with us.' }
    ],
    mnemonicOrTip: 'Maskulin: der Stuhl. Plural mit Umlaut: die Stühle.'
  },
  {
    id: 'w-wasser',
    german: 'Wasser',
    article: 'das',
    plural: 'die Wässer',
    partOfSpeech: 'noun',
    level: 'A1',
    english: ['water'],
    ipa: '[ˈvasɐ]',
    definitionDe: 'Klare, durchsichtige, geruch- und geschmacklose Flüssigkeit; Grundlage allen Lebens.',
    category: 'Food & Drink',
    examples: [
      { german: 'Ein Glas kaltes Wasser bitte!', english: 'A glass of cold water please!' },
      { german: 'Man sollte täglich mindestens zwei Liter Wasser trinken.', english: 'One should drink at least two liters of water daily.' }
    ],
    mnemonicOrTip: 'Neutrum: das Wasser. Fast alle chemischen Flüssigkeiten und Elemente sind Neutrum (das Wasser, das Benzin, das Öl).'
  },
  {
    id: 'w-brot',
    german: 'Brot',
    article: 'das',
    plural: 'die Brote',
    partOfSpeech: 'noun',
    level: 'A1',
    english: ['bread', 'loaf'],
    ipa: '[bʁoːt]',
    definitionDe: 'Traditionelles Gebäck aus Getreidemehl, Wasser, Salz und Triebmitteln.',
    category: 'Food & Drink',
    examples: [
      { german: 'Frisches deutsches Brot mit Butter schmeckt einfach wunderbar.', english: 'Fresh German bread with butter simply tastes wonderful.' }
    ],
    mnemonicOrTip: 'Neutrum: das Brot. Typische Kultur: "das Abendbrot" (traditional evening cold meal with bread).'
  },
  {
    id: 'w-zeit',
    german: 'Zeit',
    article: 'die',
    plural: 'die Zeiten',
    partOfSpeech: 'noun',
    level: 'A1',
    english: ['time'],
    ipa: '[t͡saɪ̯t]',
    definitionDe: 'Das unumkehrbare Fortschreiten der Gegenwart in die Zukunft.',
    category: 'Daily Life',
    examples: [
      { german: 'Hast du am Wochenende etwas Zeit für ein Gespräch?', english: 'Do you have some time at the weekend for a talk?' },
      { german: 'Die Zeit vergeht unglaublich schnell, wenn man Spaß hat.', english: 'Time passes incredibly fast when one has fun.' }
    ],
    mnemonicOrTip: 'Feminin: die Zeit. Plural: die Zeiten. Sprichwort: "Kommt Zeit, kommt Rat" (Time will tell).'
  },
  {
    id: 'w-geld',
    german: 'Geld',
    article: 'das',
    plural: 'die Gelder',
    partOfSpeech: 'noun',
    level: 'A1',
    english: ['money', 'cash', 'funds'],
    ipa: '[ɡɛlt]',
    definitionDe: 'Allgemein anerkanntes Tausch- und Zahlungsmittel.',
    category: 'Daily Life',
    examples: [
      { german: 'Wie viel Geld hat dieses Wörterbuch gekostet?', english: 'How much money did this dictionary cost?' }
    ],
    mnemonicOrTip: 'Neutrum: das Geld. Sprichwort: "Zeit ist Geld" (Time is money).'
  },
  {
    id: 'w-kind',
    german: 'Kind',
    article: 'das',
    plural: 'die Kinder',
    partOfSpeech: 'noun',
    level: 'A1',
    english: ['child', 'kid'],
    ipa: '[kɪnt]',
    definitionDe: 'Ein Mensch in den ersten Lebensjahren bis zur Jugend.',
    category: 'Daily Life',
    examples: [
      { german: 'Das fröhliche Kind baut eine Sandburg am Strand.', english: 'The cheerful child is building a sandcastle on the beach.' }
    ],
    mnemonicOrTip: 'Neutrum: das Kind. Plural mit -er: die Kinder. Verwandt mit Kindergarten.'
  }
];

export const CATEGORIES = [
  'All',
  'Daily Life',
  'Food & Drink',
  'Travel & Places',
  'Work & Office',
  'Emotions & Feelings',
  'Health & Body',
  'Nature & Weather',
  'Communication',
  'Grammar Essentials',
  'Idioms & Slang'
];

export const CEFR_LEVELS: Array<{ level: string; label: string; desc: string }> = [
  { level: 'All', label: 'All Levels', desc: 'A1 through C2' },
  { level: 'A1', label: 'A1', desc: 'Beginner' },
  { level: 'A2', label: 'A2', desc: 'Elementary' },
  { level: 'B1', label: 'B1', desc: 'Intermediate' },
  { level: 'B2', label: 'B2', desc: 'Upper Intermediate' },
  { level: 'C1', label: 'C1', desc: 'Advanced' },
];

export const GENDER_RULES_TIPS = [
  {
    article: 'der' as const,
    gender: 'Maskulin',
    color: 'sky',
    endings: ['-ling', '-or', '-ismus', '-ist', '-ant', '-ent', '-er (instruments/agents)'],
    categories: ['Days of week, months, seasons', 'Compass directions (der Norden)', 'Precipitation (der Regen, der Schnee)', 'Car brands, most alcoholic drinks (der Wein)'],
    examples: 'der Schmetterling, der Motor, der Optimismus, der Lehrer, der Montag, der Sommer'
  },
  {
    article: 'die' as const,
    gender: 'Feminin',
    color: 'rose',
    endings: ['-ung', '-heit', '-keit', '-schaft', '-tät', '-ion', '-ik', '-ur', '-e (approx. 90%)'],
    categories: ['Numbers (die Eins)', 'Ships & aircraft (die Titanic)', 'Trees & flowers (die Eiche, die Rose)'],
    examples: 'die Zeitung, die Freiheit, die Möglichkeit, die Freundschaft, die Nation, die Musik, die Lampe'
  },
  {
    article: 'das' as const,
    gender: 'Neutrum',
    color: 'emerald',
    endings: ['-chen', '-lein', '-ment', '-um', '-tum', '-ma', '-o'],
    categories: ['Diminutives (-chen, -lein: always das Mädchen)', 'Nominalized verbs (das Essen, das Schwimmen)', 'Metals & chemical elements (das Gold, das Silber)', 'Languages (das Deutsche)'],
    examples: 'das Mädchen, das Fräulein, das Instrument, das Museum, das Wachstum, das Kino, das Auto'
  }
];
