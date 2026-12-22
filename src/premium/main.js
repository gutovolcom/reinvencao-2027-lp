
// Defina a URL HTTPS da API que recebe POST JSON. Em branco, nenhuma informação é enviada.
const LEAD_ENDPOINT = '';
const $ = s => document.querySelector(s);
const all = s => [...document.querySelectorAll(s)];
// O iframe só entra no documento após uma ação explícita.
const cinema=$('#teaser-player'),screenBox=$('.cinema-screen'),film=$('.film');
film.addEventListener('click',()=>{
  if(cinema.open)return;
  cinema.showModal();
  screenBox.replaceChildren($('#teaser-embed').content.cloneNode(true));
});
$('.cinema-close').addEventListener('click',()=>cinema.close());
cinema.addEventListener('click',e=>{if(e.target===cinema)cinema.close()});
cinema.addEventListener('close',()=>{
  if(cinema.open)return;
  screenBox.replaceChildren();
  film.focus({preventScroll:true});
});
const toggle=$('.toggle');
function setMenu(open) {
  toggle.setAttribute('aria-expanded',String(open));
  $('.topbar').classList.toggle('open',open);
}
toggle.onclick=()=>setMenu(toggle.getAttribute('aria-expanded')!=='true');
document.addEventListener('click',e=>{if (!toggle.contains(e.target))setMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape' && $('.topbar.open')){setMenu(false);toggle.focus()}});
document.addEventListener('focusin',e=>{if(!$('.topbar').contains(e.target))setMenu(false)});
const clock=()=>{
  if(tickCountdowns()){
    $('.clocklabel').textContent='4 de janeiro de 2027 · YouTube do Gran';
    $('.counter').hidden=true;
    return true;
  }
};
if(!clock()){const id=setInterval(()=>{if(clock())clearInterval(id)},1000)}

const form=$('#cadastro'),send=form.querySelector('button'),feedback=form.querySelector('[role=status]');
send.disabled=false;
form.elements.whatsapp.oninput=e=>{e.target.value=maskPhone(e.target.value)};
all('form input').forEach(input=>{
  input.nextElementSibling.id=input.name+'-error';
  input.addEventListener('input',()=>{
    input.removeAttribute('aria-invalid');input.removeAttribute('aria-describedby');
    feedback.textContent='';
  });
});
form.addEventListener('submit',async e=>{
  e.preventDefault();
  if(send.disabled)return;
  const values=Object.fromEntries([...new FormData(form)].map(([k,v])=>[k,v.trim()]));
  const bad=validateLead(values);
  feedback.textContent='';
  for(const input of all('form input')){
    input.setAttribute('aria-invalid',String(!!bad[input.name]));
    if (bad[input.name])input.setAttribute('aria-describedby',input.nextElementSibling.id);
    else input.removeAttribute('aria-describedby');
  }
  if(Object.keys(bad).length){$('input[aria-invalid=true]').focus();return}
  if(!LEAD_ENDPOINT){
    feedback.textContent='Prévia do formulário. Os dados são válidos, mas a inscrição ainda não está ativa. Nada foi enviado.';
    feedback.focus();return;
  }
  send.disabled=true;feedback.textContent='Enviando…';
  try {
    if(new URL(LEAD_ENDPOINT).protocol!=='https:')throw Error();
    const res=await fetch(LEAD_ENDPOINT,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...values,whatsapp:values.whatsapp.replace(/\D/g,'')}),signal:AbortSignal.timeout(15000)});
    if(!res.ok)throw Error();
    form.reset();
    $('.formtop h3').textContent='Inscrição confirmada';
    form.replaceChildren(feedback);
    feedback.textContent='O link da live e os lembretes chegarão pelo WhatsApp.';
  }catch{
    feedback.textContent='Não foi possível confirmar sua inscrição. Tente novamente em instantes.';
    send.disabled=false;
  }
  feedback.focus();
});

