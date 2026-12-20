from pathlib import Path
import json,re
ROOT=Path(__file__).resolve().parents[1]
web=json.loads((ROOT/'site/exercises.json').read_text())
native=json.loads((ROOT/'native/exercises.json').read_text())
assert web == native
# Treinos de braço A (6) e B (8), como sempre foram; B3 continua sem demonstração.
braco=[x for x in web if x['treino'] in 'AB']
assert {x['id'] for x in braco} == {'a1','a2','a3','a4','a5','a6','b1','b2','b3','b4','b5','b6','b7','b8'}
assert next(x for x in web if x['id']=='b3')['imagem'] is None
# 1.5.0: os quatro treinos da semana (C e E empurram, D e F puxam) com o exercício principal de cada espaço da proposta.
assert len(web)==40, len(web)
ids=[x['id'] for x in web]
assert len(set(ids))==len(ids), 'ids repetidos'
semana=[x for x in web if x['treino'] in 'CDEF']
assert all(re.fullmatch(r'[c-f]\d-[a-z]\d{2}', x['id']) for x in semana), ids
assert {t: sum(x['treino']==t for x in web) for t in 'ABCDEF'} == {'A':6,'B':8,'C':7,'D':6,'E':7,'F':6}
assert {t: sum(x['series'] for x in web if x['treino']==t) for t in 'CDEF'} == {'C':16,'D':14,'E':16,'F':14}, 'séries por treino diferentes da proposta'
for x in semana:
    assert x['id'].startswith(x['codigo'].lower()+'-') and x['id'].endswith(x['catalogo'].lower()), x['id']
for x in web:
    assert x['treino']==x['codigo'][0], x['id']
# Supino reto no chão (C1, fixo) ainda sem ilustração: aparece como "sem imagem", nunca com arte de outro exercício.
c1=next(x for x in web if x['id']=='c1-h01')
assert c1['imagem'] is None and c1['imagemAlternativa'] is None
data_ts=(ROOT/'native/src/data.ts').read_text()
for ex in web:
    for campo in ('imagem','imagemAlternativa'):
        if ex[campo]:
            assert (ROOT/'site'/ex[campo]).is_file(), (ex['id'], ex[campo])
            nome=ex[campo].split('/')[-1]
            assert (ROOT/'native/assets/exercicios'/nome.replace('.png','.jpg')).is_file(), nome
            assert f"'{nome}': require(" in data_ts, f'{nome} não está no mapa de imagens do app (native/src/data.ts)'
    # A Camila tem arte em todo exercício que tem alguma ilustração.
    if ex['imagem']: assert ex['imagemAlternativa'], f"{ex['id']}: falta a ilustração da Camila"
assert sum(1 for x in semana if x['imagemAlternativa']) == 25
# O quadro da ilustração toma a forma da imagem: cada arquivo do app tem a proporção certa em RATIO (native/src/data.ts).
def jpeg_size(path):
    b=path.read_bytes(); i=2
    while i < len(b):
        assert b[i]==0xFF, path; m=b[i+1]; n=int.from_bytes(b[i+2:i+4],'big')
        if m in (0xC0,0xC1,0xC2): return int.from_bytes(b[i+7:i+9],'big'), int.from_bytes(b[i+5:i+7],'big')
        i+=2+n
    raise AssertionError(path)
ratios=dict((k,float(v)) for k,v in re.findall(r"'([\w]+\.png)': ([0-9.]+),",data_ts))
for nome in re.findall(r"'([\w]+\.png)': require\(",data_ts):
    w,h=jpeg_size(ROOT/'native/assets/exercicios'/nome.replace('.png','.jpg'))
    assert nome in ratios and abs(ratios[nome]-w/h) < 0.001, f'{nome}: proporção {ratios.get(nome)} ≠ {w}/{h} em RATIO (native/src/data.ts)'
for f in ['index.html','app.js','data.js','music.js','sounds.js','updates.js','styles.css','sw.js','manifest.webmanifest']:
    assert (ROOT/'site'/f).exists(),f
