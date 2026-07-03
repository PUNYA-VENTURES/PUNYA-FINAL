import zipfile
from pathlib import Path
p = Path('temp-info-corse-details.docx')
with zipfile.ZipFile(p) as z:
    data = z.read('word/document.xml').decode('utf-8', errors='ignore')
terms = ['Adventure', 'Team Challenges', 'Experiential Workshops', 'Outdoor Leadership', 'Problem Solving', 'Collaborative Learning Activities', 'Adventure-Based', 'Learning Activities', 'Problem Solving Expeditions', 'Collaborative']
for term in terms:
    idx = data.find(term)
    print('TERM:', term, 'IDX:', idx)
    if idx != -1:
        start = max(0, idx-100)
        end = min(len(data), idx+100)
        print(data[start:end].replace('\n', ' '))
        print('---')
