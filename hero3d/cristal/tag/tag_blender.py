"""Tag de data em vidro (Blender/Cycles). 1 unidade = 100 px da arte da cena.
Uso, com o pacote bpy instalado: python tag_blender.py luz 3 512 && python compor.py luz.png ../assets/tag.webp"""
import sys, math, bpy
from mathutils import Vector
saida=sys.argv[1]; esc=float(sys.argv[2]); spp=int(sys.argv[3])
L,A,P,R,CH=6.36,.96,.50,.26,.10      # largura, altura, espessura, raio do canto, chanfro
QW,QH=7.00,1.60                       # quadro renderizado, centrado na face da frente
CAM=(.11,-11.5,-1.35)                 # mesma câmera da cena, relativa ao centro da tag

bpy.ops.wm.read_factory_settings(use_empty=True)
sc=bpy.context.scene
pr=bpy.context.preferences.addons['cycles'].preferences
sc.render.engine='CYCLES'
try:
    pr.compute_device_type='OPTIX';pr.get_devices()
    for d in pr.devices:d.use=d.type=='OPTIX'
    sc.cycles.device='GPU'
except Exception as e:print('CPU',e)

def novo(nome,obj):
    o=bpy.data.objects.new(nome,obj);sc.collection.objects.link(o);return o

# Bloco: retângulo arredondado com chanfro reto e polido, como os cards.
c=bpy.data.curves.new('perfil','CURVE');c.dimensions='2D';c.fill_mode='BOTH'
sp=c.splines.new('POLY');pts=[]
for cx,cy,a0 in ((L/2-R,A/2-R,0),(-L/2+R,A/2-R,90),(-L/2+R,-A/2+R,180),(L/2-R,-A/2+R,270)):
    for k in range(97):
        a=math.radians(a0+90*k/96);pts.append((cx+(R-CH)*math.cos(a),cy+(R-CH)*math.sin(a)))
sp.points.add(len(pts)-1)
for q,(x,y) in zip(sp.points,pts):q.co=(x,y,0,1)
sp.use_cyclic_u=True
c.extrude=P/2-CH;c.bevel_depth=CH;c.bevel_resolution=6
bloco=novo('bloco',c);bloco.rotation_euler=(math.pi/2,0,0);bloco.location=(0,P/2,0)

def material(nome):
    m=bpy.data.materials.new(nome);m.use_nodes=True;n=m.node_tree;n.nodes.clear();return m,n,n.nodes.new('ShaderNodeOutputMaterial')
m,n,out=material('vidro')
g=n.nodes.new('ShaderNodeBsdfPrincipled')
for k,v in {'Base Color':(1,1,1,1),'Roughness':.02,'IOR':1.47,'Transmission Weight':1}.items():g.inputs[k].default_value=v
n.links.new(g.outputs[0],out.inputs[0]);c.materials.append(m)

