// Versão 2: palco com todos os professores. O destacado abre, ganha cor, legenda e a luz
// que gira na borda. Setas do teclado, botões, toque e mouse trocam o destaque.
//
// Nenhuma largura é animada. Cada faixa é uma janela feita de dois recortes de tamanho
// fixo: o li marca o lado esquerdo, o button marca o direito, e o miolo desliza ao
// contrário para a foto ficar centrada. Abrir e fechar vira só transform, que a placa de
// vídeo move sem refazer layout nem repintar.
const mural=$('[data-mural]');
if(mural){
  const total=PROFS.length,dois=n=>String(n).padStart(2,'0');
  mural.innerHTML=PROFS.map(([name,subject],i)=>{
    const id=norm(name).replaceAll(' ','-');
    const [crown,x,y,chin]=portraits[id]||[0,120,65,120];
    const scale=120/(chin-crown),dx=(120-x*scale)/240*100,dy=(79-y*scale)/300*100;
    const foto=`<span class="retrato"><span class="framing" style="transform:translate(${dx}%,${dy}%) scale(${scale})"><img decoding="async" src="img/prof/600/${id}.webp" width="480" height="600" loading="lazy" alt=""></span></span>`;
    return `<li style="--t:${(i/(total-1)).toFixed(3)}"><button type="button" aria-pressed="false" tabindex="-1">
      <span class="meio"><span class="base" aria-hidden="true">${foto}</span>
        <span class="cor" aria-hidden="true"><span class="facho"></span>${foto}</span>
        <span class="vertical" aria-hidden="true">${name}</span>
        <span class="texto"><span class="indice" aria-hidden="true">${dois(i+1)}</span>
          <span class="legenda"><strong>${name}</strong> <small>${subject}</small></span></span></span>
      <i class="fio fio--e" aria-hidden="true"></i><i class="fio fio--d" aria-hidden="true"></i></button></li>`;
  }).join('');
  const palco=mural.closest('.palco'),aura=$('.aura'),moldura=$('.moldura'),destaque=$('.destaque');
  const largo=matchMedia('(min-width:1024px)'),calmo=matchMedia('(prefers-reduced-motion:reduce)');
  const faixas=[...mural.children].map(li=>{
    const botao=li.firstElementChild;
    return {li,botao,meio:botao.querySelector('.meio'),fio:botao.querySelector('.fio--e'),x:mola(),w:mola()};
  });
  const auraX=mola();
  const atual=$('[data-mural-atual]');$('[data-mural-total]').textContent=dois(total);

  // Mola sem quique. Guarda de onde saiu, com que velocidade e quando, então dá para saber
  // posição e velocidade a qualquer instante: ao inverter no meio, a nova curva continua
  // exatamente de onde a anterior estava, sem pulo nem tranco.
  const RITMO=14,DURACAO=640,PASSOS=32;
  function mola(){return {de:0,v:0,para:0,t0:-1e9}}
  const em=(m,t)=>{
    const s=Math.max(0,t-m.t0)/1000;
    if(s*1000>=DURACAO)return [m.para,0];
    const a=m.de-m.para,b=m.v+RITMO*a,e=Math.exp(-RITMO*s);
    return [m.para+(a+b*s)*e,(b-RITMO*(a+b*s))*e];
  };
  const mirar=(m,para,t)=>{
    const [de,v]=em(m,t);
    m.de=de;m.v=v;m.para=para;m.t0=t;
    return Math.abs(de-para)>.05||Math.abs(v)>1;
  };
  const amostrar=(m,t)=>Array.from({length:PASSOS+1},(_,k)=>k===PASSOS?m.para:em(m,t+DURACAO*k/PASSOS)[0]);
  // curva: posições ao longo do tempo (null = vai direto para o fim).
  const mover=(el,fim,curva,conta,t)=>{
    el.anima?.cancel();el.anima=null;
    el.style.transform=`translateX(${conta(fim)}px)`;
    if(!curva)return;
    el.anima=el.animate({transform:curva.map(v=>`translateX(${conta(v).toFixed(2)}px)`)},DURACAO);
    // Todas partem do mesmo instante usado na conta: as bordas vizinhas andam juntas.
    el.anima.startTime=t;
  };

  let ativo=-1,acende=0;
  const arrumar=anima=>{
    if(!largo.matches){
      for(const f of faixas)for(const el of [f.li,f.botao,f.meio,f.fio]){el.anima?.cancel();el.style.transform=''}
      aura.anima?.cancel();aura.style.transform=moldura.style.transform='';
      return;
    }
    const vao=6,W=2*Math.round(Math.min(320,Math.max(270,innerWidth*.24))/2),T=mural.clientWidth;
    palco.style.setProperty('--larg',W+'px');
    // O destacado tem largura fixa, os vizinhos valem 1,7 e o resto divide a sobra por igual,
    // em pixels inteiros da tela. Na ponta, o único vizinho fica com a parte dos dois: assim as
    // demais faixas nunca mudam de largura e só as quatro envolvidas na troca se movem.
    const px=v=>Math.floor(v*devicePixelRatio)/devicePixelRatio;
    const sobra=T-vao*(total-1)-W,parte=px(sobra/(total-3+3.4)),abas=sobra-parte*(total-3);
    const ponta=ativo===0||ativo===total-1,aba=px(abas/2);
    const largura=j=>j===ativo?W:Math.abs(j-ativo)!==1?parte:ponta?abas-parte:j<ativo?aba:abas-aba;
    const t=document.timeline.currentTime??0;
    anima=anima&&!calmo.matches;
    let x=0;
    faixas.forEach((f,j)=>{
      const larg=largura(j),esq=x;x+=larg+vao;
      const mudou=esq!==f.x.para,abriu=larg!==f.w.para;
      if(anima&&!mudou&&!abriu)return;
      const andaX=mirar(f.x,esq,t),andaW=mirar(f.w,larg,t);
      mover(f.li,esq,anima&&andaX?amostrar(f.x,t):null,v=>v,t);
      if(anima&&!abriu&&!andaW)return;
      const curva=anima&&andaW?amostrar(f.w,t):null;
      mover(f.botao,larg,curva,v=>v-W,t);
      mover(f.meio,larg,curva,v=>(W-v)/2,t);
      mover(f.fio,larg,curva,v=>W-v,t);
    });
    const anda=mirar(auraX,faixas[ativo].x.para,t);
    mover(aura,auraX.para,anima&&anda?amostrar(auraX,t):null,v=>v,t);
  };
  // A luz que gira apaga onde está e só acende no novo lugar quando a faixa terminou de abrir.
  const ligarLuz=()=>{
    moldura.style.setProperty('--t',ativo/(total-1));
    moldura.style.transform=largo.matches?`translateX(${faixas[ativo].x.para}px)`:'';
    moldura.classList.add('acesa');
  };
  // Celular: o professor novo entra por cima enquanto o anterior se apaga.
  const trocarCena=direcao=>{
    const {li,botao}=faixas[ativo],cena=document.createElement('div');
    cena.className='cena';cena.style.setProperty('--t',li.style.getPropertyValue('--t'));
    cena.append(botao.querySelector('.cor').cloneNode(true),botao.querySelector('.texto').cloneNode(true));
    for(const velha of destaque.children){
      velha.classList.add('sai');velha.style.setProperty('--lado',-direcao);
      setTimeout(()=>velha.remove(),400);
    }
    destaque.append(cena);
    if(direcao){
      cena.style.setProperty('--lado',direcao);cena.classList.add('entra');
      cena.offsetWidth;cena.classList.remove('entra');
    }
    mural.scrollTo({left:li.offsetLeft-(mural.clientWidth-li.offsetWidth)/2,behavior:direcao&&!calmo.matches?'smooth':'auto'});
  };
  const destacar=(i,focar)=>{
    i=(i+total)%total;
    if(i!==ativo){
      const antes=ativo;ativo=i;
      faixas.forEach(({li,botao},j)=>{
        const sim=j===i;
        li.classList.toggle('ativo',sim);li.classList.toggle('perto',Math.abs(j-i)===1);
        if(sim||j===antes||antes<0){botao.setAttribute('aria-pressed',sim);botao.tabIndex=sim?0:-1}
      });
      atual.textContent=dois(i+1);
      aura.style.setProperty('--t',i/(total-1));
      moldura.classList.remove('acesa');clearTimeout(acende);
      acende=setTimeout(ligarLuz,largo.matches?DURACAO-60:320);
      if(antes>=0){
        arrumar(true);
        if(!largo.matches)trocarCena(i>antes?1:-1);
      }
    }
    if(focar)faixas[i].botao.focus({preventScroll:true});
  };
  destacar(0);
  // Mede só depois do layout pronto (e de novo ao redimensionar), sem forçar um a mais.
  let modo;
  new ResizeObserver(()=>{
    arrumar(false);
    if(modo!==largo.matches){
      modo=largo.matches;destaque.replaceChildren();
      if(!modo)trocarCena(0);
    }
    if(moldura.classList.contains('acesa'))ligarLuz();
  }).observe(mural);
  const indice=el=>faixas.findIndex(f=>f.li===el?.closest('li'));
  mural.addEventListener('click',e=>{const i=indice(e.target);if(i>=0)destacar(i)});
  mural.addEventListener('keydown',e=>{
    const passo={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];
    if(passo)destacar(ativo+passo,true);
    else if(e.key==='Home')destacar(0,true);
    else if(e.key==='End')destacar(total-1,true);
    else return;
    e.preventDefault();
  });
  all('[data-mural-passo]').forEach(b=>b.addEventListener('click',()=>destacar(ativo+ +b.dataset.muralPasso)));
  // No mouse, espera um instante antes de abrir, para quem só está de passagem. Vale o
  // movimento real do cursor: uma faixa que desliza sob o mouse parado, ou a página que
  // rola, não troca o destaque sozinha.
  if(matchMedia('(hover:hover)').matches){
    let espera=0,alvo=-1;
    mural.addEventListener('pointermove',e=>{
      if(e.pointerType==='touch')return;
      const i=indice(e.target);
      if(i===alvo)return;
      alvo=i;clearTimeout(espera);
      if(i>=0)espera=setTimeout(()=>destacar(i),60);
    },{passive:true});
    mural.addEventListener('pointerleave',()=>{alvo=-1;clearTimeout(espera)});
  }
}