function initMosaic(){
const mosaic=$('.mosaic');
mosaic.append($('#pessoas').content);
const people=all('.tile');
const tileIndex=new Map(people.map((el,i)=>[el,i]));
const personName=$('.witness strong'),personExam=$('.witness p'),portrait=$('.portrait');
let selected=-1,locked=-1,previewFrame=0,previewIndex=0;
function pick(i,focus=false){
  if(previewFrame){cancelAnimationFrame(previewFrame);previewFrame=0}
  if(selected===i&&!focus)return;
  const prev=people[selected];
  if(prev){prev.tabIndex=-1;prev.removeAttribute('aria-current')}
  selected=(i+people.length)%people.length;
  const photo=people[selected];
  photo.tabIndex=0;photo.setAttribute('aria-current','true');
  const [name,exam]=photo.getAttribute('aria-label').split(' · ');
  personName.textContent=name;
  personExam.textContent=exam;
  portrait.style.cssText=photo.style.cssText;
  if(focus)photo.focus({preventScroll:true});
}
pick(0);
mosaic.addEventListener('pointerover',e=>{
  if(e.pointerType!=='mouse'||locked!==-1||!tileIndex.has(e.target))return;
  previewIndex=tileIndex.get(e.target);
  if(!previewFrame)previewFrame=requestAnimationFrame(()=>{previewFrame=0;pick(previewIndex)});
});
mosaic.addEventListener('click',e=>{
  const i=tileIndex.get(e.target);
  if(i===undefined)return;
  locked=locked===i?-1:i;pick(i);
});
mosaic.addEventListener('keydown',e=>{
  const jump={ArrowUp:-18,ArrowDown:18,ArrowLeft:-1,ArrowRight:1}[e.key];
  if(jump&&tileIndex.has(e.target)){locked=-1;e.preventDefault();pick(tileIndex.get(e.target)+jump,true)}
});
all('[data-person]').forEach(el=>el.onclick=()=>{locked=-1;pick(selected+Number(el.dataset.person))});

}

// Prepare cada bloco pouco antes da entrada, uma única vez.
// O fundo do formulário espera a aproximação do convite.
const conviteObserver=new IntersectionObserver(entries=>{
  for(const {target,isIntersecting} of entries)if(isIntersecting){
    target.classList.add('near');
    conviteObserver.disconnect();
  }
},{rootMargin:'200px 0px'});
if($('#convite'))conviteObserver.observe($('#convite'));
const near=new IntersectionObserver(entries=>{
  for(const {target,isIntersecting} of entries){
    if(!isIntersecting)continue;
    near.unobserve(target);
    target.classList.add('near');
    for(const image of target.querySelectorAll('img[data-src]')){
      image.src=image.dataset.src;
      image.removeAttribute('data-src');
    }
    if(target.id==='aprovados')initMosaic();
  }
},{rootMargin:'600px 0px'});
all('.vault,#teaser,#aprovados,#panorama,#professores,#gran,#convocacao').forEach(el=>near.observe(el));

