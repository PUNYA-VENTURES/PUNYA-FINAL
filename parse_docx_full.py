from docx import Document
from pathlib import Path
import re
path=Path('temp-info-corse-details.docx')
doc=Document(path)
kw = re.compile(r'Adventure-Based Learning|Team Challenges|Leadership Retreats|Experiential Learning Labs|Innovation & Creativity Workshops|Organizational Development Interventions|Outdoor Leadership Labs|Experiential Workshops|Collaborative Learning Activities|Program Overview|Core Learning Areas|Key Outcomes|Ideal For|Duration:|Delivery Mode:|Certificate:|Corporate Customization:|Price|Price & Enrollment', re.I)
print('--- Paragraphs ---')
for i,p in enumerate(doc.paragraphs, start=1):
    t=p.text.strip()
    if t and kw.search(t):
        print(f'{i}: {t}')
print('--- Tables ---')
for ti,table in enumerate(doc.tables,start=1):
    for ri,row in enumerate(table.rows,start=1):
        for ci,cell in enumerate(row.cells,start=1):
            t=cell.text.strip()
            if t and kw.search(t):
                print(f'Table {ti} R{ri}C{ci}: {t}')
