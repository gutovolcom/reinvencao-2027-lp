"""Gera a capa e o vídeo reserva da cena. Com o argumento "tag", os da versão 2."""
import sys
from pathlib import Path
from subprocess import Popen,PIPE
from playwright.sync_api import sync_playwright

root=Path(__file__).resolve().parent
tag='tag' in sys.argv[1:]
nome,capa,detalhe=('cristal-tag','capa-tag','Detalhe-tag') if tag else ('cristal','capa','Detalhe')
altura=1144 if tag else 1024
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome') if tag else p.chromium.launch(args=['--enable-unsafe-swiftshader','--use-angle=swiftshader'])
    page=b.new_page(viewport={'width':1280,'height':altura})
    page.goto((root/'render.html').as_uri()+('?tag' if tag else ''))
    page.wait_for_selector('body[data-ready=webgl]')
    page.add_style_tag(content=':root{--bar:0px}footer{display:none}body{height:100svh}.focus .scene{width:100vw}')
    bounds=page.locator('canvas').bounding_box()
    print(bounds)
    assert abs(bounds['x'])<1 and abs(bounds['y'])<1 and abs(bounds['width']-1280)<1
    with Popen(['ffmpeg','-loglevel','error','-y','-f','image2pipe','-framerate','25','-vcodec','mjpeg','-i','pipe:0','-an','-c:v','libx264','-threads','4','-g','5','-crf','16','-preset','fast','-pix_fmt','yuv420p','-movflags','+faststart',str(root/'assets'/(nome+'.mp4'))],stdin=PIPE) as v:
        for i in range(116):
            page.evaluate('t=>show(t)',i/115)
            frame=page.screenshot(type='jpeg',quality=97)
            if i==0:(root/'assets'/(capa+'.jpg')).write_bytes(frame)
            if i==115:(root/(detalhe+'.jpg')).write_bytes(frame)
            if i%25==0:print(i,flush=True)
            v.stdin.write(frame)
    assert v.returncode==0
    from subprocess import run
    run(['ffmpeg','-loglevel','error','-y','-i',str(root/'assets'/(nome+'.mp4')),'-vf','scale=1000:894' if tag else 'scale=1000:800','-c:v','libvpx-vp9','-row-mt','1','-threads','4','-speed','5','-g','5','-crf','23','-b:v','0',str(root/'assets'/(nome+'.webm'))], check=True)
    b.close()