// Uma pista por vez. A revelação acontece só na live.
// As trajetórias seguem os reflexos do próprio vidro. Cada pista tem um portal.
const vault=$('.vault'), doors=all('.door'), motion=matchMedia('(prefers-reduced-motion:no-preference)');
// Amostre cada curva apenas uma vez. A luz se move em coordenadas do SVG.
let tracers;
function prepareTracers(){return new Map(all('.runner').map(line=>{
  const path=line.tagName==='use'?$(line.getAttribute('href')):line;
  const length=path.getTotalLength();
  const star=document.createElementNS('http://www.w3.org/2000/svg','g');
  star.classList.add('tracer');
  star.innerHTML='<circle r="5"/><circle r="13" opacity=".27"/><ellipse rx="36" ry="1.4"/><ellipse ry="24" rx="1"/>';
  line.after(star);
  const frames=Array.from({length:72},(_,i)=>{
    const t=i/71;
    const point=path.getPointAtLength(t*length);
    const strength=Math.min(1,8*t,8*(1-t));
    return {transform:'translate('+point.x+'px,'+point.y+'px) scale('+strength+')',opacity:strength};
  });
  return [line,{star,frames}];
}));}
let beamEffects=[],activeClue=0;
function lightUp(index, animate=true){
  activeClue=index;
  beamEffects.forEach(effect=>effect.cancel());
  beamEffects=[];
  const bonus=index===5;
  const tone=index<2?'#ff192e':index>2&&!bonus?'#009cff':'#e5f7ff';
  vault.style.setProperty('--spark',tone);
  doors.forEach((g,n)=>g.classList.toggle('on',bonus||index===n));
  if(!motion.matches||!animate)return;
  function pulse(node,frames,duration,delay=0){
    beamEffects.push(node.animate(frames,{duration,delay,easing:'ease-in-out'}));
  }
  function race(line,delay,duration){
    tracers ??= prepareTracers();
    const {star,frames}=tracers.get(line);
    pulse(star,frames,duration,delay);
    pulse(line,[
      {strokeDashoffset:'12',opacity:0},
      {opacity:1,offset:.13},
      {opacity:1,offset:.85},
      {strokeDashoffset:'-88',opacity:0}
    ],duration,delay);
  }
  doors.forEach((door,n)=>{
    if(!bonus&&n!==index)return;
    const wait=bonus?n*115:0;
    race(door.querySelector('.runner'),wait,840);
    pulse(door.querySelector('.rim'),[{opacity:.12},{opacity:1},{opacity:.7}],790,wait);
  });
  const delay=bonus?510:260;
  race($('.arch'),delay,920);
  race($('.bevel'),delay+230,1250);
  pulse($('.spark'),[{opacity:0,transform:'scale(.4)'},{opacity:1,transform:'scale(1.1)'},{opacity:0,transform:'scale(1.4)'}],950,delay+280);
  pulse($('.reflection'),[{opacity:0},{opacity:.8},{opacity:0}],1250,delay+320);
  pulse($('.clue p'),[{opacity:.18,transform:'translateY(7px)'},{opacity:1,transform:'none'}],320);
  pulse($('.clue'),[{borderColor:'#ffffff26'},{borderColor:bonus?'#ff4c5b':tone},{borderColor:'#ffffff26'}],850);
}
motion.addEventListener('change',()=>lightUp(activeClue,false));
new IntersectionObserver(([entry])=>{
  vault.classList.toggle('in-view',entry.isIntersecting);
  if(entry.isIntersecting)lightUp(activeClue);
},{threshold:.28}).observe(vault);


const hints=copy.pistas;
const clue=$('.clue'), clues=$('.vault-tabs');
hints.forEach((text,i)=>{
  const b=document.createElement('button');
  b.id='clue-'+i;
  b.setAttribute('role','tab');
  b.setAttribute('aria-label',i===5?copy.bonusNome:copy.pistaNome+' '+pad(i+1));
  b.setAttribute('aria-controls','pista');
  b.innerHTML=$(i===5?'#bonus':'#key').innerHTML+'<b>'+(i===5?copy.bonusNome:pad(i+1))+'</b>';
  function show(){
    for(const t of clues.children){
      t.tabIndex=t===b?0:-1;t.setAttribute('aria-selected',String(t===b));
    }
    clue.setAttribute('aria-labelledby',b.id);
    $('.clue strong').textContent=i===5?copy.bonusNome:copy.pistaNome+' '+pad(i+1);
    $('.clue p').textContent=text;$('.clue small').hidden=i!==0;
    $('.secret').classList.toggle('surprise',i===5);
    lightUp(i,vault.classList.contains('in-view'));
  }
  b.onclick=show;
  b.onkeydown=e=>{
    const n={ArrowLeft:i-1,ArrowRight:i+1,Home:0,End:hints.length-1}[e.key];
    if(n==null)return;
    e.preventDefault();
    let t=clues.children[(n+hints.length)%hints.length];
    t.focus();t.click();
  };
  clues.append(b);
});
clues.firstElementChild.click();

