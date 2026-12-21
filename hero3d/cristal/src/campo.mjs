// Distância até a silhueta, sem nenhuma aresta interna dos triângulos da extrusão.
export function calcular({W,H,paths}){
  const grid=new Float32Array(W*H).fill(4096);
  for(const path of paths)path.forEach(([x,y],i)=>{
    const [a,b]=path[(i+1)%path.length];
    const dx=a-x,dy=b-y,len=dx*dx+dy*dy||1;
    const x0=Math.max(0,Math.floor(Math.min(x,a)-64)),x1=Math.min(W,Math.ceil(Math.max(x,a)+64));
    const y0=Math.max(0,Math.floor(Math.min(y,b)-64)),y1=Math.min(H,Math.ceil(Math.max(y,b)+64));
    for(let j=y0;j<y1;j++)for(let k=x0;k<x1;k++){
      const u=k+.5-x,v=j+.5-y;
      const s=Math.max(0,Math.min(1,(u*dx+v*dy)/len));
      const d=(u-s*dx)**2+(v-s*dy)**2;
      const pos=j*W+k;
      if(d<grid[pos])grid[pos]=d;
    }
  });
  const bytes=Uint8Array.from(grid,d=>Math.round(Math.sqrt(d)*255/64));
  return bytes;
}
