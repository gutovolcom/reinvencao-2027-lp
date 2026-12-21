// Conversão da silhueta do monograma em contornos 3D. O PNG permanece intacto.
const fs=require('fs'), zlib=require('zlib');
const png=fs.readFileSync('assets/monograma-gran.png');
const W=png.readUInt32BE(16),H=png.readUInt32BE(20);
if(png[24]!==8||png[25]!==6||png[28]!==0) throw Error('Esperado RGBA 8 bits não entrelaçado');
const chunks=[];
for(let i=8;i<png.length;){
  const n=png.readUInt32BE(i);
  if(png.toString('ascii',i+4,i+8)==='IDAT')chunks.push(png.subarray(i+8,i+8+n));
  i+=12+n;
}
const raw=zlib.inflateSync(Buffer.concat(chunks)),a=new Uint8Array(W*H);
for(let y=0;y<H;y++){
  const k=y*(4*W+1);
  for(let x=0;x<W;x++){
    const i=y*W+x,l=x?a[i-1]:0,u=y?a[i-W]:0,c=x&&y?a[i-W-1]:0;
    const pa=Math.abs(u-c),pb=Math.abs(l-c),pc=Math.abs(l+u-2*c);
    const predict=[0,l,u,(l+u)>>1,pa<=pb&&pa<=pc?l:pb<=pc?u:c];
    a[i]=raw[k+4*x+4]+predict[raw[k]];
  }
}
const edges=new Map(),stride=W+1;
for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){
  const i=y*W+x,t=y*stride+x;
  if(a[i]<128)continue;
  if(a[i-W]<128)edges.set(t,t+1);
  if(a[i+1]<128)edges.set(t+1,t+1+stride);
  if(a[i+W]<128)edges.set(t+1+stride,t+stride);
  if(a[i-1]<128)edges.set(t+stride,t);
}
function simplify(p,limit){
  const [x,y]=p[0], [u,v]=p.at(-1);
  const dx=u-x,dy=v-y,sq=dx*dx+dy*dy||1;
  let best=limit,split=-1;
  for(let j=1;j<p.length-1;j++){
    const a=p[j][0]-x,b=p[j][1]-y;
    const t=Math.min(1,Math.max(0,(a*dx+b*dy)/sq));
    const d=Math.hypot(a-dx*t,b-dy*t);
    if(d>best){best=d;split=j}
  }
  return split<0?[p[0],p.at(-1)]:simplify(p.slice(0,split+1),limit).slice(0,-1).concat(simplify(p.slice(split),limit));
}
const paths=[];
while(edges.size){
  const start=edges.keys().next().value,pts=[];
  let key=start;
  do{
    pts.push([key%stride,Math.floor(key/stride)]);
    const next=edges.get(key);
    if(next===undefined)throw Error('Contorno aberto');
    edges.delete(key);key=next;
  }while(key!==start);
  if(pts.length>100){
    // Mantém os vértices retos. Suaviza o degrau de um pixel nas curvas.
    const n=pts.length, at=j=>pts[(j+n)%n];
    const smooth=pts.map(([x,y],j)=>{
      const [a,b]=at(j-10),[u,v]=at(j+10);
      if(Math.hypot(u-a,v-b)<.92*(Math.hypot(x-a,y-b)+Math.hypot(x-u,y-v)))return [x,y];
      let sx=0,sy=0;
      for(let k=-9;k<=9;k++){sx+=at(j+k)[0];sy+=at(j+k)[1]}
      return [+(sx/19).toFixed(2),+(sy/19).toFixed(2)];
    });
    const path=simplify([...smooth,smooth[0]],.41).slice(0,-1);
    paths.push(path);
    console.log('Vértices',path.length,path.filter(([x,y])=>x>=921||y===557).slice(-20));
  }
}
if(paths.length!==2)throw Error('Esperadas duas peças');
const foot=paths[1].filter(([x,y])=>x>920&&y>1020);
if(!foot.some(([x,y])=>Math.abs(x-928)<2&&Math.abs(y-1064)<3)||!foot.some(([x,y])=>Math.abs(x-928)<2&&Math.abs(y-1132)<2))throw Error('Verifique a perninha do G');
// Confere a cobertura dos contornos com a máscara original, pixel a pixel.
for(const path of paths){
  const top=Math.min(...path.map(p=>p[1])),bottom=Math.max(...path.map(p=>p[1]));
  let inter=0,union=0;
  for(let y=Math.floor(top)-2;y<bottom+2;y++){
    const cuts=[],h=y+.5;
    path.forEach(([x0,y0],i)=>{
      const [x1,y1]=path[(i+1)%path.length];
      if((y0>h)!==(y1>h))cuts.push(x0+(x1-x0)*(h-y0)/(y1-y0));
    });
    cuts.sort((a,b)=>a-b);
    let j=0;
    for(let x=0;x<W;x++){
      while(cuts[j]<x+.5)j++;
      const inside=j%2===1,mask=a[y*W+x]>=128;
      if(inside&&mask)inter++;
      if(inside||mask)union++;
    }
  }
  console.log('Interseção / união da silhueta',inter/union);
  if(inter/union<.995)throw Error('Contorno divergente');
}
fs.writeFileSync('src/marca.json',JSON.stringify({W,H,paths}));
