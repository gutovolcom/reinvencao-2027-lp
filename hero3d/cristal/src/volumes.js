import * as T from 'three';
import {legenda,plano} from './legendas.js';
import marca from './marca.json';
import {distancias,cristal} from './monograma.js';
import {placa} from './placa.js';

// Coordenadas projetadas da face de cada peça no quadro inicial.
// Um único contorno fechado une a curva, a base, a haste e a barra azul.
const desenhos = [
  [113,251,'L',117,72,'Q',117,46,144,43,'Q',153,42,167,50,'L',449,206,'Q',466,213,466,232,'L',462,356,'Q',462,384,439,379,'L',132,280,'Q',112,275,113,251],
  [940,356,'L',936,232,'Q',935,213,951,205,'L',1238,50,'Q',1251,42,1264,45,'Q',1285,49,1286,73,'L',1290,254,'Q',1291,276,1268,284,'L',961,380,'Q',940,383,940,356],
  [31,522,'L',36,308,'Q',36,278,77,283,'L',403,394,'Q',415,399,414,417,'L',405,565,'Q',404,586,387,584,'L',54,550,'Q',29,548,31,522],
  [985,559,'L',983,413,'Q',983,400,994,395,'L',1320,290,'Q',1365,282,1366,310,'L',1370,524,'Q',1370,545,1347,548,'L',1002,575,'Q',985,578,985,559],
  [71,788,'L',74,601,'Q',74,570,118,571,'L',417,616,'Q',434,618,434,638,'L',434,759,'Q',434,777,417,779,'L',109,818,'Q',71,820,71,788],
  [965,761,'L',963,631,'Q',963,613,978,610,'L',1281,566,'Q',1328,563,1328,593,'L',1331,790,'Q',1331,822,1291,818,'L',983,781,'Q',965,778,965,761],
];
const escala=.46;
const mapaPronto=distancias(marca);
function monograma(i){
  return new T.Shape(marca.paths[i].map(([x,y])=>new T.Vector2(
    685+(x-marca.W/2)*escala,-502-(y-marca.H/2)*escala
  )));
}
function outline(points) {
  let [x,y,...rest]=points;
  const s=new T.Shape();
  s.moveTo(x,-y);
  for(let i=0;i<rest.length;) {
    const op=rest[i++];
    const pair=()=>[rest[i++],-rest[i++]];
    if(op==='L')s.lineTo(...pair());
    if(op==='Q')s.quadraticCurveTo(...pair(),...pair());
    if(op==='C')s.bezierCurveTo(...pair(),...pair(),...pair());
  }
  s.closePath();
  return s;
}
const vert=`
varying vec3 projected;
varying vec3 n;
varying float front;
varying vec4 clipPos;
attribute vec3 artwork;
attribute float face;
void main(){
  projected=artwork;
  n=normalize(normalMatrix*normal);
  front=face;
  gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  clipPos=gl_Position;
}`;
const frag=`
varying vec3 projected;
varying vec3 n;
varying float front;
uniform sampler2D art;
uniform sampler2D caption;
uniform mat3 cardUV;
uniform float t,delay;
uniform vec3 tint;
uniform float isLogo;
${cristal}
void main(){
  vec2 st=projected.xy/projected.z;
  vec3 c=isLogo>.5?vidro(st):texture2D(art,st).rgb;
  float q=mix(st.x,1.-st.x,step(.5,st.x)*(1.-isLogo));
  float line=q+.11*(st.y-.5)-((t-delay)*1.24-.16);
  float shine=exp(-line*line*250.);
  float lum=max(c.r,max(c.g,c.b));
  vec3 side=(.16+.44*abs(n.x)+.25*abs(n.y))*tint;
  vec3 glass=mix(side+.28*c,c,front);
  glass+=shine*(.022+lum*.22)*mix(tint,vec3(1.),.72)*(1.-.82*isLogo);
  float angle=pow(1.-abs(n.z),3.);
  glass+=angle*.08*tint;
  if(isLogo<.5 && front>.5){
    vec3 local=cardUV*vec3(st.x*1402.,(1.-st.y)*1122.,1.);
    vec2 p=local.xy/local.z;
    vec4 label=texture2D(caption,vec2(p.x,1.-p.y));
    glass=mix(glass,label.rgb,label.a);
  }
  gl_FragColor=vec4(glass,1.);
}`;
function solid(i,center,dist,art,t,fundo,mapa,quadro) {
  const logo=i>=6;
  const sign=i%2===0?-1:1;
  const thick=logo?18:16;
  const geo=new T.ExtrudeGeometry(logo?monograma(i-6):outline(desenhos[i]),{
    depth:thick,bevelEnabled:false,curveSegments:48
  });
  const pos=geo.attributes.position;
  const uv=[],face=[];
  for(let j=0;j<pos.count;j++){
    const x=pos.getX(j),y=-pos.getY(j),z=pos.getZ(j)-thick;
    // Projeção inversa em planos inclinados. A textura permanece alinhada à câmera inicial.
    const d=dist/(1+(logo?0:sign*.00064*(x-center.x)));
    pos.setXYZ(j,((x-701)*d-(center.x-701)*dist)/1150,
      ((561-y)*d-(561-center.y)*dist)/1150,dist-d+z);
    // Preserva a projeção da arte em todos os triângulos, inclusive ao girar.
    const w=d/dist;
    uv.push(x/1402*w,(1-y/1122)*w,w);
    face.push(geo.attributes.normal.getZ(j)>.5?1:0);
  }
  geo.setAttribute('artwork',new T.Float32BufferAttribute(uv,3));
  geo.setAttribute('face',new T.Float32BufferAttribute(face,1));
  geo.computeVertexNormals();
  const mat=new T.ShaderMaterial({
    vertexShader:vert,fragmentShader:frag,
    uniforms:{art:{value:art},fundo:{value:logo?fundo:art},t,delay:{value:logo?.06:.035*i},
      caption:{value:logo?art:legenda(i)},cardUV:{value:logo?new T.Matrix3():plano(i)},
      tint:{value:sign===-1?new T.Vector3(1,.07,.14):new T.Vector3(.03,.51,1)},
      isLogo:{value:logo?1:0},quadro,borda:{value:mapa},scaleG:{value:escala}}
  });
  const mesh=new T.Mesh(geo,mat);
  if(!logo)mesh.layers.enable(1);
  return mesh;
}

