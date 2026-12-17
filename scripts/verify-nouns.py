"""Cross-check lexicon nouns (article + plural) against German Wiktionary data.

Uses the `german-nouns` package (data CC BY-SA 4.0, compiled from de.wiktionary.org).
It is a verification aid only; nothing from it is copied into the app.

    pip install german-nouns
    python scripts/verify-nouns.py

Prints every noun whose gender or plural disagrees with Wiktionary, or that
Wiktionary doesn't know. "-" (no plural) entries are reported only if Wiktionary
lists no plural-less reading AND a plural exists, so a human can judge them.
"""
import csv, glob, os, sys, importlib.util

spec = importlib.util.find_spec('german_nouns')
if not spec:
    sys.exit('pip install german-nouns first')
csv_path = os.path.join(list(spec.submodule_search_locations)[0], 'nouns.csv')
GENUS = {'m': 'der', 'f': 'die', 'n': 'das'}

db = {}
with open(csv_path, encoding='utf-8') as f:
    for row in csv.DictReader(f):
        if 'Substantiv' not in (row.get('pos') or ''):
            continue
        lemma = row['lemma']
        genders = {GENUS[g] for k in ('genus', 'genus 1', 'genus 2', 'genus 3', 'genus 4')
                   if (g := (row.get(k) or '').strip()) in GENUS}
        plurals = {v.strip() for k, v in row.items() if k and k.startswith('nominativ plural') and v and v.strip() and v.strip() != '—'}
        e = db.setdefault(lemma, {'g': set(), 'p': set()})
        e['g'] |= genders
        e['p'] |= plurals

root = os.path.join(os.path.dirname(__file__), '..', 'lexicon')
problems = 0
for path in sorted(glob.glob(os.path.join(root, '*', 'nouns.txt'))):
    for n, line in enumerate(open(path, encoding='utf-8'), 1):
        line = line.split(' #')[0].strip()
        if not line or line.startswith('#'):
            continue
        art, word, plural = [x.strip() for x in line.split('|')[:3]]
        where = f'{os.path.relpath(path, root)}:{n}'
        e = db.get(word)
        if not e:
            print(f'{where}  {art} {word}: NOT IN WIKTIONARY DATA'); problems += 1; continue
        if e['g'] and art not in e['g']:
            print(f'{where}  {art} {word}: gender mismatch, Wiktionary says {sorted(e["g"])}'); problems += 1
        if plural == '-':
            if e['p']:
                print(f'{where}  {art} {word}: marked no plural, Wiktionary lists {sorted(e["p"])}  (check)')
        elif plural not in e['p']:
            print(f'{where}  {art} {word}: plural "{plural}" not in Wiktionary {sorted(e["p"]) or "(none)"}'); problems += 1
print(f'\n{problems} hard problem(s)')
