"""Build a standalone release. Publish only the returned public directory."""
from pathlib import Path
import hashlib
import json
import os
import shutil
import subprocess
import tempfile
import zipfile

root = Path(__file__).resolve().parent
asset_metadata = root / 'release-assets.json'
if asset_metadata.is_file():
    asset_root = (root / json.loads(asset_metadata.read_text())['asset_base']).resolve()
else:
    asset_root = root if (root / 'assets').is_dir() else root.parents[1] / 'easy'
out = root / 'output'
out.mkdir(exist_ok=True)
folder = out / 'public'
bundle = out / '雁回朝-轻松试玩.zip'
sources = ['story.js', 'save.js', 'game.js', 'seasons.js', 'voices.js', 'futures.js', 'ties.js', 'hearings.js', 'vignettes.js', 'afterhours.js', 'crossings.js', 'rounds.js', 'threads.js', 'ventures.js', 'petitions.js', 'life.js', 'additional.js', 'story-weave.js', 'dossiers-court.js', 'dossiers-city.js', 'intimacy-visits.js', 'retaliation.js', 'romance-journeys-court.js', 'romance-journeys-city.js', 'romance-motives.js', 'romance-progression.js', 'authority.js', 'encounters.js', 'continuity.js', 'bonds.js', 'family-drama.js', 'family-exchange.js', 'family.js', 'family-scenes.js', 'rivalry.js', 'date-stories.js', 'date-moments.js', 'date-replies.js', 'date-affinity.js', 'date-gifts.js', 'date-scene.js', 'date-skills.js', 'date-conflicts.js', 'date-levels.js', 'date-flirt.js', 'date-crosswinds.js', 'date-chance.js', 'date-outings.js', 'date-calls.js', 'date-episodes.js', 'court-voices.js', 'court.js', 'date-thread.js', 'date-private.js', 'performance.js', 'atmosphere.js', 'view.js', 'life-view.js', 'guide.js', 'notebook.js', 'investigation.js', 'input.js', 'soundscape.js', 'reading.js']
images = ['assets/generated/scenes/' + scene + '.webp' for scene in
          ('scene-arrival','scene-ledger','scene-rain','scene-water',
           'scene-council','hero-frost-canal','vault')]
images.extend('assets/light/' + scene + '.webp' for scene in
              ('scene-arrival','scene-ledger','scene-rain','scene-water',
               'scene-council','hero-frost-canal','vault'))
portraits = ('rong','luo','qiu','ji','yan','mei','bo','du','pei','xu','shao','wen','shen','lu','he')
images.extend(f'assets/distinct/{person}.webp' for person in portraits)
images.extend(f'assets/distinct/{person}-{mood}.webp' for person in ('rong','luo','ji') for mood in ('warm','guarded'))
date_cast = ('lu','shen','he','du','pei','yan','bo','wen','qiu')
date_portraits = [person for person in date_cast if (asset_root/f'assets/dates/{person}.webp').is_file()]
images.extend(f'assets/dates/{person}.webp' for person in date_portraits)
images.extend(name.replace('/distinct/', '/thumbs/') for name in list(images) if '/distinct/' in name)
court_art=[key for key in ('bid','steward','council','regent') if (asset_root/f'assets/places5/{key}.webp').is_file()]
images.extend('assets/places5/'+person+'.webp' for person in (*portraits,*court_art))
poses=('work','close','apart')
actors=[who for who in (*date_cast,'xu') if all((asset_root/f'assets/men5/{who}/{pose}.webp').is_file() for pose in poses)]
images.extend(f'assets/men5/{who}/{pose}.webp' for who in actors for pose in poses)
replies=[who for who in actors if (asset_root/f'assets/men5/{who}/reply.webp').is_file()]
images.extend(f'assets/men5/{who}/reply.webp' for who in replies)
images.extend('assets/home/'+person+'.webp' for person in portraits)
images.extend('assets/night/'+person+'.webp' for person in (*date_cast, 'xu'))
images.extend('assets/embrace/'+person+'.webp' for person in (*date_cast, 'xu'))
images.append('assets/unified/city-map.webp')
family_images = sorted(p.relative_to(asset_root).as_posix() for p in (asset_root/'assets/family').rglob('*.webp'))
expected_family = {f'assets/family/{person}/{variant}/{stage}.webp'
                   for person in portraits for variant in 'abcd'
                   for stage in ('baby','toddler','school','teen','adult')}
assert expected_family.issubset(family_images), 'Missing parent-specific child portraits'
images.extend(family_images)
# Activate each child's complete five-age set atomically, preserving old save URLs.
family_overrides={}
for who in portraits:
    for variant in 'abcd':
        group={key:asset_root/key.replace('/family/','/kin5/') for key in expected_family if f'/{who}/{variant}/' in key}
        if len(group)==5 and all(p.is_file() for p in group.values()):
            family_overrides.update(group)
