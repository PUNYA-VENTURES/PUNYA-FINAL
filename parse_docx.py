import zipfile
import xml.etree.ElementTree as ET
from pathlib import Path

path = Path('temp-info-corse-details.docx')
with zipfile.ZipFile(path) as z:
    xml = z.read('word/document.xml')
root = ET.fromstring(xml)
ns = {'w': 'http://schemas.openxmlformats.org/wordprocessingml/2006/main'}
paragraphs = []
for p in root.findall('.//w:p', ns):
    texts = [t.text for t in p.findall('.//w:t', ns) if t.text]
    paragraphs.append(''.join(texts).strip())
for i, p in enumerate(paragraphs):
    if 'Outdoor' in p or 'Experiential' in p or 'Team' in p or 'Leadership' in p or 'Adventure' in p or 'Problem' in p or 'Collaborative' in p or 'Strategic' in p:
        print(i, p)

print('TOTAL PARAGRAPHS', len(paragraphs))
