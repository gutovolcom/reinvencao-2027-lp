import * as T from 'three';
const legendas=[
  [132,38,'Plano de','Saúde'],
  [140,35,'Estabilidade','Financeira'],
  [141,40,'Casa','Própria'],
  [149,39,'Educação','dos Filhos'],
  [184,39,'Segurança'],
  [143,38,'Viagens','em Família']
];
// Interseções das retas dos quatro lados, antes do arredondamento.
const cantos=[
  [[118,23],[466,215],[462,386],[112,274]],
  [[936,213],[1285,24],[1290,277],[940,386]],
  [[37,269],[415,398],[404,586],[31,548]],
  [[983,399],[1366,275],[1370,546],[985,576]],
  [[74,565],[434,619],[434,777],[71,823]],
  [[963,612],[1328,559],[1331,822],[965,779]]
];
// Homografia do plano da arte para o retângulo local da legenda.
export function plano(i){
  const [a,b,c,d]=cantos[i].map(([x,y])=>new T.Vector3(x,y,1));
  const base=new T.Matrix3().set(a.x,b.x,d.x,a.y,b.y,d.y,1,1,1);
  const w=c.clone().applyMatrix3(base.clone().invert());
  const h=base.multiply(new T.Matrix3().set(w.x,w.x,-w.x,w.y,0,0,0,w.z,0));
  return h.invert();
}
export async function carregarFonte(){
  if(self.fonteCristal)return self.fonteCristal;
  const fonte=new FontFace('CristalCard','url(assets/destaque.woff2)',{weight:'800',display:'swap'});
  document.fonts.add(await fonte.load());
}
export function legenda(i){
  const [y,size,...lines]=legendas[i];
  const canvas=typeof document==='undefined'?new OffscreenCanvas(1200,720):document.createElement('canvas');
  canvas.width=1200;canvas.height=720;
  const ctx=canvas.getContext('2d');
  ctx.scale(3,3);
  ctx.translate(i%2?367:33,y);
  const sign=i%2?-1:1;
  ctx.font='800 '+size+'px CristalCard';
  ctx.textAlign=i%2?'right':'left';
  ctx.fillStyle='#fff';
  ctx.shadowColor='#02030b';
  ctx.shadowBlur=10;
  for(const [k,line] of lines.entries()){
    const w=ctx.measureText(line).width;
    ctx.save();
    ctx.translate(sign*w/2,k*size*1.03-size*.38);
    ctx.scale(w*.74+28,size*1.4);
    const shade=ctx.createRadialGradient(0,0,.09,0,0,1);
    shade.addColorStop(0,'rgba(3,4,15,.73)');
    shade.addColorStop(.6,'rgba(3,4,15,.49)');
    shade.addColorStop(1,'rgba(3,4,15,0)');
    ctx.fillStyle=shade;ctx.shadowBlur=0;
    ctx.fillRect(-1,-1,2,2);ctx.restore();
  }
  lines.forEach((line,k)=>ctx.fillText(line,0,k*size*1.03));
  const map=new T.CanvasTexture(canvas);
  map.anisotropy=4;
  return map;
}