// Pictogramas de navegação. As marcas reais são carregadas do catálogo local.
const symbols={
  'Policial':'M12 2 4 5v6q0 7 8 11 8-4 8-11V5z M9 12l2 2 4-5',
  'Administrativa':'M3 7h18v13H3zM8 7V4q0-1 1-1h6q1 0 1 1v3 M3 11q9 5 18 0M12 12v3',
  'Saúde':'M9 3h6v6h6v6h-6v6H9v-6H3V9h6z',
  'Educação':'M1 9l11-5 11 5-11 5zM6 12v5q6 5 12 0v-5M22 10v7',
  'Residências':'M5 3v6a5 5 0 0 0 10 0V3M5 3h2M15 3h-2M10 14v2a5 5 0 0 0 10 0v-3m0 0a2 2 0 1 1 .1 0',
  'TI':'M3 4h18v14H3z M1 21h22M9 8l-3 3 3 3M15 8l3 3-3 3',
  'Forças Armadas':'M3 5l9 5 9-5v5l-9 5-9-5z M3 14l9 5 9-5M12 2v4M10 4h4',
  'Bancárias':'M2 9l10-6 10 6H2z M5 12v6m5-6v6m4-6v6m5-6v6M2 21h20',
  'Fiscal':'M5 3h14v18l-3-2-4 2-4-2-3 2z M8 7h8M8 11h8M8 15h4',
  'Legislativa':'M2 20h20M3 17h18M5 17V9h14v8M7 9a5 5 0 0 1 10 0M12 4V1M9 12v3M15 12v3',
  'Delegado':'M10 3l2 3 4-1 1 4 4 2-2 4 1 4-5 1-3 2-3-2-5-1 1-4-2-4 4-2 1-4z M9 13a3 3 0 1 0 6 0 3 3 0 1 0-6 0',
  'Contabilidade':'M5 2h14v20H5z M8 5h8v4H8z M8 13h.5m3.5 0h.5m3.5 0h.5 M8 17h.5m3.5 0h.5m3.5 0h.5',
  'Jurídica':'M12 3v17m-5 1h10M3 7l9-2 9 2M5 7l-4 8h8zM19 7l-4 8h8zM1 15q4 5 8 0M15 15q4 5 8 0',
  'Controle e gestão':'M3 3v18h18M7 16v-4m5 4V8m5 8v-6M6 8l6-5 5 3 4-3',
  'Tribunais':'M13 3l8 8-4 4-8-8z M13 11 4 20l-2-2 9-9M11 21h11M16 2l6 6M8 10l6 6',
  'Diplomacia':'M2 12a10 10 0 1 0 20 0 10 10 0 1 0-20 0M2 12h20M12 2q-9 10 0 20 9-10 0-20',
  'Funções essenciais à Justiça':'M3 5l9-2 9 2v13l-9 3-9-3z M12 3v18M6 9l3-1M6 13l3-1M15 8l3 1M15 12l3 1'
};
const marks=__ORGAOS__;
// Índices na folha fotográfica de 3 colunas por 6 linhas, independentes da ordem das vagas.
const careerCovers=['Policial','Administrativa','Saúde','Educação','Residências','TI','Forças Armadas','Bancárias','Fiscal','Legislativa','Delegado','Contabilidade','Jurídica','Controle e gestão','Tribunais','Diplomacia','Funções essenciais à Justiça'];
const list=$('[data-careers]'),detail=$('[data-detail]'),panel=$('.exploreleft');
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const ico=name=>'<svg class="careerIcon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+symbols[name]+'"/></svg>';
const mobileBtn=document.createElement('button');
mobileBtn.className='picker';
mobileBtn.setAttribute('aria-expanded','false');
mobileBtn.setAttribute('aria-controls','options');
panel.id='options';
panel.before(mobileBtn);
const searchBox=$('.search input');
function dropdown(open){
  panel.classList.toggle('choosing',open);
  mobileBtn.setAttribute('aria-expanded',String(open));
}
mobileBtn.onclick=()=>{
  const open=!panel.classList.contains('choosing');
  dropdown(open);
  if(open)mobileBtn.scrollIntoView({block:'start',behavior:'instant'});
};
panel.onkeydown=e=>{if(e.key==='Escape'&&panel.classList.contains('choosing')){dropdown(false);mobileBtn.focus()}};
function choose(i,focus=false){
  const c=CAREERS[i],active=$('#tab-'+i);
  for(const b of all('.career')){
    b.tabIndex=b===active?0:-1;
    b.setAttribute('aria-selected',String(b===active));
  }
  if(focus)active.focus();
  mobileBtn.innerHTML=ico(c.name)+'<span>'+c.name+'</span><b>Trocar</b>';
  detail.setAttribute('aria-labelledby',active.id);
  const cover=careerCovers.indexOf(c.name);
  const crop='--crop-x:'+(cover%3)*50+'%;--crop-y:'+Math.floor(cover/3)*20+'%';
  const count=c.concursos.length;
  const layout=count===1?'single':count===4||count===10?'paired':'';
  const orgs=c.concursos.map(name=>{
    const mark=marks[name];
    const img=mark?'<img loading="lazy" decoding="async" width="68" height="42" class="org '+(mark.wordmark?'wordmark':'')+(mark.reverse?' reverse':'')+'" alt="'+(mark.label===name?'':mark.label)+'" title="'+mark.label+'" src="img/kv/'+mark.src+'.webp">':'';
    return (mark?'<li>':'<li class="text-only">')+img+'<span>'+name+'</span></li>';
  }).join('');
  detail.innerHTML='<div class="datahead" style="'+crop+'"><h3>'+ico(c.name)+c.name+'</h3><div class="stats"><div>'+copy.previstas+'<strong>'+fmt(c.vagas)+'</strong></div><div>'+c.salarioLabel+'<strong>'+c.salario+'</strong></div></div></div><div class="orgs"><h4>'+copy.principais+'</h4><ul class="'+layout+'">'+orgs+'</ul></div>';
  if(!reduceMotion())detail.querySelector('.orgs ul').animate([{opacity:.3,transform:'translateY(4px)'},{opacity:1,transform:'none'}],235);
}
function search(){
  const term=norm(searchBox.value.trim());
  const ids=CAREERS.map((c,i)=>norm([c.name,...c.concursos].join(' ')).includes(term)?i:-1).filter(i=>i!==-1);
  list.innerHTML=ids.map(i=>'<button class="career" role="tab" id="tab-'+i+'" aria-controls="resultados" data-id="'+i+'">'+ico(CAREERS[i].name)+'<span>'+CAREERS[i].name+'</span></button>').join('');
  $('.empty').hidden=ids.length>0;
  if(!ids.length){
    detail.removeAttribute('aria-labelledby');detail.innerHTML='<div class="nomatch">Nenhum resultado para esta busca.</div>';return;
  }
  choose(ids[0]);
  all('.career').forEach((b,j)=>{
    b.onclick=()=>{
      choose(ids[j]);
      if(panel.classList.contains('choosing')){
        if(searchBox.value){searchBox.value='';search();choose(ids[j])}
        dropdown(false);
        mobileBtn.focus({preventScroll:true});
        if(mobileBtn.getBoundingClientRect().y<80)mobileBtn.scrollIntoView({block:'start',behavior:'instant'});
      }
    };
    b.onkeydown=e=>{
      const cols=getComputedStyle(list).gridTemplateColumns.split(' ').length;
      const next={ArrowDown:j+cols,ArrowRight:j+1,ArrowUp:j-cols,ArrowLeft:j-1,Home:0,End:ids.length-1}[e.key];
      if(next!==undefined){e.preventDefault();choose(ids[(next+ids.length)%ids.length],true)}
    };
  });
}
searchBox.oninput=search;
searchBox.onkeydown=e=>{if(e.key==='Enter')list.querySelector('[aria-selected=true]')?.click()};
search();


