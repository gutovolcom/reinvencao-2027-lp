"""Luz do Blender + cor por posição + luz interna = textura da tag. Preto é transparente na cena."""
import sys,bpy,numpy as np
from PIL import Image
ent,sai,W,H=sys.argv[1],sys.argv[2],700,160
L,A,R=636,96,25
im=bpy.data.images.load(ent);im.colorspace_settings.name='Non-Color'
w,h=im.size;a=np.empty(w*h*4,'f4');im.pixels.foreach_get(a);lum=a.reshape(h,w,4)[::-1,:,:3].mean(2)
y,x=np.mgrid[0:h,0:w].astype('f4');x=(x+.5)/w*W-W/2;y=(y+.5)/h*H-H/2
def liso(a,b,v):
    v=np.clip((v-a)/(b-a),0,1);return v*v*(3-2*v)
def mix(a,b,k):return a*(1-k[...,None])+b*k[...,None]
c=lambda *v:np.array(v,'f4')
g=lambda v,r:np.exp(-(v/r)**2)
# Distância até a borda da face da frente.
q=np.hypot(np.maximum(abs(x)-L/2+R,0),np.maximum(abs(y)-A/2+R,0))+np.minimum(np.maximum(abs(x)-L/2+R,abs(y)-A/2+R),0)-R
d=-q
k=liso(-95,120,x+.35*y)
tom=mix(mix(np.broadcast_to(c(1,.03,.075),(h,w,3)),c(.55,.06,.62),liso(0,.5,k)),c(.015,.44,1),liso(.42,1,k))
# Aresta: tom puro nos meios-tons, branco só no pico, como nos cards.
lum=lum*np.where(y>A/2-2,liso(L/2-34,L/2-70,abs(x)),1)
# As laterais retas ficam contínuas: média vertical do que sobrou de ruído da refração.
n=int(9*h/H);f=np.exp(-(np.arange(-n,n+1)/(n/2))**2);f/=f.sum()
media=sum(np.roll(lum,j-n,0)*p for j,p in enumerate(f));lado=liso(L/2-30,L/2-24,abs(x))*(1-liso(A/2-R-6,A/2-R+4,abs(y)));lum=lum*(1-lado)+media*lado
v=np.clip(lum,0,1);aresta=tom*(1.05*v**1.5)[...,None]+(np.clip((v-.62)/.38,0,1)**1.6*.85)[...,None]
dentro=liso(-1,1.5,d)
# Luz presa no vidro: vem dos cantos e do topo e morre no centro.
alto=np.clip(.5-y/A,0,1)
canto=np.exp(-np.hypot(x+L/2-14,(y+A/2-10)*1.5)/95)+np.exp(-np.hypot(x-L/2+14,(y+A/2-10)*1.5)/95)
base=np.exp(-np.hypot((x+L/2-60)*.55,(y-A/2+4)*2.2)/60)+np.exp(-np.hypot((x-L/2+60)*.55,(y-A/2+4)*2.2)/60)
raio=(g(x+L/2-60-1.5*(y+A/2),16)+g(x-L/2+60+1.5*(y+A/2),16))*np.exp(-(y+A/2)/60)
# Faixa do chanfro: mais clara que o miolo e fechada por uma linha fina, como a moldura dos cards.
faixa=liso(0,2,d)*(1-liso(10,12,d))
vida=.55+.45*np.sin(x*.021+1.1)*np.cos(x*.0093)+.9*(g(x+245,80)+g(x-250,75))
linha=g(d-11.5,.9)*(.16+.34*np.clip(vida,0,2))
miolo=c(.010,.008,.022)+tom*(.035+.085*alto**1.5+.36*canto+.20*base+.13*raio+.10*np.exp(-np.maximum(d-11,0)/12)+faixa*(.07+.17*np.clip(vida,0,2)))[...,None]+mix(tom,np.ones_like(tom),np.full((h,w),.35,'f4'))*linha[...,None]
# Contorno externo fino, quase branco onde a luz bate.
forte=np.clip(vida,0,2)*(.55+.45*alto)+.55*canto
miolo+=mix(tom,np.ones_like(tom),np.clip(.12+.38*forte,0,.9))*(g(d-1.6,1.15)*(.30+.55*forte))[...,None]
rgb=aresta+miolo*dentro[...,None]
# Halo curto em volta, a mesma luz que os cards espalham no ar.
fora=np.exp(-np.maximum(q,0)/9)*(1-dentro)*(.10+.16*(g(x+250,110)+g(x-255,100)))
rgb+=tom*fora[...,None]*liso(0,14,np.minimum(H/2-abs(y),W/2-abs(x)))[...,None]
# Espessura: a face de trás aparece logo abaixo, em vidro translúcido, com a aresta acesa.
qx,qy=abs(x)/.988,abs(y-7.5)
dt=-(np.hypot(np.maximum(qx-L/2+R,0),np.maximum(qy-A/2+R,0))+np.minimum(np.maximum(qx-L/2+R,qy-A/2+R),0)-R)
baixo=liso(-.5,1.5,dt)*(1-dentro)
rgb+=tom*(baixo*(.10+.10*np.clip(vida,0,2)))[...,None]
rgb+=mix(tom,np.ones_like(tom),np.clip(.10+.30*vida,0,.8))*(g(dt-1.2,.9)*(.16+.34*np.clip(vida,0,2))*np.where(dentro>.5,.28,1))[...,None]
Image.fromarray((np.clip(rgb,0,1)*255+.5).astype('u1')).resize((1400,320),Image.LANCZOS).save(sai,**({'quality':93,'method':6} if sai.endswith('webp') else {}))
