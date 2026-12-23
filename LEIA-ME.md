# Reinvenção 2027 · Hero de cristal

Abra dist/premium.html para a prévia. Para publicar, sirva o conteúdo de dist por HTTPS, com a estrutura de pastas intacta e premium.html como entrada. O projeto contém a LP premium e suas fontes. Não substitua outras variantes do site.

A experiência completa usa WebGL 2 e, quando possível, um Web Worker da mesma origem. Permita worker-src 'self' se usar CSP. O navegador usa WebGL direto ao abrir a página pelo sistema de arquivos. Um vídeo local cobre dispositivos sem WebGL e a capa estática respeita a preferência de movimento reduzido.

Habilite gzip ou Brotli para HTML, CSS e JS. Invalide o cache dos arquivos atualizados, inclusive assets/movimento.js e cristal.js, ao publicar. Valide a URL final no PageSpeed Insights. O destino de cadastro permanece pendente de integração.

## Para recompilar a LP premium

1. Instale as dependências com npm install na pasta hero3d/cristal.
2. Na raiz execute node hero3d/cristal/build.cjs e depois python build_premium.py.
3. Mantenha os recursos otimizados já fornecidos em hero3d/cristal/assets. Ao substituir as texturas PNG, gere os respectivos WebP sem perdas antes de recompilar. As capas de 840 e 1280 px foram geradas da capa JPEG em WebP com qualidade 94. A fonte WOFF2 corresponde ao TTF completo.
4. A hero da versão 2 é uma imagem parada, sem animação de rolagem. No desktop ela traz a tag de data. O vidro da tag vem do Blender (hero3d/cristal/tag: tag_blender.py e depois compor.py, que gera assets/tag.webp); o texto e a posição ficam em hero3d/cristal/src/placa.js. Ao mudar qualquer um deles, recompile e rode python capa.py em hero3d/cristal para refazer as capas de 840, 1280 e 1920 px. A animação com a tag continua no código da cena (atributo data-tag), sem uso na página.

## Verificação

No Chrome local, o Lighthouse 13.5.0 mediu 97, 98 e 98 em mobile simulado e 100 nas três execuções em desktop. A nota do site publicado depende também da hospedagem, da rede, dos scripts externos e das integrações.