for f in ['App.tsx','SoundFX.ts','package.json','app.json','eas.json','src/store.tsx','src/data.ts','src/ui.tsx','src/ZoomView.tsx','src/music/MusicProvider.tsx','src/music/device.ts','src/music/MiniPlayer.tsx','src/screens/HomeScreen.tsx','src/screens/TrainScreen.tsx','src/screens/WorkoutScreen.tsx','src/screens/MusicScreen.tsx','src/screens/ProgressScreen.tsx','src/screens/RadioScreen.tsx','src/radio/api.ts','src/radio/GlobeView.tsx','src/music/BagArt.tsx','src/glyphs.tsx','src/text.tsx','assets/globe/globe.html','metro.config.js']:
    assert (ROOT/'native'/f).exists(),f
assert 'a ruivinha' in (ROOT/'site/app.js').read_text()
assert 'MiniPlayer' in (ROOT/'native/App.tsx').read_text()
assert 'crossfade' in (ROOT/'site/music.js').read_text()
assert json.loads((ROOT/'native/app.json').read_text())['expo']['name']=='Modo Treino'
# Exceção: Cassette.tsx usa cover só na foto que a pessoa põe no rótulo da fita (não é arte de exercício).
for f in [ROOT/'native/App.tsx', *(ROOT/'native/src').rglob('*.tsx')]:
    if f.name == 'Cassette.tsx': continue
    assert 'resizeMode="cover"' not in f.read_text(),f'{f}: arte de exercício nunca com cover (CLAUDE.md)'
print(f'OK: {len(web)} exercícios, arquivos de imagem, cópia nativa, Modo Música e identidade.')

for style in ('suave','arcade','minimal'):
    for event in ('button','series','finish','rest','count'):
        for platform in ('site','native'):
            f=ROOT/platform/'assets'/'sounds'/style/(event+'.wav')
            assert f.exists() and f.stat().st_size>1000,f
for n in (1,2,3):
    assert (ROOT/'site/assets/sounds/voice'/f'{n}.wav').exists()
assert 'enabled:false' in (ROOT/'site/sounds.js').read_text()
assert 'enabled:false' in (ROOT/'native/SoundFX.ts').read_text()
print('OK: 3 estilos de som, contagem 3-2-1 e opções sonoras desativadas por padrão.')


# ---------------- v1.1.0: consistência, segurança e infraestrutura ----------------
import subprocess, os

# 1) lógica compartilhada idêntica nas três cópias
shared=(ROOT/'shared/logic.js').read_text()
for t in ('site/logic.js','native/logic.js'):
    assert (ROOT/t).read_text()==shared, f'{t} diverge de shared/logic.js — rode: node scripts/sync-shared.mjs'
print('OK: shared/logic.js idêntico em site/ e native/.')

# 2) uma única versão em todo lugar
def grab(path,pattern):
    m=re.search(pattern,(ROOT/path).read_text()); assert m,(path,pattern); return m.group(1)
versions={
 'native/package.json':json.loads((ROOT/'native/package.json').read_text())['version'],
 'native/app.json':json.loads((ROOT/'native/app.json').read_text())['expo']['version'],
 'package.json':json.loads((ROOT/'package.json').read_text())['version'],
 'native/App.tsx':grab('native/App.tsx',r"APP_VERSION='([^']+)'"),
 'site/updates.js':grab('site/updates.js',r"APP_VERSION='([^']+)'"),
 'site/sw.js':grab('site/sw.js',r"VERSION = '([^']+)'"),
}
assert len(set(versions.values()))==1, f'versões divergentes: {versions}'
print('OK: versão única', next(iter(versions.values())))
_maj,_min,_pat=[int(x) for x in next(iter(versions.values())).split('.')]
_vc=json.loads((ROOT/'native/app.json').read_text())['expo']['android'].get('versionCode')
assert _vc==_maj*10000+_min*100+_pat, f'android.versionCode {_vc} deveria ser {_maj*10000+_min*100+_pat} (rode scripts/bump-version.mjs)'
print('OK: versionCode do Android', _vc)

# 3) site sem dependência externa de fontes/CDN e com fontes OFL + licenças
for f in ['site/index.html','site/styles.css','site/baixar/index.html','site/baixar/baixar.css']:
    txt=(ROOT/f).read_text()
    assert 'googleapis' not in txt and 'gstatic' not in txt, f'{f} ainda depende do Google Fonts'
