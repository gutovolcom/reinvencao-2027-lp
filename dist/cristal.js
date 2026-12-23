// Reinvenção 2027 • a capa e a cena compartilham o primeiro enquadramento.
(()=>{
  const wrap=document.querySelector('.h3d');
  if(!wrap)return;
  const q=s=>wrap.querySelector(s),stage=q('.h3d__stage'),track=q('.h3d__track');
  const art=q('.h3d__art'),box=q('.cristal'),copy=q('.h3d__copy'),cue=q('.h3d__cue');
  const header=document.querySelector('.topbar');
  const reduce=matchMedia('(prefers-reduced-motion:reduce)'),mobile=matchMedia('(max-width:1023px)');
  // Na versão 2 a data é uma peça da própria cena, presa ao G. No celular ela é texto.
  const tag=()=>wrap.hasAttribute('data-tag')&&!mobile.matches;
  // A versão no endereço evita misturar uma página nova com um script antigo do cache.
  const versao=(document.currentScript?.src.match(/\?v=\w+/)||[''])[0];
  let canvas=document.createElement('canvas');
  canvas.setAttribute('aria-hidden','true');
  let scene,video,started=false,ready=false,visible=true,origin=0,length=1;
  let p=0,pose=0,goal=0,raf=0,last=0,offset=0,ratio=1,drawn=-1;
  const clamp=x=>Math.max(0,Math.min(1,x));
  const active=()=>visible&&!document.hidden&&!reduce.matches;
  function camera(){
    const fade=clamp((p-.075)/.23),u=fade*fade*(3-2*fade);
    const v=clamp((p-.08)/.6),pan=v*v*(3-2*v);
    copy.style.setProperty('--saida',mobile.matches?0:u);
    copy.toggleAttribute('data-away',!mobile.matches&&u>.92);
    cue.style.opacity=String(Math.max(0,1-9*p));
    if(!mobile.matches){
      box.style.setProperty('--cx',offset*(1-pan)+'px');
      // Com a tag, a cena termina um pouco mais baixa, para ela respirar abaixo da barra.
      box.style.setProperty('--cy',-28*(1-pan)+(tag()?stageHeight*.03*pan:0)+'px');
      box.style.setProperty('--zoom',1+pan*(ratio-1));
    }
  }
  function paint(){
    if(!ready||pose===drawn)return;
    if(scene)scene.draw(pose);
    else if(video&&video.readyState>=1)video.currentTime=pose*4.6;
    drawn=pose;
    art.dataset.frame=Math.round(pose*115);
  }
  function wake(){
    if(!raf&&active())raf=requestAnimationFrame(advance);
  }
  function advance(now){
    raf=0;
    if(!active())return;
    const dt=last?Math.min(90,now-last):16;
    const previous=p;
    p+=(goal-p)*(1-Math.exp(-dt/77));
    if(Math.abs(goal-p)<.0006)p=goal;
    if(p!==previous)camera();
    if(ready){
      // Se a primeira rolagem já começou, alcance a câmera sem saltar para o fim.
      const limit=Math.min(.085,dt/300);
      pose=Math.abs(p-pose)<=limit?p:pose+Math.sign(p-pose)*limit;
      paint();
    }
    if(p!==goal || (ready&&pose!==p)){last=now;wake()}
    else last=0;
  }
  function script(src){
    return new Promise((ok,fail)=>{
      const s=document.createElement('script');
      s.onload=ok;s.onerror=fail;s.src=src;document.head.append(s);
    });
  }
  async function textures(){
    if(location.protocol==='file:')await script('assets/recursos-local.js');
    return Promise.all(['cristal','piso'].map(async nome=>{
      const img=new Image();
      img.decoding='async';
      img.src=window.texturasCristal?.[nome]||'assets/'+nome+'.webp';
      await img.decode();
      return img;
    }));
  }
  function reveal(mode){
    ready=true;drawn=-1;
    if(active()){
      paint();
      art.classList.add('is-ready');
    }
    art.dataset.mode=mode;
    wake();
  }
  let worker;
  function resetCanvas(){
    worker?.terminate();worker=null;scene=null;ready=false;
    art.classList.remove('is-ready');
    canvas.remove();
    canvas=document.createElement('canvas');
    canvas.setAttribute('aria-hidden','true');
  }
  function startWorker(){
    const thread=worker=new Worker('assets/movimento.js'+versao);
    box.append(canvas);
    const target=canvas.transferControlToOffscreen();
    const width=()=>Math.min(1600,Math.max(640,Math.round(canvas.clientWidth*Math.max(1.45,devicePixelRatio))));
    let w=width(),comTag=tag(),busy=false,latest;
    // No máximo um comando em trânsito. Uma inversão substitui a pose pendente.
    function send(next){
      if(busy){latest=next;return}
      busy=true;
      thread.postMessage({pose:next,width:w,tag:comTag});
    }
    function retry(){
      if(worker!==thread)return;
      resetCanvas();direct();
    }
    thread.onerror=retry;
    thread.onmessage=({data})=>{
      if(worker!==thread)return;
      if(data==='direto')return retry();
      if(data==='video')return fallback();
      if(data==='pronto'){
        w=width();comTag=tag();
        scene={draw:send,size(){const old=w,antes=comTag;w=width();comTag=tag();return old!==w||antes!==comTag}};
        art.dataset.engine='worker';
        reveal('webgl');
      }else if(data==='exibido'){
        busy=false;
        if(latest!==undefined){const next=latest;latest=undefined;send(next)}
      }
    };
    thread.postMessage({canvas:target,width:w,tag:comTag},[target]);
  }

  function fallback(){
    if(video)return;
    worker?.terminate();worker=null;
    ready=false;scene=null;canvas.hidden=true;art.classList.remove('is-ready');
    video=document.createElement('video');video.muted=true;video.playsInline=true;
    video.setAttribute('aria-hidden','true');video.preload='auto';
    video.onloadeddata=()=>reveal('video');
    video.onerror=()=>{ready=false;art.classList.remove('is-ready');art.dataset.mode='capa'};
    video.src='assets/cristal'+(tag()?'-tag':'')+(video.canPlayType('video/mp4; codecs="avc1.640020"')?'.mp4':'.webm');
    box.append(video);
  }
  const intent=new AbortController();
  async function prepare(){
    if(started||!active())return;
    started=true;intent.abort();
    if(location.protocol!=='file:' && window.Worker && canvas.transferControlToOffscreen){
      try{startWorker();return}catch{resetCanvas()}
    }
    direct();
  }
  async function direct(){
    try{
      if(!canvas.getContext('webgl2',{alpha:false,antialias:false}))return fallback();
      canvas.addEventListener('webglcontextlost',fallback,{once:true});
      box.append(canvas);
      const font=new FontFace('CristalCard','url(assets/destaque.woff2)',{weight:'800',display:'swap'});
      window.fonteCristal=font.load().then(f=>document.fonts.add(f));
      const [imgs]=await Promise.all([textures(),script('assets/movimento.js'+versao),window.fonteCristal]);
      if(video)return;
      const made=await window.criarCristal(canvas,imgs,undefined,tag());
      if(video)return;
      scene={draw:made.draw,size:()=>made.size(undefined,tag())};scene.size();reveal('webgl');
    }catch{fallback()}
  }
  function scroll(){
    if(!stageHeight)return;
    const next=reduce.matches?0:clamp((scrollY-origin)/length);
    if(next!==goal){goal=next;wake()}
    if(scrollY>0&&scrollY<origin+length+stageHeight)prepare();
  }
  let stageHeight=0;
  function measure(){
    wrap.classList.toggle('h3d--static',reduce.matches);
    document.documentElement.classList.toggle('anim',!reduce.matches);
    const width=stage.clientWidth,bw=box.clientWidth;
    stageHeight=stage.clientHeight;
    origin=scrollY+track.getBoundingClientRect().top-parseFloat(getComputedStyle(stage).top);
    length=Math.max(1,track.offsetHeight-stage.offsetHeight);
    offset=Math.min(width*.222,width*.49-bw*.5);
    ratio=Math.min(width*.97/bw,stageHeight*.995/box.clientHeight);
    scroll();
    if(reduce.matches)pose=p=goal=0;
    camera();
  }
  function resume(){
    if(!active()){
      cancelAnimationFrame(raf);raf=last=0;
      if(reduce.matches)art.classList.remove('is-ready');
      return;
    }
    scroll();
    if(ready){
      if(drawn===-1)paint();
      art.classList.add('is-ready');
    }
    wake();
  }
  const size=new ResizeObserver(()=>{
    measure();
    if(scene&&scene.size()){drawn=-1;paint()}
  });
  [stage,track,header,copy,box].filter(Boolean).forEach(el=>size.observe(el));
  new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting;
    if(!visible){p=goal;pose=ready?p:0;camera()}
    resume();
  },{rootMargin:'160px 0px'}).observe(wrap);
  addEventListener('scroll',scroll,{passive:true});
  addEventListener('resize',measure);
  document.addEventListener('visibilitychange',resume);
  reduce.addEventListener('change',()=>{measure();resume()});
  // Anticipe o primeiro gesto na hero. Links diretos continuam livres para navegar.
  const opts={passive:true,signal:intent.signal};
  wrap.addEventListener('pointermove',e=>{
    if(e.pointerType==='mouse'&&(e.movementX||e.movementY))prepare();
  },opts);
  wrap.addEventListener('pointerdown',e=>{if(!e.target.closest('a,button'))prepare()},opts);
  addEventListener('wheel',e=>{if(e.deltaY>0)prepare()},opts);
  addEventListener('keydown',e=>{if(['ArrowDown','PageDown',' '].includes(e.key))prepare()},opts);
  // Reserve a primeira pintura para a capa. Prepare a cena sem bloquear o formulário.
  function idle(){
    if(navigator.connection?.saveData)return;
    if(window.requestIdleCallback)requestIdleCallback(prepare,{timeout:900});
    else requestAnimationFrame(()=>setTimeout(prepare,0));
  }
  if(document.readyState==='complete')idle();
  else addEventListener('load',idle,{once:true});
  art.dataset.mode='capa';art.dataset.frame='0';
  // O ResizeObserver já entrega a primeira medida após o layout.
})();
