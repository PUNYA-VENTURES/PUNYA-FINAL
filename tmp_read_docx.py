from pathlib import Path
from docx import Document

path = Path(r"C:\Users\P.Bhargav\OneDrive\Documents\corses info'\info corse details.docx")
print('PATH:', path)
print('EXISTS:', path.exists())
if not path.exists():
    raise FileNotFoundError(path)

doc = Document(path)
for i, p in enumerate(doc.paragraphs, start=1):
    text = p.text.strip()
    if text:
        print(f'P{i}: {text}')

print('TABLES:', len(doc.tables))
for ti, table in enumerate(doc.tables, start=1):
    print(f'TABLE {ti} rows={len(table.rows)} cols={len(table.columns)}')
    for ri, row in enumerate(table.rows, start=1):
        print('ROW', ri, '|', ' | '.join(cell.text.strip().replace('\n', ' ') for cell in row.cells))
