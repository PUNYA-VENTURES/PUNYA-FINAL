import pathlib
import re
import unicodedata

path = pathlib.Path('src/lib/trainingData.ts')
text = path.read_text('utf-8')
# parse course slug/title pairs from course objects
pattern = re.compile(r"\{[^}]*?slug:\s*\"([^\"]+)\"[^}]*?title:\s*\"([^\"]+)\"", re.S)
courses = pattern.findall(text)
print(f'found {len(courses)} courses')
for slug, title in courses:
    print(f'{slug} | {title}')

asset_dir = pathlib.Path('src/assets/Training section Image')
files = sorted([f.name for f in asset_dir.iterdir() if f.is_file()])

def norm(s):
    s = unicodedata.normalize('NFKD', s).lower()
    s = re.sub(r'[^a-z0-9]+', ' ', s)
    return s.strip()

files_norm = {norm(f): f for f in files}
print('--- assets ---')
for f in files:
    print(f)

print('--- matches ---')
for slug, title in courses:
    key = norm(title)
    exact = files_norm.get(key)
    if exact:
        match = exact
    else:
        best = None
        best_score = -1
        for n, f in files_norm.items():
            score = sum(token in n for token in key.split())
            if score > best_score:
                best_score = score
                best = f
        match = best
    print(f'{slug} | {title} -> {match}')
