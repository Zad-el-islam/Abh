"""Read-only release QA. Supply a local cache; no network, OCR, or corpus edits.
Usage: python3 tests/reference-audit.py CACHE > data/reference-audit.json
CACHE filenames, source URLs and license links are documented in docs/MASTER-AUDIT.md.
"""
from pathlib import Path
from collections import Counter
from difflib import SequenceMatcher
import sys,json,hashlib,re,unicodedata,xml.etree.ElementTree as ET
root=Path(__file__).resolve().parents[1]; cache=Path(sys.argv[1])
sha=lambda b:hashlib.sha256(b).hexdigest()
nfc=lambda s:unicodedata.normalize('NFC',s.removeprefix('\ufeff'))
def rows(data):
    out={}; index=0
    for si,s in enumerate(data['data']['surahs'],1):
        assert s['number']==si and s['ayahs']
        for ai,a in enumerate(s['ayahs'],1):
            index+=1; key=f'{si}:{ai}';assert a['number']==index and a['numberInSurah']==ai and a['text'].strip() and key not in out
            out[key]=a['text']
    assert si==114 and index==6236
    return out
fixture=(root/'tests/fixtures/quran-source.json').read_bytes();actual=(cache/'alqurancloud.json').read_bytes()
a,b=rows(json.loads(fixture)),rows(json.loads(actual));assert list(a)==list(b)
matches=sum(a[k]==b[k] for k in a);assert matches==6236
digest=sha(''.join(sha(nfc(v).encode()) for v in a.values()).encode('ascii'))
assert digest=='5b58aa48fb07265a53cea6abd510d226345357dd556250e30f3ba87b8a076499'
chapters=ET.parse(cache/'tabulated-keys.xml').findall('./suras/sura');assert len(chapters)==114
counts=Counter(k.partition(':')[0] for k in a)
for i,x in enumerate(chapters,1):assert int(x.get('index'))==i and int(x.get('ayas'))==counts[str(i)]
ref={};pre=0
for i,s in enumerate(ET.parse(cache/'tanzil-stanween.xml').findall('sura'),1):
    assert int(s.get('index'))==i
    for j,v in enumerate(s.findall('aya'),1):
        assert int(v.get('index'))==j
        header=v.get('bismillah');pre+=int(bool(header))
        ref[f'{i}:{j}']=(header+' ' if header else '')+v.get('text')
assert list(ref)==list(a) and pre==112
c=Counter();edits=Counter(); samples={};different=[]
for k,at in a.items():
    bt=ref[k]
    if at==bt:c['raw_exact']+=1
    x,y=nfc(at),nfc(bt)
    if x==y:c['canonical_exact']+=1;continue
    if x.replace('\u0640','')==y.replace('\u0640',''):c['additional_only_tatweel']+=1;continue
    c['different_beyond_tatweel']+=1;different.append(k)
    for op,i,j,l,m in SequenceMatcher(None,x,y,autojunk=False).get_opcodes():
        if op=='equal':continue
        e=' '.join(f'U+{ord(n):04X}' for n in x[i:j])+' → '+' '.join(f'U+{ord(n):04X}' for n in y[l:m])
        edits[e]+=1
        target=samples.setdefault(e,[])
        if k not in target and len(target)<5:target.append(k)
assert c['canonical_exact']+c['additional_only_tatweel']+c['different_beyond_tatweel']==6236
# Only inventory the existing labels in the independent provider's bracket format.
# It is never converted to production markup or treated as Quran Foundation data.
secondaryFile=cache/'alquran-tajweed.json'
secondary=rows(json.loads(secondaryFile.read_bytes()))
assert list(secondary)==list(a)
tags=Counter(); withTags=set(); versesWithTags=0
for k,v in secondary.items():
    found=re.findall(r'\[([A-Za-z_]+)(?::[0-9]+)?\[',v)
    if found:
        versesWithTags+=1;withTags.add(k.partition(':')[0]);tags.update(found)
secondaryInventory={'source':'https://api.alquran.cloud/v1/quran/quran-tajweed','sha256':sha(secondaryFile.read_bytes()),'verseKeysChecked':len(secondary),'surahsWithSourceAnnotations':len(withTags),'versesWithSourceAnnotations':versesWithTags,'sourceLabelCounts':dict(sorted(tags.items())),'usedForDisplay':False,'limitation':'Coverage only: this encoding is not Quran Foundation text_uthmani_tajweed and does not establish a rule-by-rule match to it.'}
print(json.dumps({'chapters':114,'verses':6236,'missing':0,'duplicateKeys':0,'pinnedRoot':digest,'runtimeProvider':{'url':'https://api.alquran.cloud/v1/quran/quran-uthmani','bytesMatchFixture':fixture==actual,'rawCodepointExact':matches,'sourceSha256':sha(actual)},'tanzil':{'edition':'Uthmani v1.1; marks, sajdah, rub, sequential tanween enabled; no superscript-alif tatweel option','chaptersWithSeparateBismillah':pre,'sourceSha256':sha((cache/'tanzil-stanween.xml').read_bytes()),**c,'edits':[{'codepoints':k,'occurrences':v,'sampleVerseKeys':samples[k]} for k,v in edits.most_common()],'verseKeysBeyondTatweel':different},'quranFoundation':{'versesCompared':0,'status':'official bulk endpoint returned 403 in the preceding verified release; not retried without credentials'},'secondaryTajweedInventory':secondaryInventory,'manualTextEdits':0},ensure_ascii=False,indent=2))
