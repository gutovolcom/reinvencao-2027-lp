import * as T from 'three';

// Tag de data e hora da versão 2: uma peça de vidro filha do grupo do G. O vidro
// vem do Blender (pasta tag) e a legenda é desenhada aqui. Como herda a
// posição, o giro e a aproximação do monograma, fica sempre no mesmo lugar em relação a ele.
// Medidas em pixels da arte (1402 de largura), relativas ao centro do G (685, 502).
const L=636, A=96, QUADRO=[700,160], ESCALA=.94, ACIMA=393, LADO=8;
const POR_PIXEL=2240/1150;
const calendario='M7.82286 2C8.34286 2 8.78571 2.4363 8.78571 2.95141V4.53333H15.2143V2.95141C15.2143 2.4363 15.6571 2 16.18 2C16.7 2 17.1429 2.4363 17.1429 2.95141V4.53333H18.4286C19.8343 4.53333 21 5.68178 21 7.06667V18.4667C21 19.8516 19.8343 21 18.4286 21H5.57143C4.16571 21 3 19.8516 3 18.4667V7.06667C3 5.68178 4.16571 4.53333 5.57143 4.53333H6.85714V2.95141C6.85714 2.4363 7.3 2 7.82286 2ZM5.57143 6.43333C5.20857 6.43333 4.92857 6.70919 4.92857 7.06667V8.96667H19.0714V7.06667C19.0714 6.70919 18.7914 6.43333 18.4286 6.43333H5.57143ZM4.92857 10.8667V18.4667C4.92857 18.8241 5.20857 19.1 5.57143 19.1H18.4286C18.7914 19.1 19.0714 18.8241 19.0714 18.4667V10.8667H4.92857Z';
const relogio='M20.125 12C20.125 16.4917 16.4917 20.125 12 20.125C7.50833 20.125 3.875 16.4917 3.875 12C3.875 7.50833 7.50833 3.875 12 3.875C16.4917 3.875 20.125 7.50833 20.125 12ZM2 12C2 17.5083 6.49167 22 12 22C17.5083 22 22 17.5083 22 12C22 6.49167 17.5083 2 12 2C6.49167 2 2 6.49167 2 12ZM11.0639 6.68889V12C11.0639 12.3139 11.2194 12.625 11.4917 12.7806L15.2417 15.2806C15.6722 15.5556 16.2583 15.4389 16.5306 15.0083C16.8056 14.5778 16.6889 13.9917 16.2583 13.7194L12.9389 11.4917V6.68889C12.9389 6.18056 12.5083 5.75 12 5.75C11.4917 5.75 11.0639 6.18056 11.0639 6.68889Z';

function texto(){
  const k=3,w=L*k,h=A*k;
  const canvas=typeof document==='undefined'?new OffscreenCanvas(w,h):document.createElement('canvas');
  canvas.width=w;canvas.height=h;
  const ctx=canvas.getContext('2d');
  // Partes da linha: [tipo, conteúdo, corpo, cor, espaço até a próxima, peso].
  // O peso guia a leitura: a data em bold e a hora em bold e maior; o resto é apoio.
  const partes=[
    ['icone',calendario,27,'#ffffffeb',11],
    ['texto','Segunda,',26.5,'#fff',8,400],
    ['texto','4 de janeiro',29.5,'#fff',20,700],
    ['risco','',1.5,'#ffffff59',20],
    ['icone',relogio,27,'#ffffffeb',11],
    ['texto','10h',39,'#fff',9,700],
    ['texto','(Brasília)',21.5,'#fffffff0',0,400]
  ];
  const fonte=(corpo,peso)=>peso+' '+corpo+'px TagTexto';
  const largura=([tipo,valor,corpo,,,peso])=>{
    if(tipo!=='texto')return corpo;
    ctx.font=fonte(corpo,peso);return ctx.measureText(valor).width;
  };
  const total=partes.reduce((s,p)=>s+largura(p)+p[4],0);
  // Se a fonte vier mais larga que o previsto, a linha inteira encolhe junto.
  const ajuste=Math.min(1,(L-68)/total);
  ctx.scale(k,k);ctx.translate(L/2,A/2);ctx.scale(ajuste,ajuste);ctx.translate(-total/2,0);
  let x=0;
  for(const parte of partes){
    const [tipo,valor,corpo,cor,espaco,peso]=parte,w=largura(parte);
    ctx.fillStyle=cor;
    if(tipo==='texto'){ctx.font=fonte(corpo,peso);ctx.fillText(valor,x,12);
      // Traço leve um pouco mais cheio, para não sumir quando a tag está pequena.
      if(peso===400){ctx.strokeStyle=cor;ctx.lineWidth=.7;ctx.strokeText(valor,x,12)}}
    else if(tipo==='risco')ctx.fillRect(x,-19,corpo,38);
    else{ctx.save();ctx.translate(x,1-corpo/2);ctx.scale(corpo/24,corpo/24);ctx.fill(new Path2D(valor));ctx.restore()}
    x+=w+espaco;
  }
  const map=new T.CanvasTexture(canvas);
  // Alfa já multiplicado: ao reduzir, a borda das letras não se mistura com preto.
  map.anisotropy=8;map.premultiplyAlpha=true;
  return map;
}

export function placa(t,imagem){
  const vidro=new T.Texture(imagem);
  vidro.anisotropy=8;vidro.needsUpdate=true;
  const mat=new T.ShaderMaterial({
    // Preto não aparece: a luz da tag soma com o fundo, sem recorte em volta.
    transparent:true,depthWrite:false,blending:T.CustomBlending,
    blendSrc:T.OneFactor,blendDst:T.OneMinusSrcColorFactor,
    uniforms:{t,vidro:{value:vidro},legenda:{value:texto()}},
    vertexShader:`
      varying vec2 st;
      void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`
      uniform sampler2D vidro, legenda;
      uniform float t;
      varying vec2 st;
      void main(){
        vec3 c=texture2D(vidro,st).rgb;
        float lum=max(c.r,max(c.g,c.b));
        // O mesmo reflexo diagonal que atravessa os cards com a rolagem.
        float linha=st.x+.03*(st.y-.5)-(t*1.24-.16);
        c+=exp(-linha*linha*160.)*(.02+lum*.42)*mix(c/max(lum,.001),vec3(1.),.5);
        vec2 p=(st-.5)*vec2(${(QUADRO[0]/L).toFixed(6)},${(QUADRO[1]/A).toFixed(6)})+.5;
        vec4 rotulo=texture2D(legenda,p);
        c=c*(1.-rotulo.a)+rotulo.rgb;
        gl_FragColor=vec4(min(c,vec3(1.)),1.);
      }`
  });
  const k=ESCALA*POR_PIXEL;
  const mesh=new T.Mesh(new T.PlaneGeometry(QUADRO[0]*k,QUADRO[1]*k),mat);
  mesh.name='placa';
  mesh.position.set(LADO*POR_PIXEL,ACIMA*POR_PIXEL,16);
  mesh.userData.y=mesh.position.y;
  return mesh;
}
