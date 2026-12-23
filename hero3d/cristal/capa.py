"""Capa parada da versão 2 no desktop (cena com a tag), em alta e sem serrilhado.
Desenha o primeiro quadro no dobro do tamanho e reduz. O brilho e o desfoque do vidro usam
níveis de mipmap, que dependem da resolução: são corrigidos para o visual não mudar.
Uso: python capa.py (precisa de playwright, pillow e Chrome)."""
import base64,io,math,re
from pathlib import Path
from PIL import Image
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parent
L,REF=3840,1064      # largura do desenho e a que a página usava num monitor de 1440 px
js=(root/'assets/movimento.js').read_text(encoding='utf8')
mais=math.log2(L/REF)
js,n=re.subn(r'(textureLod\((?:image|fundo),[^;]*?,)(\d*\.\d*|\d+)(\))',lambda m:f'{m[1]}{float(m[2])+mais:.3f}{m[3]}',js)
print('níveis corrigidos:',n)
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome',headless=True);pg=b.new_page(viewport={'width':800,'height':720})
    pg.route('**/movimento.js',lambda r:r.fulfill(body=js,content_type='text/javascript'))
    pg.goto((root/'render.html').as_uri()+'?tag');pg.wait_for_selector('body[data-ready=webgl]')
    d=pg.evaluate("""async L=>{const c=document.createElement('canvas');document.querySelector('canvas').replaceWith(c);
      const s=await criarCristal(c,undefined,L,true);s.draw(0);return c.toDataURL('image/png')}""",L)
    b.close()
im=Image.open(io.BytesIO(base64.b64decode(d.split(',')[1]))).convert('RGB');print(im.size)
for w in (840,1280,1920):
    r=im.resize((w,round(w*1252/1402)),Image.LANCZOS)
    r.save(root/f'assets/capa-tag-{w}.webp',quality=90,method=6)
    r.save(root/f'assets/capa-tag-{w}.avif',quality=72,speed=2)
    for e in ('webp','avif'):print(w,e,round((root/f'assets/capa-tag-{w}.{e}').stat().st_size/1024),'KB')
r.save(root/'assets/capa-tag.jpg',quality=95,subsampling=0)
