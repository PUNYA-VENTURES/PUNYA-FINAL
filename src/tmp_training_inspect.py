import pathlib
import re
root = pathlib.Path('src/lib')
text = (root / 'trainingData.ts').read_text(encoding='utf-8')
slugs = re.findall(r'slug: "([^"]+)"', text)
print('total slugs', len(slugs))
for i, s in enumerate(slugs, 1):
    print(f'{i}: {s}')
print('---')
asset_dir = pathlib.Path('src/assets/Training section Image')
files = sorted([f.name for f in asset_dir.iterdir() if f.is_file()])
print('asset count', len(files))
for f in files:
    print(f)