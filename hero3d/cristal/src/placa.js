import * as T from 'three';
import {round} from './modelagem.js';

// Tag de data e hora da versão 2: uma peça de vidro filha do grupo do G. Como herda a
// posição, o giro e a aproximação do monograma, fica sempre no mesmo lugar em relação a ele.
// Medidas em pixels da arte (1402 de largura), relativas ao centro do G (685, 502).
const L=646, A=80, ACIMA=407, LADO=5, FUNDO=74;
const POR_PIXEL=2240/1150;
const calendario='M7.82286 2C8.34286 2 8.78571 2.4363 8.78571 2.95141V4.53333H15.2143V2.95141C15.2143 2.4363 15.6571 2 16.18 2C16.7 2 17.1429 2.4363 17.1429 2.95141V4.53333H18.4286C19.8343 4.53333 21 5.68178 21 7.06667V18.4667C21 19.8516 19.8343 21 18.4286 21H5.57143C4.16571 21 3 19.8516 3 18.4667V7.06667C3 5.68178 4.16571 4.53333 5.57143 4.53333H6.85714V2.95141C6.85714 2.4363 7.3 2 7.82286 2ZM5.57143 6.43333C5.20857 6.43333 4.92857 6.70919 4.92857 7.06667V8.96667H19.0714V7.06667C19.0714 6.70919 18.7914 6.43333 18.4286 6.43333H5.57143ZM4.92857 10.8667V18.4667C4.92857 18.8241 5.20857 19.1 5.57143 19.1H18.4286C18.7914 19.1 19.0714 18.8241 19.0714 18.4667V10.8667H4.92857Z';
const relogio='M20.125 12C20.125 16.4917 16.4917 20.125 12 20.125C7.50833 20.125 3.875 16.4917 3.875 12C3.875 7.50833 7.50833 3.875 12 3.875C16.4917 3.875 20.125 7.50833 20.125 12ZM2 12C2 17.5083 6.49167 22 12 22C17.5083 22 22 17.5083 22 12C22 6.49167 17.5083 2 12 2C6.49167 2 2 6.49167 2 12ZM11.0639 6.68889V12C11.0639 12.3139 11.2194 12.625 11.4917 12.7806L15.2417 15.2806C15.6722 15.5556 16.2583 15.4389 16.5306 15.0083C16.8056 14.5778 16.6889 13.9917 16.2583 13.7194L12.9389 11.4917V6.68889C12.9389 6.18056 12.5083 5.75 12 5.75C11.4917 5.75 11.0639 6.18056 11.0639 6.68889Z';

function texto(){
  const k=3,w=L*k,h=A*k;
  const canvas=typeof document==='undefined'?new OffscreenCanvas(w,h):document.createElement('canvas');
  canvas.width=w;canvas.height=h;
  const ctx=canvas.getContext('2d');
  // Partes da linha: [tipo, conteúdo, corpo, cor, espaço até a próxima].
  const partes=[
    ['icone',calendario,33,'#ff4a5c',12],
    ['texto','Segunda, 4 de janeiro',30,'#fff',22],
    ['risco','',2,'rgba(255,255,255,.34)',22],
    ['icone',relogio,33,'#ff4a5c',12],
    ['texto','10h',30,'#fff',10],
    ['texto','(Brasília)',24,'#c3cbe0',0]
  ];
  const fonte=corpo=>'800 '+corpo+'px CristalCard';
  const largura=([tipo,valor,corpo])=>{
    if(tipo!=='texto')return corpo;
    ctx.font=fonte(corpo);return ctx.measureText(valor).width;
  };
  const total=partes.reduce((s,p)=>s+largura(p)+p[4],0);
  // Se a fonte vier mais larga que o previsto, a linha inteira encolhe junto.
  const ajuste=Math.min(1,(L-44)/total);
  ctx.scale(k,k);ctx.translate(L/2,A/2);ctx.scale(ajuste,ajuste);ctx.translate(-total/2,0);
  let x=0;
  for(const parte of partes){
    const [tipo,valor,corpo,cor,espaco]=parte,w=largura(parte);
    ctx.fillStyle=cor;
    if(tipo==='texto'){ctx.font=fonte(corpo);ctx.fillText(valor,x,10.5)}
    else if(tipo==='risco')ctx.fillRect(x,-17,corpo,34);
    else{ctx.save();ctx.translate(x,-corpo/2);ctx.scale(corpo/24,corpo/24);ctx.fill(new Path2D(valor));ctx.restore()}
    x+=w+espaco;
  }
  const map=new T.CanvasTexture(canvas);
  map.anisotropy=8;
  return map;
}

