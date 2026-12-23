const fs=require('node:fs'),path=require('node:path'),zlib=require('node:zlib');
process.chdir(__dirname);
require('./contorno.cjs');
const deps=path.resolve(process.env.CRYSTAL_MODULES ||
  (fs.existsSync('node_modules/esbuild')?'node_modules':'../node_modules'));
async function build(){
  const {calcular}=await import('./src/campo.mjs');
  const bytes=calcular(require('./src/marca.json'));
  const campo=zlib.deflateSync(bytes,{level:9});
  await require(deps+'/esbuild').build({
    entryPoints:['src/cena.js'],bundle:true,nodePaths:[deps],outfile:'assets/movimento.js',
    minify:true,legalComments:'eof',plugins:[{name:'campo',setup(api){
      api.onResolve({filter:/campo\.bin$/},()=>({path:'campo',namespace:'cristal'}));
      api.onLoad({filter:/.*/,namespace:'cristal'},()=>({contents:campo,loader:'binary'}));
    }}]
  });
  // Em file:// o WebGL não pode usar imagens locais diretamente.
  // No site, dois arquivos binários independentes aproveitam o cache HTTP.
  const fontes={};
  for(const nome of ['cristal','piso','tag']){
    fontes[nome]='data:image/webp;base64,'+fs.readFileSync('assets/'+nome+'.webp').toString('base64');
  }
  fs.writeFileSync('assets/recursos-local.js','window.texturasCristal='+JSON.stringify(fontes)+';');
  console.log('Mapa de distâncias',bytes.length,'->',campo.length,'JS',fs.statSync('assets/movimento.js').size);
}
build().catch(e=>{console.error(e);process.exitCode=1});