print('Complete illustration sets:',len(actors),'actors,',len(family_overrides)//5,'lineages,',len(court_art),'court scenes')
images.extend('assets/audio/'+name+'.mp3' for name in ('yanxiashu','courtyard','ferry','watch','dawn'))
images.append('assets/generated/textures/lacquer-wall.webp')
files = images + ['assets/lettering/' + f for f in
                  ('song.woff','title.webp','trim.svg','OFL.txt','SONG-OFL.txt')]
font_override = None
if source_font := os.environ.get('YANHUI_FONT'):
    with tempfile.TemporaryDirectory(dir=out) as temp:
        glyphs=Path(temp)/'text.txt'
        glyphs.write_text(''.join((root/name).read_text() for name in sources+['index.html','style.css','visual-polish.css']))
        generated=Path(temp)/'song.woff'
        subprocess.run(['pyftsubset',source_font,'--text-file='+str(glyphs),'--flavor=woff','--output-file='+str(generated)],check=True)
        font_override = generated.read_bytes()

with tempfile.TemporaryDirectory(dir=out) as work:
    dst = Path(work)
    for file in files:
        src = family_overrides.get(file, asset_root / file) if file.startswith('assets/') else root / file
        assert src.resolve() == src and src.stat().st_size > 0
        (dst/file).parent.mkdir(parents=True,exist_ok=True)
        if file == 'assets/lettering/song.woff' and font_override:
            (dst/file).write_bytes(font_override)
        else:
            shutil.copyfile(src,dst/file)
    subprocess.run(['npm','exec','--yes','--package=terser@5.49.0','--','terser',
                    *sources,'--compress','--mangle','--toplevel','--output',str(dst/'game.js')],
                    cwd=root,check=True)
    # Translate optional chaining and nullish assignments for older WebViews.
    subprocess.run(['npm','exec','--yes','--package=esbuild@0.25.12','--','esbuild',
                    str(dst/'game.js'),'--target=ios13,chrome79','--minify-whitespace',
                    '--charset=utf8','--legal-comments=none','--outfile='+str(dst/'mobile.js')],cwd=root,check=True)
    (dst/'mobile.js').replace(dst/'game.js')
    # The cover only needs a small set of glyphs. Keep the full story font
    # available without competing with the first tap on slow connections.
    import base64
    with tempfile.TemporaryDirectory(dir=out) as tmp:
        subset=Path(tmp)/'cover.woff'
        intro='雁回朝初入京那年春天我进京领姐姐的遗物后来轮到他们排着队来求我开始游戏继续游戏重新开始自选身世人物志玩法，。·'
        subprocess.run(['pyftsubset',str(dst/'assets/lettering/song.woff'),'--text='+intro,
                        '--flavor=woff','--output-file='+str(subset)],check=True)
        encoded=base64.b64encode(subset.read_bytes()).decode()
    cover="@font-face{font-family:YanCover;font-display:swap;font-weight:200 900;src:url(data:font/woff;base64,"+encoded+") format('woff')}:root{--song:YanCover,'Songti SC',STSong,serif}body[data-mode=play],body[data-mode=ending],#folio[open]{--song:Yan,'Songti SC',STSong,serif;font-family:var(--song)}"
    (dst/'style.css').write_text((root/'style.css').read_text()+'\n'+(root/'visual-polish.css').read_text()+'\n'+cover)
    html = (root/'index.html').read_text().replace('<link rel="stylesheet" href="visual-polish.css">\n','')
    import re
    assert re.findall(r'<script src="([^"]+)"></script>',html)==sources, 'Check script order and build manifest'
    for file in sources:
        if file != 'game.js':
            html=html.replace(f'<script src="{file}"></script>\n','')
    for file in ('game.js','style.css'):
        hashed=hashlib.sha256((dst/file).read_bytes()).hexdigest()[:10]+'-'+file
        (dst/file).rename(dst/hashed)
        html=html.replace('"'+file+'"','"'+hashed+'"')
    html=html.replace('<head>', '<head data-reply-scenes="'+' '.join(replies)+'" data-men-scenes="'+' '.join(actors)+'" data-court-art="'+' '.join(court_art)+'" data-date-portraits="'+' '.join(date_portraits)+'">\n<meta name="robots" content="noindex,nofollow">')
    (dst/'index.html').write_text(html)
    # Same-origin fallback avoids another round trip for the JS and CSS.
    # This is a playable web entry, not a promise that unvisited artwork is cached.
    script,=dst.glob('*-game.js')
    style,=dst.glob('*-style.css')
    js=script.read_text()
    css=style.read_text()
    assert not re.search(r'</(?:style|script)',js+css,re.I)
    phone,n=re.subn(r'<link id="arrival-style" [^>]+>',lambda m:'<style id="arrival-style">'+css+'</style>',html)
    assert n==1
    marker='<script src="'+script.name+'"></script>'
    assert phone.count(marker)==1
    (dst/'phone.html').write_text(phone.replace(marker,'<script>'+js+'</script>'))
    (dst/'.nojekyll').touch()
    paths = sorted(p for p in dst.rglob('*') if p.is_file())
    assert len(paths)==len(files)+5
    if folder.exists():
        old_names={str(p.relative_to(folder)) for p in folder.rglob('*') if p.is_file()}
        import re
        # Builds prior to the new portraits included four obsolete expressions.
        previous_art={f'assets/distinct/{person}-{mood}.webp' for person in ('yan','qiu') for mood in ('warm','guarded')}
        previous_art.update(f'assets/dates/{person}.webp' for person in date_cast)
        allowed=set(files)|previous_art|{'.nojekyll','index.html','phone.html'}
        assert all(n in allowed or re.fullmatch('[0-9a-f]{10}-(game[.]js|style[.]css)',n) for n in old_names)
        shutil.rmtree(folder)
    with zipfile.ZipFile(bundle,'w',zipfile.ZIP_DEFLATED) as z:
        for p in paths:
            z.write(p,p.relative_to(dst))
    shutil.copytree(dst,folder)
    print(folder, len(paths), 'files',bundle.stat().st_size, 'bytes zipped')
