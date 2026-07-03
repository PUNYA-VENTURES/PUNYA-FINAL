import pathlib
import re
import unicodedata

root = pathlib.Path('src/lib')
text = (root / 'trainingData.ts').read_text(encoding='utf-8')
slugs = re.findall(r'slug: "([^"]+)"', text)
asset_dir = pathlib.Path('src/assets/Training section Image')
files = sorted([f.name for f in asset_dir.iterdir() if f.is_file()])

# normalize a string to compare

def norm(s):
    s = s.lower()
    s = unicodedata.normalize('NFKD', s)
    s = re.sub(r'[^a-z0-9]+', ' ', s)
    return s.strip()

asset_norm = {norm(f): f for f in files}

imports = []
map_lines = []
for slug in slugs:
    key = norm(slug)
    asset_file = asset_norm.get(key)
    if asset_file is None:
        # fallback by best substring match
        best = None
        best_score = -1
        for an, fn in asset_norm.items():
            score = sum(1 for token in key.split() if token in an.split())
            if score > best_score:
                best_score = score
                best = fn
        asset_file = best
    var_name = re.sub(r'[^0-9a-zA-Z]+', ' ', slug).title().replace(' ', '')
    if var_name[0].isdigit():
        var_name = '_' + var_name
    var_name = var_name[0].lower() + var_name[1:] + 'Img'
    imports.append((var_name, asset_file))
    map_lines.append(f'  "{slug}": {var_name},')

# ensure unique import names
seen = {}
for var_name, asset_file in imports:
    if var_name in seen:
        count = seen[var_name] + 1
        new_var_name = f'{var_name}{count}'
        seen[var_name] = count
        print(f'# duplicate var {var_name} -> {new_var_name}')
    else:
        seen[var_name] = 1

print('# imports')
for var_name, asset_file in imports:
    print(f'import {var_name} from "../assets/Training section Image/{asset_file}";')
print()
print('const courseImageMap: Record<string, string> = {')
for line in map_lines:
    print(line)
print('};')
