import zipfile, re
from pathlib import Path
p = Path('temp-info-corse-details.docx')
with zipfile.ZipFile(p) as z:
    xml = z.read('word/document.xml').decode('utf-8', errors='ignore')
# extract paragraph texts
paras = re.findall(r'<w:p[\s\S]*?</w:p>', xml)
texts = [re.sub(r'<[^>]+>', '', p).strip() for p in paras]
# show paragraph indices around keyword hits
keywords = ['Outdoor Team Development Programs', 'Experiential outdoor activities', 'Adventure-Based Learning', 'Team Challenges', 'Experiential Workshops', 'Outdoor Leadership Labs', 'Problem Solving Expeditions', 'Collaborative Learning Activities', 'Outdoor', 'Experiential', 'Adventure', 'Leadership', 'Problem', 'Collaborative']
hits = []
for i,t in enumerate(texts):
    if any(k.lower() in t.lower() for k in keywords):
        hits.append((i,t))
for i,t in hits[:50]:
    print('---', i)
    for j in range(max(0,i-5), min(len(texts), i+6)):
        print(j, texts[j])
print('TOTAL HITS', len(hits))
print('TOTAL PARAS', len(texts))
