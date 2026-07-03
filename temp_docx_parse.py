from docx import Document
from pathlib import Path
import itertools
path = Path('temp-info-corse-details.docx')
doc = Document(path)
output = Path('docx_dump.txt')
with output.open('w', encoding='utf-8') as f:
    for i, p in enumerate(doc.paragraphs, start=1):
        text = p.text.strip()
        if text:
            f.write(f"{i}: {text}\n")
print(f'Wrote {output.resolve()}')
