#!/usr/bin/env python3
"""Validate lesson JSON files: schema, glossary ids, session slugs, media paths, privacy."""
import json, glob, os, re, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
gloss = set(re.findall(r"id: '([a-z0-9-]+)'", open(os.path.join(ROOT, 'src/data/glossary.js')).read()))
slugs = {s['slug'] for s in json.load(open(os.path.join(ROOT, 'scripts/session_index.json')))}
ANIMS = {'next-word','tokenizer','context-window','long-chat-cost','prompt-builder','hallucination','model-tiers','tool-picker',
         'vscode-anatomy','terminal-demo','setup-map','build-loop','csv-to-dashboard','git-save-points','chatbot-vs-agent',
         'approval-levels','skill-anatomy','mcp-hub','browser-automation','second-brain','ai-teams'}
ICONS = {'Sparkles','MessageSquareText','Coins','ShieldCheck','SearchCheck','LayoutGrid','Monitor','Wrench','Brain','Hammer',
         'BarChart3','GitBranch','Palette','Bot','BookMarked','Plug','MousePointerClick','Users'}
CALLOUTS = {'tip','warning','analogy','va','dominique'}
BAD = re.compile(r"\b(she|her|hers|herself|he|him|his|himself)\b|sharepoint\.com|vaww|teams\.microsoft|teams\.cloud|github\.com/department|ghe\.com/|\.va\.gov/(?!$)", re.I)
files = sys.argv[1:] or sorted(glob.glob(os.path.join(ROOT, 'src/data/lessons/*.json')))
errors = 0
def err(f, m):
    global errors; errors += 1; print(f"ERROR {os.path.basename(f)}: {m}")
def walk(o):
    if isinstance(o, str): yield o
    elif isinstance(o, dict):
        for v in o.values(): yield from walk(v)
    elif isinstance(o, list):
        for v in o: yield from walk(v)
for f in files:
    try: d = json.load(open(f))
    except Exception as e: err(f, f'invalid JSON: {e}'); continue
    for k in ['slug','order','module','level','title','subtitle','minutes','icon','summary','youWillLearn','sections','tryIt','quiz','keyTerms','relatedSessions']:
        if k not in d: err(f, f'missing {k}')
    if d.get('icon') not in ICONS: err(f, f"bad icon {d.get('icon')}")
    if d.get('level') not in ('Beginner','Next steps','Power user'): err(f, 'bad level')
    for t in d.get('keyTerms', []):
        if t not in gloss: err(f, f'unknown glossary id {t}')
    for s in d.get('relatedSessions', []):
        if s not in slugs: err(f, f'unknown session slug {s}')
    for sec in d.get('sections', []):
        if 'heading' not in sec or 'body' not in sec: err(f, f"section missing heading/body: {sec.get('id')}")
        if sec.get('animation') and sec['animation'] not in ANIMS: err(f, f"unknown animation {sec['animation']}")
        if sec.get('callout') and sec['callout'].get('type') not in CALLOUTS: err(f, f"bad callout type {sec['callout'].get('type')}")
        for media in ('image','video'):
            if sec.get(media):
                p = sec[media]['src']
                if not os.path.exists(os.path.join(ROOT, 'public', p.lstrip('/'))): err(f, f'missing media {p}')
                if media == 'image' and not sec[media].get('alt'): err(f, f'image missing alt {p}')
    text = '\n'.join(walk(d))
    for m in re.finditer(r"\{\{([a-z0-9-]+)\|", text):
        if m.group(1) not in gloss: err(f, f'unknown {{{{term}}}} id {m.group(1)}')
    for m in re.finditer(r"\]\((/[^)]+)\)", text):
        p = m.group(1)
        if p.startswith('/sessions/') and p.split('/')[2].split('#')[0] not in slugs: err(f, f'bad session link {p}')
        if p.startswith('/glossary#') and p.split('#')[1] not in gloss: err(f, f'bad glossary link {p}')
    for m in BAD.finditer(text):
        ctx = text[max(0, m.start()-50):m.end()+30].replace('\n', ' ')
        err(f, f'privacy/pronoun/internal-url hit "{m.group(0)}": ...{ctx}...')
    words = len(re.findall(r'\w+', text))
    print(f"{'OK  ' if True else ''}{os.path.basename(f)}: {words} words, {len(d.get('sections', []))} sections")
print('errors:', errors)
sys.exit(1 if errors else 0)
