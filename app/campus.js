(() => {
/* Mapa ortográfico do campus. A arte é local, os destinos são links HTML. */
'use strict';
const {$,$$,ico,esc,pad,pages}=SA;
const svg = d=>`<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const minus = svg('M5 12h14');
const center = svg('M12 1v4m0 14v4M1 12h4m14 0h4M4 12a8 8 0 1 0 16 0 8 8 0 1 0-16 0M12 10v4m-2-2h4');
const movement = svg('M12 3v18M8 7l4-4 4 4M8 17l4 4 4-4M3 12h18M7 8l-4 4 4 4M17 8l4 4-4 4');
const play = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M6 4.7a1.5 1.5 0 0 1 2.3-1.25l12.1 7.3a1.46 1.46 0 0 1 0 2.5l-12.1 7.3A1.5 1.5 0 0 1 6 19.3Z" fill="currentColor"/></svg>';
// x e y da placa e altura do ponto central do prédio, em unidades da cena.
const places = [
  ['cursos','Cursos','terminal', [0,5.19,1.27], [0,-2.06,1.27]],
  ['biblioteca','Biblioteca','library', [-8.56,1.19,4.23], [-4.48,4.11,6.89]],
  ['mercado','Carreira','route', [8.53,1.19,4.13], [4.48,4.11,6.89]],
  ['arena','Arena','trophy', [-8.4,-5.13,-2.61], [-4.52,-8.04,-5.54]],
  ['comunidade','Comunidade','users', [8.55,-5.13,-2.41], [4.52,-8.04,-5.25]]
];
function player() {
  const l=SA.lessonToResume();
  if (!l) return `<a class="lesson-dock completed" href="#trilhas">${ico('award')} Trilha concluída · Explorar trilhas ${ico('right')}</a>`;
  const c=SA.course(l.course);
  const pct=Math.round(SA.courseProg(c.id)*100);
  const action=pct||SA.S.recent.includes(l.id)?'Continuar aula':'Começar aula';
  return `<section class="lesson-dock" aria-label="${action}">
    <a class="dock-course" href="#curso-${c.id}" aria-label="${esc(c.title)}, ${pct}% concluído. Ver curso">
      <span class="dock-logo">${SA.logo(c.tech,'md')}</span>
      <span class="dock-info"><small>${esc(c.title)} · ${pct}%</small><strong>${pad(l.n)}. ${esc(l.t)}</strong></span>
    </a>
    <a class="dock-play" href="#aula-${l.id}" aria-label="${action}, ${esc(l.t)}, ${l.min} minutos">${play}<span>${action}</span></a>
  </section>`;
}
let chart;
const decorate=SA.decorateChrome;
SA.decorateChrome=()=>{
  decorate();
  const {name}=SA.route();
  if(!$('#main'))return;
  if (name!=='inicio') chart=null;
  const dark=document.documentElement.dataset.theme==='dark';
  document.body.classList.toggle('on-map',name==='inicio');
  $('meta[name=theme-color]').content=name==='inicio'?(dark?'#115aad':'#71d8ed'):dark?'#16191e':'#f7f7f2';
  if(!['biblioteca','cursos'].includes(name)) delete $('#main').dataset.shelf;
  const current=SA.NAV.flatMap(g=>g[1]).find(([r])=>name===r);
  const active=name!=='inicio'&&name!=='estudos';
  $('#nav [data-act=directory]').classList.toggle('visiting',active);
  document.title=(current?.[1]||$('#main h1')?.textContent||'Curso')+' · Sudo Academy';
  if (name==='inicio') chart?.skin();
};
pages.inicio=main=>{
  document.body.classList.add('on-map');
  main.innerHTML=`<section class="campus" aria-label="Campus virtual">
    <h1 class="map-sr">Campus Sudo Academy</h1>
    <p id="map-help" class="map-sr">Use Tab para percorrer os prédios e Enter para abrir. As setas movem o mapa, mais e menos controlam a escala e a tecla zero centraliza.</p>
    <div class="ocean" tabindex="0" role="region" aria-label="Mapa interativo" aria-describedby="map-help">
      <div class="world">
        <img class="landscape" draggable="false" alt="" fetchpriority="high">
        <div class="tide" aria-hidden="true"></div>
        ${places.map(([id,title,icon])=>`<a class="place" href="#${id}" data-island="${id}" draggable="false">
          <span class="building"></span>
          <span class="marker">${ico(icon)}${title}</span>
        </a>`).join('')}
      </div>
    </div>
    <div class="map-hint">${movement}<span>Arraste para explorar</span></div>
    <div class="map-controls" role="group" aria-label="Controles do mapa">
      <button type="button" data-cam="0" title="Centralizar (0)" aria-label="Centralizar o campus">${center}</button>
      <div><button type="button" data-cam="-1" title="Afastar (-)" aria-label="Afastar">${minus}</button>
      <button type="button" data-cam="1" title="Aproximar (+)" aria-label="Aproximar">${ico('plus')}</button></div>
    </div>
    ${player()}
  </section>`;
  chart=mount();
};
window.addEventListener('resize',()=>chart?.fit());
function mount(){
  const area=$('.ocean'), world=$('.world'), photo=$('.landscape');
  const links=$$('.place'), pointers=new Map();
  const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
  let w,h,vertical,basis,scale=1,dx=0,dy=0,shift=0,drag=false,from;
  const width=()=>vertical?24.5:40;
  const height=()=>vertical?31.36:25;
  function skin(){
    const suffix=document.documentElement.dataset.theme==='dark'?'-night':'';
    const file=SA.ASSET+'campus'+(vertical?'-tall':'')+suffix+'.webp';
    if (photo.getAttribute('src')!==file) photo.src=file;
  }
  photo.onerror=()=>area.classList.add('map-offline');
  photo.onload=()=>area.classList.remove('map-offline');
  function draw() {
    const unit=basis*scale, W=unit*width(), H=unit*height();
    const xlim=Math.max(0,(W-w)/2), ylim=Math.max(0,(H-h)/2);
    dx=clamp(dx,-xlim,xlim);
    dy=clamp(dy,-ylim,ylim);
    world.style.cssText=`width:${W}px;height:${H}px;transform:translate3d(${(w-W)/2+dx}px,${(h-H)/2+dy+shift}px,0);--unit:${unit}px`;
    area.classList.toggle('side-fade',W<w-1);
    area.classList.toggle('end-fade',H<h+2*Math.abs(shift)-1);
    $('[data-cam="-1"]').disabled=scale<=.901;
    $('[data-cam="1"]').disabled=scale>=2.999;
    area.closest('.campus').classList.toggle('moved',!!(dx||dy||scale!==1));
  }
  function fit() {
    const oldOrientation=vertical;
    w=area.clientWidth||innerWidth;
    h=area.clientHeight||innerHeight;
    vertical=w/h<1.025 && h>475;
    if(oldOrientation!==vertical) { dx=dy=0;scale=1; }
    const tight=h<550;
    shift=vertical?(w<=760?0:-10):tight?-4:-10;
    const target=vertical?Math.min(w/17.65,(h-(w<=760?194:158))/19.8)
                         :Math.min(w/30.3,(h-(tight?112:164))/14.25);
    const cover=Math.max(w/width(),(h+2*Math.abs(shift))/height());
    // Em telas curtas, reserva a faixa inferior dos botões fora das placas.
    let room=Infinity;
    if (vertical && w<=760 && h>530) room=(h/2-(h<=640?133:166))/8.04;
    if (!vertical && h<=530) room=(h/2-85)/5.19;
    basis=Math.max(10,Math.min(Math.max(target,cover),target*1.17,room));
    area.classList.toggle('portrait-map',vertical);
    links.forEach((el,i)=>{
      const [x,y,center]=places[i][vertical?4:3];
      el.style.cssText=`left:${50+x*100/width()}%;top:${50-y*100/height()}%;--offset:${y-center}`;
    });
    const waves=vertical?[[-7,3.44],[6,5.63],[3,-4.51],[-1.45,-9],[2.2,9],[-6,-2.11]]
      :[[-12.4,4.94],[4,3.98],[-6,-6.08],[1.45,-5.22],[12.22,-2.21],[-2.3,2.92],[6.35,5.47]];
    $('.tide').innerHTML=waves.map(([x,y],i)=>`<i style="left:${50+x*100/width()}%;top:${50-y*100/height()}%;animation-delay:-${i*1.64}s"></i>`).join('');
    skin();draw();
  }
  // Mantém o ponto escolhido sob o cursor ao aproximar.
  function zoom(amount,x=w/2,y=h/2){
    const next=clamp(scale*amount,.9,3), ratio=next/scale;
    dx=dx*ratio+(x-w/2)*(1-ratio);
    dy=dy*ratio+(y-h/2-shift)*(1-ratio);
    scale=next;draw();
  }
  function control(step){
    if (step) zoom(1.26**step);
    else { dx=dy=0;scale=1;draw(); }
  }
  for (const el of $$('[data-cam]')) el.onclick=()=>control(+el.dataset.cam);
  area.addEventListener('wheel',e=>{
    if (e.ctrlKey||e.metaKey) return;
    e.preventDefault();
    zoom(Math.exp(-clamp(e.deltaY*(e.deltaMode?18:1),-140,140)*.002),e.clientX,e.clientY);
  },{passive:false});
  const pair=()=>{
    const [a,b]=pointers.values();
    return b?{x:(a.x+b.x)/2,y:(a.y+b.y)/2,d:Math.hypot(a.x-b.x,a.y-b.y)||1}:a;
  };
  area.onpointerdown=e=>{
    if (e.button!==0||pointers.size>=2) return;
    const pt={x:e.clientX,y:e.clientY};
    if (!pointers.size) { drag=false; from=pt; }
    else drag=true;
    pointers.set(e.pointerId,pt);
    // A captura no próprio link mantém o clique nativo, inclusive com Ctrl.
    e.target.setPointerCapture?.(e.pointerId);
  };
  area.onpointermove=e=>{
    if(!pointers.has(e.pointerId))return;
    const prev=pair();
    pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
    const pt=pair();
    if (!drag && Math.hypot(from.x-pt.x,from.y-pt.y)<5) return;
    area.classList.add('dragging');
    dx+=pt.x-(drag?prev.x:from.x);
    dy+=pt.y-(drag?prev.y:from.y);
    drag=true;
    if(pt.d) zoom(pt.d/prev.d,pt.x,pt.y);
    else draw();
  };
  area.onlostpointercapture=area.onpointerup=area.onpointercancel=e=>{
    pointers.delete(e.pointerId);
    if(!pointers.size) area.classList.remove('dragging');
  };
  area.addEventListener('click',e=>{
    if(drag && e.detail) {e.preventDefault();e.stopPropagation();}
  },true);
  function reveal(el){
    const r=el.querySelector('.marker').getBoundingClientRect();
    if (r.left<12||r.right>w-12||r.top<100||r.bottom>h-103){
      dx+=w/2-r.left-r.width/2;
      dy+=h/2-r.top-r.height/2;
      draw();
    }
  }
  for (const a of links) a.onfocus=()=>{ if(a.matches(':focus-visible')) reveal(a); };
  area.onkeydown=e=>{
    if(e.ctrlKey||e.altKey||e.metaKey)return;
    const delta={ArrowRight:[-70,0],ArrowLeft:[70,0],ArrowDown:[0,-70],ArrowUp:[0,70]}[e.key];
    if (delta) {dx+=delta[0];dy+=delta[1];draw();}
    else if(['+','=','-','0'].includes(e.key)) control(e.key==='0'?0:e.key==='-'?-1:1);
    else return;
    e.preventDefault();
  };
  fit();
  return {skin,fit};
}
})();