const centers=[[290,211],[1113,211],[223,433],[1177,431],[251,695],[1147,692],[685,502]];
const smooth=(x,a,b)=>T.MathUtils.smootherstep(x,a,b);
export async function montar(scene,art,t,fundo,pausa,quadro){
  const mapa=await mapaPronto;
  const groups=[];
  for(const [i,[x,y]] of centers.entries()){
    await pausa();
    const group=new T.Group();
    const dist=[2680,2680,2490,2490,2320,2320,2240][i];
    group.add(solid(i,{x,y},dist,art,t,fundo,mapa,quadro));
    if(i===6) group.add(solid(7,{x,y},dist,art,t,fundo,mapa,quadro));
    group.userData={x,y,dist};
    scene.add(group);
    groups.push(group);
  }
  // A tag só existe na versão 2 e no desktop. É criada na primeira vez que for pedida.
  let tag;
  function comPlaca(sim,imagem){
    if(sim&&!tag&&imagem){tag=placa(t,imagem);groups[6].add(tag)}
    if(tag)tag.visible=sim;
  }
  function mover(progress){
    groups.forEach((g,i)=>{
      let {x,y,dist}=g.userData;
      const p=smooth(progress,0,1);
      if(i===6){
        const a=progress*.26+p*.74;
        x+=16*a;
        y-=45*a+12*Math.sin(Math.PI*progress);
        dist/=1+.275*a;
        g.rotation.set(.026*Math.sin(2*Math.PI*a),-.105*Math.sin(2*Math.PI*a),0);
        // A tag segue o giro do G, amortecido: inteiro, o canto dela alcançaria os cards.
        // Quando os cards já abriram espaço, ela desce um pouco e se afasta do topo da tela.
        if(tag){
          tag.rotation.y=-.72*g.rotation.y;
          tag.position.y=tag.userData.y-28*smooth(progress,.45,1);
        }
      }else{
        const row=Math.floor(i/2),sign=i%2?1:-1;
        const a=.22*progress+.78*smooth(progress,.10*row,.78+row*.11);
        const wave=Math.sin(Math.PI*a);
        x+=sign*([-16,12,15][row]*a+[15,-6,20][row]*wave);
        y+=[-29,-14,1][row]*a-[20,19,18][row]*wave;
        dist/=1+[.01,-.038,.065][row]*a+[.033,.006,.033][row]*wave;
        g.rotation.set(.06*wave,sign*(.48*a+.15*wave),sign*[-.12,-.055,.045][row]*a);
      }
      g.position.set((x-701)*dist/1150,393+(561-y)*dist/1150,1150-dist);
    });
  }
  return {mover,comPlaca,groups};
}

