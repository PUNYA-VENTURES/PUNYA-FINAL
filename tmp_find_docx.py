from pathlib import Path
import os
root = Path(r"C:\Users\P.Bhargav\OneDrive\Documents")
print('ROOT EXISTS', root.exists())
print('ROOT', root)
for child in sorted(root.iterdir(), key=lambda p: p.name.lower()):
    print(repr(child.name), '->', child)

print('\nSEARCH FOR .docx names containing info corse')
for p in root.rglob('*.docx'):
    if 'info' in p.name.lower() or 'corse' in p.name.lower():
        print('FOUND', p)
