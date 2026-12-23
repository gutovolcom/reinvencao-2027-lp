import * as T from 'three';
import {carregarFonte} from './legendas.js';
import { person } from './modelagem.js';
import { pose } from './passos.js';
import { propsMaterial } from './luz.js';
import { montar } from './volumes.js';

// Divida a preparação sem mudar os materiais ou o número de amostras.
function fatias(){
  let inicio=performance.now();
  return async ()=>{
    if(performance.now()-inicio<9)return;
    if(self.scheduler?.yield)await self.scheduler.yield();
    else await new Promise(r=>setTimeout(r,0));
    inicio=performance.now();
  };
}

// O vidro e as letras da tag só são baixados quando ela aparece: versão 2 no desktop.
async function vidroDaTag(){
  const pasta=typeof document==='undefined'?'':'assets/',fontes=self.fonts||document.fonts;
  await Promise.all([400,700].map(async peso=>{
    fontes.add(await new FontFace('TagTexto','url('+pasta+'tag-'+peso+'.woff2)',{weight:String(peso)}).load());
  }));
  if(typeof document==='undefined'){
    const res=await fetch('tag.webp'+self.location.search);
    if(!res.ok)throw Error('Textura indisponível');
    return createImageBitmap(await res.blob(),{imageOrientation:'flipY',colorSpaceConversion:'none'});
  }
  const img=new Image();
  img.src=self.texturasCristal?.tag||'assets/tag.webp';
  await img.decode();
  return img;
}

// Com a tag, o quadro ganha 130 px de altura acima da arte. Nada da cena muda de lugar.
const ALTURA=1122, ACIMA=130;