// Pontos na caixa de 240 × 300 com object-fit:contain e alinhamento inferior.
// Cada linha guarda o topo do cabelo, centro dos olhos (x, y) e base do queixo.
const portraits = {
  'aline-menezes': [4,109,76,142],
  'anderson-ferreira': [2,120,51,111],
  'aragone-fernandes': [27,114,75,130],
  'beto-fernandes': [0,117,70,127],
  'carlinhos-costa': [3,130,63,127],
  'diego-fontes': [2,135,69,138],
  'eduardo-cambuy': [1,125,56,118],
  'erico-palazzo': [2,128,64,122],
  'felipe-leal': [0,128,68,132],
  'flavia-bahia': [2,122,74,139],
  'leticia-bastos': [1,139,69,130],
  'lorena-ocampos': [2,126,56,102],
  'maria-cristina': [1,146,54,101],
  'natale-souza': [13,86,84,154],
  'renato-borelli': [1,126,52,111],
  'roberta-queiroz': [0,108,65,121],
  'vitor-kessler': [1,118,63,126],
  'william-dornela': [3,119,74,147]
};
const teachers=$('.teachers');
if(teachers){
teachers.innerHTML=PROFS.map(([name,subject])=>{
  const id=norm(name).replaceAll(' ','-');
  const [crown,x,y,chin]=portraits[id]||[0,120,65,120];
  const scale=120/(chin-crown);
  const dx=(120-x*scale)/240*100;
  const dy=(79-y*scale)/300*100;
  return `<li><button class="photo" type="button" aria-label="Destacar ${name}" aria-pressed="false">
    <span class="framing" style="transform:translate(${dx}%,${dy}%) scale(${scale})"><img decoding="async" src="img/prof/${id}.webp" width="360" height="450" loading="lazy" alt=""></span>
    <span class="glint" aria-hidden="true"></span></button><h3>${name}</h3><p>${subject}</p></li>`;
}).join('');

function meter(){
  const {scrollWidth,clientWidth,scrollLeft}=teachers;
  $('.meter i').style.width=(100*(scrollLeft+clientWidth)/scrollWidth)+'%';
  $('[data-step="-1"]').disabled=scrollLeft<2;
  $('[data-step="1"]').disabled=scrollLeft>=scrollWidth-clientWidth-2;
}
all('[data-step]').forEach(btn=>btn.onclick=()=>{
  const step=teachers.children[1].offsetLeft-teachers.children[0].offsetLeft;
  teachers.scrollBy({left:Number(btn.dataset.step)*step*Math.max(1,Math.floor(teachers.clientWidth/step)),behavior:reduceMotion()?'instant':'smooth'});
});
teachers.onscroll=meter;new ResizeObserver(meter).observe(teachers);
}
// Versão 2: palco com todos os professores. O destacado abre, ganha cor, legenda e a luz
// que gira na borda. Setas do teclado, botões, toque e mouse trocam o destaque.
const mural=$('[data-mural]');
if(mural){
  const total=PROFS.length,dois=n=>String(n).padStart(2,'0');
  mural.innerHTML=PROFS.map(([name,subject],i)=>{
    const id=norm(name).replaceAll(' ','-');
    const [crown,x,y,chin]=portraits[id]||[0,120,65,120];
    const scale=120/(chin-crown),dx=(120-x*scale)/240*100,dy=(79-y*scale)/300*100;
    return `<li style="--t:${(i/(total-1)).toFixed(3)}"><button type="button" aria-pressed="false" tabindex="-1">
      <span class="facho" aria-hidden="true"></span>
      <span class="retrato" aria-hidden="true"><span class="framing" style="transform:translate(${dx}%,${dy}%) scale(${scale})"><img decoding="async" src="img/prof/${id}.webp" width="360" height="450" loading="lazy" alt=""></span></span>
      <span class="indice" aria-hidden="true">${dois(i+1)}</span>
      <span class="vertical" aria-hidden="true">${name}</span>
      <span class="legenda"><strong>${name}</strong><small>${subject}</small></span></button></li>`;
  }).join('');
  const itens=[...mural.children],luz=document.createElement('luz-anel'),luzDestaque=document.createElement('luz-anel');
  const destaque=$('.destaque');
  const atual=$('[data-mural-atual]');$('[data-mural-total]').textContent=dois(total);
  let ativo=-1,acende=0;
  const destacar=(i,focar)=>{
    i=(i+total)%total;
    if(i!==ativo){
      itens.forEach((li,j)=>{
        const sim=j===i,btn=li.firstElementChild;
        li.classList.toggle('ativo',sim);li.classList.toggle('perto',Math.abs(j-i)===1);
        btn.setAttribute('aria-pressed',sim);btn.tabIndex=sim?0:-1;
      });
      const btn=itens[i].firstElementChild;
      atual.textContent=dois(i+1);ativo=i;
      // A luz que gira entra quando a faixa termina de abrir: dentro de uma faixa que
      // ainda cresce, ela teria de ser redesenhada a cada quadro.
      luz.remove();clearTimeout(acende);
      const parado=matchMedia('(prefers-reduced-motion:reduce)').matches||!matchMedia('(min-width:1024px)').matches;
      acende=setTimeout(()=>{if(ativo===i)btn.append(luz)},parado?0:560);
      // Celular: o cartão de destaque mostra o mesmo retrato e a fileira traz o rosto
      // escolhido para o centro, sem mexer na página.
      if(destaque&&getComputedStyle(destaque).display!=='none'){
        destaque.style.setProperty('--t',itens[i].style.getPropertyValue('--t'));
        destaque.innerHTML=btn.innerHTML;destaque.querySelector('luz-anel')?.remove();destaque.append(luzDestaque);
        const li=itens[i];
        mural.scrollTo({left:li.offsetLeft-(mural.clientWidth-li.offsetWidth)/2,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});
      }
    }
    if(focar)itens[i].firstElementChild.focus({preventScroll:true});
  };
  destacar(0);
  // Ao cruzar o limite entre computador e celular, refaz o destaque no novo layout.
  matchMedia('(max-width:1023px)').addEventListener('change',()=>{const i=ativo;ativo=-1;destacar(i)});
  const indice=el=>itens.indexOf(el?.closest('li'));
  mural.addEventListener('click',e=>{const i=indice(e.target);if(i>=0)destacar(i)});
  mural.addEventListener('keydown',e=>{
    const passo={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];
    if(passo)destacar(ativo+passo,true);
    else if(e.key==='Home')destacar(0,true);
    else if(e.key==='End')destacar(total-1,true);
    else return;
    e.preventDefault();
  });
  document.querySelectorAll('[data-mural-passo]').forEach(b=>b.addEventListener('click',()=>destacar(ativo+ +b.dataset.muralPasso)));
  // No mouse, espera um instante antes de abrir: a faixa que encolhe sob o cursor
  // não dispara outra troca no meio do movimento.
  if(matchMedia('(hover:hover)').matches){
    let espera=0;
    mural.addEventListener('pointerover',e=>{
      const i=indice(e.target);clearTimeout(espera);
      if(i>=0)espera=setTimeout(()=>destacar(i),90);
    });
    mural.addEventListener('pointerleave',()=>clearTimeout(espera));
  }
}
const sections=all('#menu a').map(a=>$(a.hash));
const menuLinks=all('#menu a');
let menuObserver;
function watchSections(){
  menuObserver?.disconnect();
  const y=Math.round(innerHeight*.4);
  menuObserver=new IntersectionObserver(entries=>{
    for(const {target,isIntersecting} of entries){
      const link=menuLinks[sections.indexOf(target)];
      if(isIntersecting)link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    }
  },{rootMargin:'-'+y+'px 0px -'+(innerHeight-y-1)+'px 0px'});
  sections.forEach(el=>menuObserver.observe(el));
}
addEventListener('resize',watchSections);
const firstLayout=new ResizeObserver(()=>{firstLayout.disconnect();watchSections()});
firstLayout.observe(document.documentElement);
const visible=new IntersectionObserver(entries=>{
  for(const {target,isIntersecting} of entries)target.classList.toggle('running',isIntersecting);
},{rootMargin:'80px 0px'});
all('main>section').forEach(el=>visible.observe(el));

