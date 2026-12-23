"""Gera dist/premium.html com o conteúdo local e as mídias do projeto."""
from pathlib import Path
from html import escape
import re,json,random,base64,hashlib
import build
import shutil

ROOT = Path(__file__).resolve().parent
SRC = ROOT/'src'/'premium'
DIST = ROOT/'dist'
def read(p):return p.read_text(encoding='utf8')
def fonts():
    for family,weight in build.FONTS:
        if (family,weight)==('Margem',400):continue
        path=SRC/'fontes'/f'{family}-{weight}.woff2'
        data=base64.b64encode(path.read_bytes()).decode()
        yield f"@font-face{{font-family:{family};font-weight:{weight};font-display:swap;src:url(data:font/woff2;base64,{data}) format('woff2')}}"

def aplicar_v2(html):
    """Versão 2: formulário na hero (sem a seção de convite) e mural de professores."""
    # Foto nova dos professores e sócios na seção do Gran. A v1 segue com a anterior.
    a=html.index('<div class="study equipe">');b=html.index('</div>',a)+len('</div>')
    html=html[:a]+read(SRC/'v2'/'equipe.html').rstrip('\n')+html[b:]
    a=html.index('<div class="h3d__copy">');b=html.index('<div class="h3d__track">')
    html=html[:a]+read(SRC/'v2'/'hero.html')+html[b:]
    a=html.index('<section class="signup" id="convite"')
    fim='<div class="seam seam-2" aria-hidden="true"></div>\n'
    b=html.index(fim,a)+len(fim)
    html=html[:a]+html[b:]
    # A hero é uma imagem parada: sem cristal.js, sem WebGL e sem trecho de rolagem preso.
    # No desktop a imagem já traz a tag de data (hero3d/cristal/capa.py).
    capa=lambda e:', '.join(f'assets/capa-tag-{w}.{e} {w}w' for w in (840,1280,1920))
    movel='assets/capa-840.webp 840w, assets/capa-1280.webp 1280w'
    antiga=re.search(r'<link rel="preload" as="image"[^>]*>',html)[0]
    for antes,depois in (
        ('<section class="h3d"','<section class="h3d h3d--static"'),
        ('<script src="cristal.js" defer></script>\n',''),
        (antiga,f'<link rel="preload" as="image" type="image/avif" media="(min-width:1024px)" imagesrcset="{capa("avif")}" imagesizes="51vw" fetchpriority="high">\n'
                f'<link rel="preload" as="image" type="image/webp" media="(max-width:1023px)" imagesrcset="{movel}" imagesizes="100vw" fetchpriority="high">'),
        ('<div class="cristal"><picture>','<div class="cristal"><picture>'+''.join(f'<source media="(min-width:1024px)" type="image/{e}" srcset="{capa(e)}" sizes="51vw">' for e in ('avif','webp')))):
        if html.count(antes)!=1:raise ValueError(antes)
        html=html.replace(antes,depois)
    a=html.index('<section id="professores">');b=html.index('</section>',a)+len('</section>')
    return html[:a]+read(SRC/'v2'/'professores.html').rstrip('\n')+html[b:]