export function placa(t,fundo){
  const w=L*POR_PIXEL,h=A*POR_PIXEL;
  const geo=new T.ExtrudeGeometry(round(w,h,h/2),{depth:FUNDO,bevelEnabled:false,curveSegments:40});
  geo.translate(-w/2,-h/2,-FUNDO);
  const mat=new T.ShaderMaterial({
    uniforms:{t,fundo:{value:fundo},legenda:{value:texto()},meia:{value:new T.Vector2(L/2,A/2)}},
    vertexShader:`
      varying vec2 q;
      varying float frente, prof;
      varying vec3 n;
      varying vec4 clipPos;
      void main(){
        q=position.xy/${POR_PIXEL.toFixed(6)};
        frente=step(.5,normal.z);
        prof=-position.z/${FUNDO.toFixed(1)};
        n=normal;
        clipPos=projectionMatrix*modelViewMatrix*vec4(position,1.);
        gl_Position=clipPos;
      }`,
    fragmentShader:`
      uniform sampler2D fundo, legenda;
      uniform vec2 meia;
      uniform float t;
      varying vec2 q;
      varying float frente, prof;
      varying vec3 n;
      varying vec4 clipPos;
      float faixa(float x,float r){return exp(-x*x/(r*r));}
      void main(){
        // Vermelho à esquerda e azul à direita, como as duas metades da cena.
        vec3 hue=mix(vec3(1.,.035,.10),vec3(.03,.46,1.),smoothstep(-.62,.62,q.x/meia.x));
        vec3 luz=mix(hue,vec3(1.),.6);
        // Reflexos que correm pela borda com a rolagem.
        float corre=(t-.5)*meia.x*.9;
        float quente=faixa(q.x+meia.x*.56-corre,95.)+faixa(q.x-meia.x*.52-corre,95.);
        vec3 c;
        if(frente>.5){
          vec2 k=vec2(max(abs(q.x)-meia.x+meia.y,0.),q.y);
          float d=meia.y-length(k);
          vec2 normal=k/max(length(k),.001)*vec2(sign(q.x),1.);
          float bisel=1.-smoothstep(7.,10.,d);
          vec2 tela=clipPos.xy/clipPos.w*.5+.5;
          vec3 atras=textureLod(fundo,tela-normal*.03*bisel,2.2).rgb;
          float alto=q.y/meia.y*.5+.5;
          c=vec3(.014,.017,.042)+hue*(.035+.05*alto)+atras*.22;
          c+=bisel*hue*(.16+.22*max(0.,normal.y)+.30*quente);
          c+=faixa(d-2.6,1.5)*(hue*.62+luz*(.22+.62*quente)*(.55+.45*normal.y));
          c+=faixa(d-9.,1.1)*luz*(.10+.30*quente);
          c+=hue*.10*exp(-d*.09);
          vec4 rotulo=texture2D(legenda,q/(2.*meia)+.5);
          c=mix(c,rotulo.rgb,rotulo.a);
        }else{
          // Espessura do vidro: acesa junto da face e apagando para trás.
          float claro=.30+.34*max(0.,-n.y)+.20*abs(n.x);
          c=hue*claro*(1.-.62*prof)+luz*faixa(prof,.07)*(.34+.5*quente);
          c+=hue*.38*faixa(prof-1.,.10);
        }
        gl_FragColor=vec4(min(c,vec3(1.)),1.);
      }`
  });
  const mesh=new T.Mesh(geo,mat);
  mesh.name='placa';
  mesh.position.set(LADO*POR_PIXEL,ACIMA*POR_PIXEL,16);
  return mesh;
}
