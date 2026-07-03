import pathlib
import re
import json

root = pathlib.Path('src')
training_tsx = (root / 'routes' / 'training.tsx').read_text('utf-8')
training_data = (root / 'lib' / 'trainingData.ts').read_text('utf-8')

# parse preview pillar titles and course title arrays
preview_pattern = re.compile(r'const pillars = \[(.*?)\];\n', re.S)
preview_match = preview_pattern.search(training_tsx)
if not preview_match:
    raise SystemExit('preview pillars not found')
preview_block = preview_match.group(1)

pillar_pattern = re.compile(r'\{\s*slug:\s*"([^"]+)".*?courses:\s*\[(.*?)\]', re.S)
preview_pillars = []
for slug, courses_block in pillar_pattern.findall(preview_block):
    titles = re.findall(r'"([^"]+)"', courses_block)
    preview_pillars.append((slug, titles))

# parse trainingData pillar slugs and course slugs
training_pattern = re.compile(r'const trainingData = \{.*?pillars:\s*\[(.*?)\] as Pillar\[],', re.S)
training_match = training_pattern.search(training_data)
if not training_match:
    raise SystemExit('trainingData pillars not found')
training_block = training_match.group(1)

pillar_pattern2 = re.compile(r'\{\s*id:\s*"[^"]+"\s*,\s*slug:\s*"([^"]+)".*?courses:\s*\[(.*?)\]', re.S)
training_pillars = []
for slug, courses_block in pillar_pattern2.findall(training_block):
    slugs = re.findall(r'"([^"]+)"', courses_block)
    training_pillars.append((slug, slugs))

# map course slugs to titles from trainingData courses
course_title_pattern = re.compile(r'\{\s*id:\s*"[^"]+"\s*,\s*slug:\s*"([^"]+)"\s*,\s*title:\s*"([^"]+)"', re.S)
slug_to_title = dict(course_title_pattern.findall(training_data))

print('preview pillar counts:')
for slug, titles in preview_pillars:
    print(slug, len(titles))
print('trainingData pillar counts:')
for slug, slugs in training_pillars:
    print(slug, len(slugs))

print('\nDifferences:')
for slug, titles in preview_pillars:
    training_slugs = next((s for sl, s in training_pillars if sl == slug), None)
    if training_slugs is None:
        print('missing pillar', slug)
        continue
    training_titles = [slug_to_title.get(s, f'??{s}') for s in training_slugs]
    if titles != training_titles:
        print(f'\nPillar {slug}:')
        print(' preview titles:', titles)
        print(' training titles:', training_titles)
        print(' only preview:', [t for t in titles if t not in training_titles])
        print(' only training:', [t for t in training_titles if t not in titles])