fonts=sorted(p.name for p in (ROOT/'site/assets/fonts').iterdir())
assert any(n.startswith('LICENSE-DMSans') for n in fonts) and any(n.startswith('LICENSE-BarlowCondensed') for n in fonts), fonts
assert not any('cartoonie' in n.lower() for n in fonts), 'Le Cartoonie não pode ser distribuída sem licença'
print('OK: tipografia local (OFL) e sem Le Cartoonie embutida.')

# 4) service worker precarrega todos os arquivos do núcleo que existem
sw=(ROOT/'site/sw.js').read_text()
for f in ['logic.js','updates.js','sounds.js','music.js','data.js','styles.css','manifest.webmanifest','baixar/index.html','baixar/baixar.js','baixar/baixar.css']:
    assert f"'./{f}'" in sw, f'sw.js não precarrega {f}'
    assert (ROOT/'site'/f).is_file(), f
manifest=json.loads((ROOT/'site/manifest.webmanifest').read_text())
for ic in manifest['icons']: assert (ROOT/'site'/ic['src']).is_file(), ic
print('OK: service worker e manifesto consistentes.')

# 5) segredos: nada de tokens/chaves em arquivos de texto versionados
PATTERNS=[r'ghp_[A-Za-z0-9]{30,}',r'github_pat_[A-Za-z0-9_]{30,}',r'gh[oprsu]_[A-Za-z0-9]{30,}',r'-----BEGIN (?:RSA |EC |OPENSSH |DSA )?PRIVATE KEY-----',r'AKIA[0-9A-Z]{16}',r'AIza[0-9A-Za-z_\-]{35}',r'xox[baprs]-[0-9A-Za-z-]{10,}']
SKIP_DIRS={'node_modules','.git','assets','dist-web','.expo'}
hits=[]
for path in ROOT.rglob('*'):
    if not path.is_file() or any(part in SKIP_DIRS for part in path.relative_to(ROOT).parts): continue
    if path.suffix.lower() in {'.png','.jpg','.wav','.woff2','.apk','.zip'} or path.name=='package-lock.json': continue
    try: txt=path.read_text(encoding='utf-8')
    except Exception: continue
    for pat in PATTERNS:
        if re.search(pat,txt): hits.append((str(path.relative_to(ROOT)),pat))
assert not hits, f'possível segredo versionado: {hits}'
print('OK: nenhum padrão de token/chave privada encontrado.')

# 6) workflows existem e o APK é standalone (release), não debug sem JS
wf=(ROOT/'.github/workflows/android-apk.yml').read_text()
assert 'assembleRelease' in wf and 'assembleDebug' not in wf, 'APK de teste deve ser standalone (assembleRelease)'
for f in ['check.yml','android-apk.yml','pages.yml']: assert (ROOT/'.github/workflows'/f).is_file(), f
print('OK: workflows de CI, APK e Pages presentes.')


# 7) assets do app: a EXTENSÃO tem que ser o formato real. O aapt2 do Android recusa JPEG com nome .png
#    ("AAPT: error: file failed to compile") e derruba o APK. (Navegadores toleram; o app nativo não.)
def sniff(path):
    head=path.read_bytes()[:12]
    if head[:8]==b'\x89PNG\r\n\x1a\n': return 'png'
    if head[:3]==b'\xff\xd8\xff': return 'jpg'
    if head[:4]==b'RIFF' and head[8:12]==b'WAVE': return 'wav'
    return 'outro'
wrong=[]
for path in (ROOT/'native/assets').rglob('*'):
    if not path.is_file(): continue
    ext=path.suffix.lower().lstrip('.'); ext='jpg' if ext=='jpeg' else ext
    if ext in ('png','jpg','wav') and sniff(path)!=ext: wrong.append((str(path.relative_to(ROOT)),ext,sniff(path)))
assert not wrong, f'extensão não confere com o formato real (quebra o APK): {wrong[:5]}'
print('OK: extensões dos assets do app conferem com o formato real.')