# Cor da luz conforme o lado: vermelho, magenta curto no centro, azul.
def painel(nome,loc,tam,normal,forca,manchas=(),cor=None,suave=.5):
    me=bpy.data.meshes.new(nome);w,h=tam
    me.from_pydata([(-w/2,-h/2,0),(w/2,-h/2,0),(w/2,h/2,0),(-w/2,h/2,0)],[],[(0,1,2,3)])
    o=novo(nome,me);o.location=loc;o.rotation_euler=Vector(normal).to_track_quat('Z','Y').to_euler()
    m,n,out=material(nome);N=n.nodes;K=n.links
    geo=N.new('ShaderNodeNewGeometry');sep=N.new('ShaderNodeSeparateXYZ');K.new(geo.outputs['Position'],sep.inputs[0])
    em=N.new('ShaderNodeEmission')
    if cor:em.inputs[0].default_value=(*cor,1)
    else:
        mr=N.new('ShaderNodeMapRange');mr.inputs[1].default_value=-L/2;mr.inputs[2].default_value=L/2;K.new(sep.outputs[0],mr.inputs[0])
        rp=N.new('ShaderNodeValToRGB');K.new(mr.outputs[0],rp.inputs[0]);e=rp.color_ramp.elements
        e[0].color=e[1].color=(1,1,1,1)
        # Manchas quase brancas: os pontos quentes que correm pelas arestas dos cards.
        soma=None
        for px,lg,ft in manchas:
            s=N.new('ShaderNodeMath');s.operation='SUBTRACT';K.new(sep.outputs[0],s.inputs[0]);s.inputs[1].default_value=px
            d=N.new('ShaderNodeMath');d.operation='DIVIDE';K.new(s.outputs[0],d.inputs[0]);d.inputs[1].default_value=lg
            q=N.new('ShaderNodeMath');q.operation='MULTIPLY';K.new(d.outputs[0],q.inputs[0]);K.new(d.outputs[0],q.inputs[1])
            ne=N.new('ShaderNodeMath');ne.operation='MULTIPLY';K.new(q.outputs[0],ne.inputs[0]);ne.inputs[1].default_value=-1
            ex=N.new('ShaderNodeMath');ex.operation='EXPONENT';K.new(ne.outputs[0],ex.inputs[0])
            mu=N.new('ShaderNodeMath');mu.operation='MULTIPLY';K.new(ex.outputs[0],mu.inputs[0]);mu.inputs[1].default_value=ft
            if soma:
                ad=N.new('ShaderNodeMath');ad.operation='ADD';K.new(soma.outputs[0],ad.inputs[0]);K.new(mu.outputs[0],ad.inputs[1]);soma=ad
            else:soma=mu
        if soma:
            mx=N.new('ShaderNodeMix');mx.data_type='RGBA';cl=N.new('ShaderNodeMath');cl.operation='MULTIPLY';cl.use_clamp=True
            K.new(soma.outputs[0],cl.inputs[0]);cl.inputs[1].default_value=.10
            K.new(cl.outputs[0],mx.inputs['Factor']);K.new(rp.outputs[0],mx.inputs[6]);mx.inputs[7].default_value=(1,1,1,1)
            K.new(mx.outputs[2],em.inputs[0])
            ad=N.new('ShaderNodeMath');ad.operation='ADD';K.new(soma.outputs[0],ad.inputs[0]);ad.inputs[1].default_value=1
            fo=N.new('ShaderNodeMath');fo.operation='MULTIPLY';K.new(ad.outputs[0],fo.inputs[0]);fo.inputs[1].default_value=forca;K.new(fo.outputs[0],em.inputs[1])
        else:K.new(rp.outputs[0],em.inputs[0])
    if cor or not manchas:em.inputs[1].default_value=forca
    K.new(em.outputs[0],out.inputs[0]);me.materials.append(m);o.visible_camera=False
    return o
# Luz neutra em volta do bloco. A cor entra em compor.py, conforme a posição.
b=(1,1,1)
painel('cima',(0,.05,1.5),(9,.45),(0,0,-1),.55,((-2.45,.45,16),(2.5,.42,16),(-.9,.35,4),(1.0,.3,3)))
painel('cimatras',(0,1.8,1.3),(9,.5),(0,-.7,-.7),.7,((-1.8,.7,5),(2.0,.6,5)))
painel('baixo',(0,-.1,-1.5),(9,.4),(0,0,1),.5,((-1.6,.55,8),(1.9,.55,8)))
painel('esq',(-4.2,0,.2),(.7,.6),(1,0,0),5,cor=b)
painel('dir',(4.2,0,.2),(.7,.6),(-1,0,0),5,cor=b)

w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[1].default_value=0
cam=bpy.data.cameras.new('cam');co=novo('cam',cam);co.location=CAM;co.rotation_euler=(math.pi/2,0,0)
cam.sensor_fit='HORIZONTAL';cam.sensor_width=36;cam.lens=36*11.5/QW
cam.shift_x=-CAM[0]/QW;cam.shift_y=-CAM[2]/QW
sc.camera=co
r=sc.render;r.resolution_x=round(QW*100*esc);r.resolution_y=round(QH*100*esc);r.resolution_percentage=100
r.image_settings.file_format='PNG';r.image_settings.color_mode='RGB';r.image_settings.color_depth='16'
cy=sc.cycles;cy.samples=spp;cy.use_denoising=True;cy.denoising_input_passes="RGB_ALBEDO_NORMAL";cy.max_bounces=24;cy.transmission_bounces=24;cy.glossy_bounces=16;cy.caustics_reflective=True;cy.caustics_refractive=True;cy.sample_clamp_indirect=0;cy.filter_width=1.2
sc.view_settings.view_transform='Standard';sc.view_settings.look='None'
r.filepath=saida+'.png';bpy.ops.render.render(write_still=True)
