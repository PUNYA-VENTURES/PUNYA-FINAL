import zipfile, re, pathlib
p = pathlib.Path('temp-info-corse-details.docx')
with zipfile.ZipFile(p) as z:
    data = z.read('word/document.xml').decode('utf-8', errors='ignore')
    paras = re.findall(r'<w:p[\\s\\S]*?</w:p>', data)
    texts = [re.sub(r'<[^>]+>', '', p).strip() for p in paras]
    for i, t in enumerate(texts):
        if any(term in t for term in ['Outdoor', 'Experiential', 'Leadership', 'Adventure', 'Team', 'Strategic', 'Problem', 'Collaborative', 'Organizational', 'Values', 'Innovation']):
            print(i, t)