// Luz que corre em volta dos botões e cards: cada um recebe luz-anel (o fio) e,
// quando tem halo, luz-brilho. O estilo está em energia.css. O observador repõe
// as luzes em botões criados ou reescritos depois (carreiras, dicas do cofre).
const LUZ=':is(.btn,.nav-cta,.vault-tabs button,.career,.clue,.formbox,.poster i,.atlas)';
const BRILHO=':is(.btn,.nav-cta,.vault-tabs button,.career,.poster i)';
const acender=el=>{
  if(!el.querySelector(':scope>luz-anel'))el.prepend(document.createElement('luz-anel'));
  if(el.matches(BRILHO)&&!el.querySelector(':scope>luz-brilho'))el.append(document.createElement('luz-brilho'));
};
const acenderEm=no=>{
  if(no.nodeType!==1)return;
  if(no.matches(LUZ))acender(no);
  no.querySelectorAll(LUZ).forEach(acender);
};
acenderEm(document.body);
new MutationObserver(lista=>{
  for(const m of lista){
    if(m.target.nodeType===1&&m.target.matches(LUZ))acender(m.target);
    m.addedNodes.forEach(acenderEm);
  }
}).observe(document.body,{childList:true,subtree:true});
// Inscrição em modal. Os links para #inscricao abrem o formulário num <dialog> em vez
// de rolar a página (a hero 3D fica entre o topo e o formulário). Se o formulário já
// está à vista, o link só leva o foco para ele. O link "Ir para a inscrição" segue normal.
const modal=$('.inscricao-modal'),caixa=$('#inscricao');
if(modal&&caixa&&modal.showModal){
  const destino=modal.querySelector('.modal-form');
  const lugar=document.createElement('div');
  lugar.setAttribute('aria-hidden','true');
  const toque=matchMedia('(pointer:coarse)');
  let gatilho=null;
  const aVista=()=>{
    const r=caixa.getBoundingClientRect(),copia=caixa.closest('.h3d__copy');
    const visivel=Math.min(r.bottom,innerHeight)-Math.max(r.top,0);
    return visivel>r.height*.6&&!(copia&&(copia.hasAttribute('data-away')||+getComputedStyle(copia).opacity<.9));
  };
  const abrir=link=>{
    gatilho=link;
    lugar.style.height=caixa.offsetHeight+'px';
    caixa.replaceWith(lugar);destino.append(caixa);
    document.documentElement.classList.toggle('com-barra',innerWidth>document.documentElement.clientWidth);
    modal.showModal();
    // No celular o teclado não abre sozinho: o foco vai para o título do formulário.
    (toque.matches?$('#inscricao-titulo'):caixa.querySelector('input'))?.focus();
  };
  modal.addEventListener('close',()=>{
    lugar.replaceWith(caixa);
    gatilho?.focus({preventScroll:true});gatilho=null;
  });
  modal.addEventListener('click',e=>{if(e.target===modal)modal.close()});
  modal.querySelector('.modal-fechar').addEventListener('click',()=>modal.close());
  document.addEventListener('click',e=>{
    const link=e.target.closest('a[href="#inscricao"]');
    if(!link||link.classList.contains('skip')||modal.open||e.defaultPrevented)return;
    e.preventDefault();
    if(aVista())caixa.querySelector('input').focus();
    else abrir(link);
  });
}
let rolando=0;
addEventListener('scroll',()=>{
  if(!rolando)document.documentElement.classList.add('rolando');
  clearTimeout(rolando);
  rolando=setTimeout(()=>{rolando=0;document.documentElement.classList.remove('rolando')},180);
},{passive:true});



