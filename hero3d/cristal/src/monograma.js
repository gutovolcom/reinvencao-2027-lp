import * as T from 'three';
import {calcular} from './campo.mjs';
import dados from './campo.bin';
export {cristal} from './vidro.js';

// A mesma grade binária de distâncias do render original, calculada no build.
export async function distancias(marca){
  const {W,H}=marca;
  let bytes;
  if(typeof DecompressionStream==='function'){
    const stream=new Blob([dados]).stream().pipeThrough(new DecompressionStream('deflate'));
    bytes=new Uint8Array(await new Response(stream).arrayBuffer());
  }else bytes=calcular(marca);
  const tex=new T.DataTexture(bytes,W,H,T.RedFormat);
  tex.magFilter=tex.minFilter=T.LinearFilter;
  tex.needsUpdate=true;
  return tex;
}