def build_page(variant='v1'):
    icons=build.load_icons()
    html=read(SRC/'page.html')
    if variant=='v2':html=aplicar_v2(html)
    js=read(ROOT/'src'/'app.js')
    copy=json.loads(read(SRC/'copy-aprovada.json'))
    value=lambda x: escape(copy[x])
    payload={key:copy[key] for key in ['carreiras','docentes','pistas','pistaNome','bonusNome','previstas','principais']}
    shared=js[js.index('const LIVE_AT'):js.index('const CAREERS')]+ 'const copy='+json.dumps(payload,ensure_ascii=False).replace('</','<\\/')+';\nconst CAREERS=copy.carreiras.sort((a,b)=>b.vagas-a.vagas), PROFS=copy.docentes;\n'+js[js.index('const fmt ='):js.index('function initForms()')]
    data=json.loads(read(ROOT/'ref/img/aprov.json'))
    photos=[(k,*data['people'][idx]) for k,idx in enumerate(data['has'])]
    random.Random(2027).shuffle(photos)
    # Índice no arquivo aprovados.webp, antes do embaralhamento.
    sideways={214,277}
    cells=[]
    for y,row in enumerate(build.G18):
        for x,c in enumerate(row):
            k,name,exam=photos[(y*18+x)%len(photos)]
            if (x,y) in {(1,5),(1,6)}:
                c='r'
            turn=';--turn:90deg' if k in sideways else ''
            cells.append(f'<button class="tile t{c}" tabindex="{-1 if cells else 0}" style="--x:{k%20};--y:{k//20}{turn}" aria-label="{escape(name)} · {escape(exam)}"></button>')
    script=read(SRC/'main.js')
    if variant=='v2':
        # O palco da v2 tem script próprio. O trecho antigo continua no main.js, sem uso, só
        # para a versão 1 sair idêntica; pode ser apagado quando ela puder mudar.
        a=script.index('// Versão 2: palco com todos');b=script.index('const sections=')
        script=script[:a]+read(SRC/'v2'/'palco.js')+script[b:]
        # Retratos de 600 px: no palco a foto passa dos 450 px dos arquivos da versão 1.
        for foto in (SRC/'v2'/'retratos').glob('*.webp'):
            dest=DIST/'img/prof/600'/foto.name
            dest.parent.mkdir(parents=True,exist_ok=True)
            shutil.copyfile(foto,dest)
    faq=copy["duvidas"]
    answers=''.join(f'<details name="perguntas"><summary>{escape(q)}<span></span></summary><p>{escape(a)}</p></details>' for q,a in faq)
    if len(faq)!=10: raise ValueError('FAQ')
    form=read(SRC/'form.html')
    if variant=='v2':
        # Na v2 o WhatsApp vem logo depois do nome (lado a lado) e o e-mail embaixo:
        # a ordem do HTML acompanha a ordem visual, e o Tab também.
        linhas=form.split('\n')
        email=next(i for i,l in enumerate(linhas) if 'name="email"' in l)
        whats=next(i for i,l in enumerate(linhas) if 'name="whatsapp"' in l)
        linhas[email],linhas[whats]=linhas[whats],linhas[email]
        form='\n'.join(linhas)
    for tag,val in [('form',form),('faq',answers),('mosaic',''.join(cells)),('logo',build.load_logo()),('styles',''.join(fonts())+read(SRC/'tokens.css')+read(SRC/'style.css')+read(SRC/'layout.css')+read(SRC/'campanha.css')+read(SRC/'copy.css')+read(SRC/'portais.css')+read(SRC/'palco.css')+read(SRC/'energia.css')+read(SRC/'ajustes.css')+read(ROOT/'hero3d/cristal/cristal.css')+(read(SRC/'v2'/'v2.css')+read(SRC/'v2'/'hero.css') if variant=='v2' else '')),('scripts',shared+script.replace('__ORGAOS__',read(SRC/'orgaos.json')))]:
        html=html.replace('{{'+tag+'}}',val)
    contexto,sep,promessa=value('apoio').partition('Você merece a estabilidade')
    destaque=['novidades de 2027','Panorama dos concursos','histórias','maior desconto do ano + bônus secreto']
    glifos=[
        'M10 4l2.4 6.6L19 13l-6.6 2.4L10 22l-2.4-6.6L1 13l6.6-2.4L10 4Zm9-2v6m-3-3h6',
        'M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2V5Zm6-2v16m6-14v16',
        'M16 21v-2a5 5 0 0 0-5-5H7a5 5 0 0 0-5 5v2M13 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0Zm9 14v-2a5 5 0 0 0-4-5m-1-11a4 4 0 0 1 0 8',
        'M2 8h20v4H2zM4 12v9h16v-9m-8 9V8m0 0C2 9 4 1 8 3c2 1 4 5 4 5Zm0 0c10 1 8-7 4-5-2 1-4 5-4 5Z']
    def item_final(i,text):
        line=escape(text)
        if i>=len(glifos):return '<li>{{icon:check-circle}}<span>'+line+'</span></li>'
        line=line.replace(destaque[i],'<strong>'+destaque[i]+'</strong>').replace('só ao vivo.', '<b>só ao vivo.</b>')
        return '<li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+glifos[i]+'"/></svg><span>'+line+'</span></li>'
    fields={
        'tituloFinal':value('ultima-chamadaTitulo').replace('ao vivo,','<em>ao vivo,</em>').replace('em 4 de janeiro!', '<span>em 4 de janeiro!</span>'),
        'textoFinal':value('ultimoTexto').replace('A inscrição','<br>A inscrição').replace('grátis','<strong>grátis</strong>').replace('menos de um minuto.', '<strong>menos de um minuto.</strong>'),
        'horaFinal':value('fimHora').replace(', às ', ', <small>às ' )+'</small>',
        'avisoFinal':value('fimWhatsapp').replace('WhatsApp.', '<strong>WhatsApp.</strong>'),
        'legal': value('privacidade').replace('Política de Privacidade','<a href="https://www.grancursosonline.com.br/politica-de-privacidade">Política de Privacidade</a>'),
        'marca':value('marca').replace('.2027','<b>.2027</b>'),
        'leadTitle':value('chamada').replace('vida financeira','<br>vida financeira').replace('para sempre!', '<span>para sempre!</span>'),
        'contexto':contexto.strip() if sep else '',
        'pitch':sep.replace('estabilidade','<em>estabilidade</em>')+' <span>'+promessa.strip()+'</span>' if sep else value('apoio'),
        'horario':value('data').replace(' às ', ' <small>às</small> '),
        'transmissao':value('gratis').replace('no YouTube','<small>no YouTube</small>'),
        'lembrete':value('whatsapp').replace('É grátis!', '<strong>É grátis!</strong>').replace('WhatsApp','<b>WhatsApp</b>'),
        'mapTitle':value('mapa').replace('Mapa dos Concursos 2027','<em>Mapa dos Concursos 2027</em>'),
        'mosaicCaption':value('mosaico').replace('Clique em','<span class="desktop">Clique em')+'</span>',
        'pillars':''.join('<div><span>{{icon:'+symbol+'}}</span><div><h3>'+escape(h)+'</h3><p>'+escape(t)+'</p></div></div>' for symbol,(h,t) in zip(['library','video-camera','community'],copy['pilares'])),
        'numbers':''.join('<div><b>'+escape(n)+'</b>'+escape(t)+'</div>' for n,t in copy['numeros']),
        'steps':''.join(item_final(i,t) for i,t in enumerate(copy['passos']))
    }
    def resolve(m):
        k=m[1]
        if k.startswith('heading:'):
            prefix=k.split(':')[1]
            focus=value(prefix+'Foco')
            return value(prefix+'Titulo').replace(focus,'<em>'+focus+'</em>')
        return fields[k] if k in fields else value(k)
    html=re.sub(r'\[\[([a-zA-Z:-]+)\]\]',resolve,html)
    html=re.sub(r'{{icon:([\w-]+)}}',lambda m:build.icon_svg(icons,m.group(1)),html)
    if '{{' in html: raise ValueError(re.findall(r'{{[^}]*}}',html))
    cristal = ROOT/'hero3d'/'cristal'
    # Muda só quando a cena muda: o navegador nunca combina página nova com script antigo.
    versao=hashlib.md5(b''.join((cristal/f).read_bytes() for f in ('cristal.js','assets/movimento.js','assets/tag.webp'))).hexdigest()[:8]
    html=html.replace('src="cristal.js"','src="cristal.js?v='+versao+'"')
    for rel in ('cristal.js', 'cristal.css', 'assets/capa.jpg', 'assets/destaque.woff2',
                'assets/cristal.webp', 'assets/piso.webp', 'assets/recursos-local.js',
                'assets/capa-840.webp','assets/capa-1280.webp',
                'assets/capa-tag-840.webp','assets/capa-tag-1280.webp','assets/capa-tag-1920.webp',
                'assets/capa-tag-840.avif','assets/capa-tag-1280.avif','assets/capa-tag-1920.avif',
                'assets/movimento.js', 'assets/cristal.mp4', 'assets/cristal.webm',
                'assets/LICENSE-three.txt'):
        dest = DIST/rel
        dest.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(cristal/rel, dest)
    nome='v2.html' if variant=='v2' else 'premium.html'
    (DIST/nome).write_text(html,encoding='utf8')
    print('dist/'+nome)
if __name__=='__main__':
    build_page()
    build_page('v2')