const motionOK=motion;
const animObserver=new IntersectionObserver(entries=>{
  for(const {target,isIntersecting} of entries){
    if (!isIntersecting)continue;
    animObserver.unobserve(target);
    if(!motionOK.matches)continue;
    const index=target.matches('.teachers li')?[...teachers.children].indexOf(target)%5:0;
    target.animate([{opacity:.38,transform:'translateY(14px)'},{opacity:1,transform:'translateY(0)'}],{duration:480,delay:index*45,easing:'cubic-bezier(.17,.77,.2,1)',fill:'backwards'});
  }
},{threshold:.12});
all('.teachers li,.vault,.mapcopy,.study,.perks,.numbers>div').forEach(el=>animObserver.observe(el));
all('.photo').forEach(frame=>{
  frame.addEventListener('click',()=>{
    const wasLit=frame.classList.contains('lit');
    all('.photo.lit').forEach(el=>{el.classList.remove('lit');el.setAttribute('aria-pressed','false')});
    frame.classList.toggle('lit',!wasLit);
    frame.setAttribute('aria-pressed',String(!wasLit));
  });
  frame.addEventListener('pointermove',e=>{
    if(e.pointerType!=='mouse'||!motionOK.matches)return;
    const box=frame.getBoundingClientRect();
    const x=(e.clientX-box.x)/box.width-.5,y=(e.clientY-box.y)/box.height-.5;
    frame.style.setProperty('--tx',x*12+'px');
    frame.style.setProperty('--ty',y*4+'px');
    frame.style.setProperty('--hot',50+x*80+'%');
  });
  frame.addEventListener('pointerleave',()=>{frame.removeAttribute('style')});
});