async function criar(canvas,imagens,initialWidth,initialTag=false){
  const pausa=fatias();
  const gl=canvas.getContext('webgl2',{alpha:false,antialias:false});
  if(!gl)throw Error('WebGL 2 indisponível');
  const renderer=new T.WebGLRenderer({canvas,context:gl});
  const scene=new T.Scene();
  const camera=new T.PerspectiveCamera(T.MathUtils.radToDeg(2*Math.atan(561/1150)),1402/1122,10,4200);
  camera.position.set(0,393,1150);
  const imgs=imagens||await Promise.all(['cristal','piso'].map(async nome=>{
    const img=new Image();
    img.src=self.texturasCristal?.[nome]||'assets/'+nome+'.webp';
    await img.decode();
    return img;
  }));
  const [art,ground]=imgs.map(img=>{
    const map=new T.Texture(img);map.needsUpdate=true;return map;
  });
  await carregarFonte();
  await pausa();
  const t={value:0},quadro={value:1};
  let altura=ALTURA;
  // Vista do piso e dos painéis antes da passagem do vidro.
  const fundo=new T.WebGLRenderTarget(1,1,{generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter});
  const volumes=await montar(scene,art,t,fundo.texture,pausa,quadro);
  const back=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
    depthWrite:false, depthTest:false,
    uniforms:{ground:{value:ground},t,quadro},
    vertexShader:`uniform float quadro; varying vec2 st; void main(){st=vec2(uv.x,uv.y*quadro);gl_Position=vec4(position.xy,0.,1.);}`,
    fragmentShader:`
      varying vec2 st;
      uniform float t;
      uniform sampler2D ground;
      float haze(vec2 p){return exp(-dot(p,p));}
      void main(){
        vec2 p=st-vec2(.5,.28);
        vec3 col=texture2D(ground,st).rgb;
        vec3 tone=mix(vec3(1.,.04,.1),vec3(.025,.38,1.),smoothstep(-.1,.1,p.x));
        col+=tone*.105*haze((p-vec2(0.,.22))*vec2(2.7,3.8));
        col+=vec3(1.,.67,.85)*(.18+.31*t)*haze(p*vec2(7.,23.));
        col+=tone*t*.12*haze(p*vec2(4.,9.));
        gl_FragColor=vec4(col,1.);
      }`
  }));
  back.renderOrder=-5;back.frustumCulled=false;
  back.layers.enable(1);
  scene.add(back);
  await pausa();
  const man=person(scene);
  await pausa();
  man.scale.set(1,-1,1);
  const reflection=man.clone();
  reflection.scale.y=1;
  const reflected=propsMaterial.clone();
  reflected.uniforms.mirror.value=1;
  reflected.transparent=true;
  reflection.traverse(obj=>{if(obj.isMesh)obj.material=reflected});
  scene.add(reflection);
  const shadow=new T.Mesh(new T.PlaneGeometry(190,115), new T.ShaderMaterial({
    transparent:true,depthWrite:false,
    vertexShader:`varying vec2 st; void main(){st=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec2 st;void main(){vec2 p=st-.5;gl_FragColor=vec4(.02,0.,.04,.8*exp(-dot(p,p)*18.));}`
  }));
  shadow.rotation.x=-Math.PI/2;
  scene.add(shadow);
  // Difusão de luz em três escalas, a partir do quadro real e das posições atuais.
  const frame=new T.WebGLRenderTarget(1,1,{generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter});
  const post=new T.Scene();
  const quad=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
    uniforms:{image:{value:frame.texture}},
    vertexShader:`varying vec2 st;void main(){st=uv;gl_Position=vec4(position.xy,0.,1.);}`,
    fragmentShader:`
      uniform sampler2D image;
      varying vec2 st;
      void main(){
        vec3 pix=texture2D(image,st).rgb;
        vec3 glow=.12*textureLod(image,st,3.1).rgb+.23*textureLod(image,st,4.6).rgb+.26*textureLod(image,st,6.).rgb;
        pix+=max(vec3(0.),glow-.055)*(1.-pix)*.79;
        gl_FragColor=vec4(pix,1.);
      }`
  }));
  quad.frustumCulled=false;
  post.add(quad);
  function comTag(sim){
    altura=ALTURA+(sim?ACIMA:0);
    quadro.value=altura/ALTURA;
    if(sim)camera.setViewOffset(1402,ALTURA,0,-ACIMA,1402,altura);
    else camera.clearViewOffset();
    volumes.comPlaca(sim,vidro);
    // Janela que passou do celular para o desktop: a tag entra assim que o vidro chegar.
    if(sim&&!vidro)vidroDaTag().then(img=>{vidro=img;volumes.comPlaca(tag,vidro);draw(t.value)}).catch(()=>{});
  }
  let tag=!!initialTag,vidro=tag?await vidroDaTag():null;
  comTag(tag);
  function size(width,sim=tag){
    if(sim!==tag)comTag(tag=sim);
    const w=width||Math.min(1600,Math.max(640,Math.round(canvas.clientWidth*Math.max(1.45,devicePixelRatio))));
    const h=Math.round(w*altura/1402);
    if(w===canvas.width&&h===canvas.height)return false;
    renderer.setSize(w,h,false);
    frame.setSize(w,h);
    fundo.setSize(Math.ceil(w*.65),Math.ceil(h*.65));
    return true;
  }
  function draw(progress){
    t.value=progress;
    volumes.mover(progress);
    const p=.063+.937*progress;
    pose(man,p);
    const distance=(453-man.position.z)/.746;
    const x=(man.position.x-1962)/.746;
    man.position.set(x,287,-distance);
    pose(reflection,p);
    reflection.position.set(x,-287,-distance);
    shadow.position.set(x,0,-distance);
    camera.layers.set(1);
    renderer.setRenderTarget(fundo);
    renderer.render(scene,camera);
    camera.layers.set(0);
    renderer.setRenderTarget(frame);
    renderer.render(scene,camera);
    renderer.setRenderTarget(null);
    renderer.render(post,camera);
  }
  size(initialWidth);
  await pausa();
  await Promise.all([renderer.compileAsync(scene,camera),renderer.compileAsync(post,camera)]);
  return {draw,size,scene,camera,groups:volumes.groups};
}
self.criarCristal=criar;

// O mesmo bundle atende o worker e a renderização direta quando necessário.
if(typeof document==='undefined'){
  let scene,canvas;
  async function init(data){
    canvas=data.canvas;
    if(!canvas.getContext('webgl2',{alpha:false,antialias:false})){
      postMessage('video');
      return;
    }
    canvas.addEventListener('webglcontextlost',()=>postMessage('video'));
    const fonte=new FontFace('CristalCard', 'url(destaque.woff2)', {weight:'800',display:'swap'});
    self.fonteCristal=fonte.load().then(f=>self.fonts.add(f));
    const texturas=['cristal','piso'].map(async nome=>{
      const res=await fetch(nome+'.webp',{priority:'low'});
      if(!res.ok)throw Error('Textura indisponível');
      return createImageBitmap(await res.blob(),{imageOrientation:'flipY',colorSpaceConversion:'none'});
    });
    const [art,ground]=await Promise.all([...texturas,self.fonteCristal]);
    scene=await criar(canvas,[art,ground],data.width,data.tag);
    scene.draw(0);
    postMessage('pronto');
  }
  self.onmessage=({data})=>{
    if(data.canvas)init(data).catch(()=>postMessage('direto'));
    else if(scene){
      scene.size(data.width,data.tag);
      scene.draw(data.pose);
      postMessage('exibido');
    }
  };
}
