(() => {
/* Sudo Academy • interface principal */
'use strict';
const { $, $$, esc, ico, dayKey, addDays, parseDay, norm, pad } = SA;
const P = SA.pages, A = SA.act;
const get = key => { try { return localStorage.getItem('sudoacademy.' + key); } catch { return null; } };
const put = (key, value) => {
  try { localStorage.setItem('sudoacademy.' + key, value); }
  catch { SA.toast('Preferência disponível apenas nesta sessão.'); }
};
const btn = (action, icon, label, extra='') =>
  `<button type="button" class="icon-btn" data-act="${action}" aria-label="${esc(label)}" title="${esc(label)}" ${extra}>${ico(icon)}</button>`;
const titleLink = (url, label) => `<a class="more-link" href="#${url}">${label}${ico('right')}</a>`;
const saved = id => SA.S.library.includes(id);
const bookmark = id => btn('pinCourse','bookmark', saved(id) ? 'Remover da biblioteca' : 'Salvar na biblioteca', `aria-pressed="${saved(id)}" data-course="${id}"`);
const mainTrack = () => SA.track(SA.S.profile.goal);
const studying = () => mainTrack()?.courses || ['git','html-css','js'];
const lessonToResume = () => {
  const last = !SA.S.resumeTrack && SA.lesson(SA.S.recent[0]);
  if (last) {
    const active = SA.S.done[last.id] ? SA.nextLesson([last.course]) : last;
    if (active) return active;
  }
  return SA.nextLesson(studying()) || (!mainTrack() && SA.nextLesson(SA.COURSES.map(c=>c.id))) || null;
};
const duration = min => [Math.floor(min/60) ? Math.floor(min/60)+' h' : '', min%60 ? (min%60)+' min' : ''].filter(Boolean).join(' ') || '0 min';

SA.NAV = [
  ['Visão geral', [['inicio','Campus','map'],['painel','Meu progresso','chart'],['biblioteca','Biblioteca','library'],['comunidade','Comunidade','users'],['estudos','Meus estudos','book']]],
  ['Aprender', [['trilhas','Trilhas de carreira','route'],['cursos','Cursos','book'],['catalogo','Tecnologias','cube'],['areas','Áreas de atuação','compass'],['orientador','Orientador','target']]],
  ['Praticar', [['arena','Arena de código','code'],['quiz','Quizzes','quiz'],['flashcards','Flashcards','layers'],['hackathons','Hackathons','trophy']]],
  ['Carreira', [['mercado','Radar de vagas','radar'],['plano','Plano de estudo','calendar'],['candidaturas','Candidaturas','kanban'],['curriculo','Currículo','file'],['analisar','Analisar vaga','scan'],['entrevista','Entrevistas','mic'],['empresas','Empresas','building'],['carreira','Guia de carreira','map']]],
  ['Conta', [['perfil','Meu perfil','user'],['certificados','Certificados','award'],['tour','Como funciona','play']]]
];
const wordmark = `<a class="brand" href="#inicio" aria-label="Sudo Academy, início">${window.BRAND_MARK}<span>sudo<span>academy</span></span></a>`;
const navLink = ([route,label,icon]) => `<a href="#${route}" data-r="${route}">${ico(icon)}<span>${esc(label)}</span></a>`;
const studentLinks = [SA.NAV[0][1][4],SA.NAV[0][1][2],SA.NAV[0][1][1],...SA.NAV[4][1]];
const art = name => `${SA.ASSET}ilha-${name}.webp`;
SA.studyShell = () => `
  <a class="skip" href="#main" data-act="skip" data-prevent="1">Pular para o conteúdo</a>
  <header id="topbar"><div class="mast">
    ${wordmark}
    <nav id="nav" aria-label="Navegação principal">
      ${navLink(SA.NAV[0][1][0])}${navLink(SA.NAV[0][1][4])}
      <button type="button" data-act="directory" aria-haspopup="dialog">${ico('grid')}Explorar</button>
    </nav>
    <div class="tools">
      <button class="search-trigger" data-act="palette" aria-label="Pesquisar na academia" title="Pesquisar (Ctrl K)">${ico('search')}</button>
      <button class="pomo" data-act="pomo" aria-label="Temporizador de foco" title="Temporizador de foco">${ico('timer')}<span id="pomo-t">25:00</span></button>
      ${btn('theme','moon','Alternar tema','id="theme-switch"')}
      <button class="user-shortcut" data-act="account" aria-label="Menu da conta" aria-haspopup="dialog"></button>
      ${btn('directory','grid','Explorar o campus','id="menu-button" aria-haspopup="dialog"')}
    </div>
  </div></header>
  <main id="main" tabindex="-1"></main>
  <footer id="footer">
    ${wordmark}
    <a href="#tour">Como funciona</a><a href="#certificados">Certificados</a><a href="#perfil">Perfil e preferências</a>
    <small>Dados salvos neste navegador. Vagas e comunidade de demonstração.</small>
  </footer>
  <div id="toasts" aria-live="polite"></div><div id="modal" hidden></div>`;
A.directory=()=>{
  const index=[['Campus','biblioteca',[...SA.NAV[0][1],...SA.NAV[4][1]]],
    ...SA.NAV.slice(1,4).map(([name,links],i)=>[name,['cursos','arena','mercado'][i],links])];
  SA.modal(`<div class="directory">
    <h2>Explorar o campus</h2>
    <nav aria-label="Todas as áreas">${index.map(([name,image,links])=>`<section>
    <img alt="" src="${art(image)}"><h3>${name}</h3>
    ${links.map(([r,t,i])=>`<a href="#${r}" data-act="closeModal" ${SA.route().name===r?'aria-current="page"':''}>${ico(i)}${t}</a>`).join('')}
    </section>`).join('')}</nav>
    <button data-act="palette">${ico('search')}Buscar aulas, ferramentas e vagas <kbd>Ctrl K</kbd></button>
  </div>`,{wide:true});
};

const portrait=size=>SA.avatar(SA.S.profile,size);
SA.decorateChrome = () => {
  const p=SA.S.profile;
  const control=$('.user-shortcut');
  control.innerHTML=portrait(34)+ico('down');
  control.title=(p.name || 'Minha conta')+(SA.S.demo?' · Perfil de exemplo':'');
  const root=document.documentElement;
  const dark=root.dataset.theme==='dark';
  const custom=/^#[\da-f]{6}$/i.test(p.accent)?p.accent:'';
  root.style.setProperty('--brand',custom||'var(--orange)');
  root.style.setProperty('--acc',custom?`color-mix(in srgb,${custom} ${dark?'74%,white':'60%,black'})`:'var(--acc0)');
};
function themeIcon() {
  const dark=document.documentElement.dataset.theme==='dark';
  const el=$('#theme-switch');
  el.innerHTML=ico(dark?'sun':'moon');
  el.title=dark?'Usar tema claro':'Usar tema escuro';
  el.setAttribute('aria-label',el.title);
  $('meta[name=theme-color]').content=dark?'#171719':'#ffffff';
}
A.theme=()=>{
  const el=document.documentElement;
  el.dataset.theme=el.dataset.theme==='light'?'dark':'light';
  put('theme',el.dataset.theme); themeIcon(); SA.decorateChrome();
};
A.skip=()=>$('#main').focus();
A.account=()=>{
  const {profile:p,demo,xp}=SA.S, level=SA.levelOf(xp);
  SA.modal(`<div class="account-head">${portrait(48)}<div><h2>${esc(p.name||'Visitante')}</h2><span class="muted">${demo?'Perfil de exemplo · ':''}Nível ${level.lv} · ${xp} XP</span></div></div>
  <div class="account-links">
    ${demo||!p.name?`<button data-act="onboard">${ico('plus')}Criar meu perfil</button>`:''}
    ${studentLinks.map(([r,t,i])=>`<a href="#${r}" data-act="closeModal">${ico(i)}${t}${ico('next')}</a>`).join('')}
    <button data-act="downloadBackup">${ico('download')}Baixar backup</button>
  </div>`);
};

function download(text, type, file) {
  const url = URL.createObjectURL(new Blob([text],{type}));
  const a = document.createElement('a'); a.href = url; a.download = file;
  document.body.append(a); a.click(); a.remove(); setTimeout(()=>URL.revokeObjectURL(url),30000);
}
A.downloadBackup = () => download(JSON.stringify(SA.S,null,2),'application/json',`sudo-academy-${dayKey()}.json`);
SA.initStudy=()=>{
  themeIcon(); restoreFocus();
  document.addEventListener('keydown',e=>{
    if ((e.key==='Enter'||e.key===' ') && e.target.matches('.flash[role=button]')) {e.preventDefault(); e.target.click();}
  });
};

/* Aulas e preferência de leitura */
SA.coverStrip=()=>'';
SA.lessonMode=()=>`<button class="reading-toggle" data-act="readingMode" aria-controls="vp" aria-pressed="${get('reading')==='true'}">${ico('book')}Só leitura</button>`;
A.readingMode=el=>{
  const reading=el.getAttribute('aria-pressed')!=='true';
  el.setAttribute('aria-pressed',String(reading));
  put('reading',String(reading));
  if (reading && $('#vp.playing')) $('#vp-pp').click();
  $('#vp').hidden=reading;
};
SA.chapter=(l,c)=>`<div class="chapter-intro">
  <div><span>${esc(c.title)}</span><h3>${esc(l.t)}</h3><small>Aula ${pad(l.n)} / ${pad(c.lessons.length)}</small></div>
  <img src="${art('cursos')}" alt=""></div>`;

/* Páginas de seção */
const labels = {
  trilhas:'Escolha uma área e siga a sequência de cursos e projetos.',
  cursos:`${SA.COURSES.length} cursos e ${SA.LESSONS.length} aulas. Filtre por nível ou acompanhe os cursos que começou.`,
  biblioteca:'Cursos salvos, histórico de aulas e anotações pessoais.',
  catalogo:'Consulte linguagens e ferramentas, exemplos de uso e cursos relacionados.',
  areas:'Compare as funções, as habilidades e as perspectivas de cada área.',
  orientador:'Responda às perguntas para encontrar trilhas compatíveis com seus interesses.',
  arena:'Resolva problemas em JavaScript e confira os resultados com testes automáticos.',
  quiz:'Escolha um curso. Você tem 20 segundos por pergunta e pode revisar os erros no final.',
  hackathons:'Pratique com projetos que têm requisitos, prazos e critérios de avaliação.',
  flashcards:'Reveja os conceitos programados para hoje. Suas respostas definem a próxima revisão.',
  mercado:'Explore as habilidades mais pedidas nas vagas de exemplo e compare com seu perfil.',
  analisar:'Cole a descrição de uma vaga para identificar requisitos e planejar seus estudos.',
  empresas:'Conheça as tecnologias das empresas de demonstração e consulte suas vagas.',
  curriculo:'Edite seus dados, escolha o modelo e compare a versão final com a vaga desejada.',
  candidaturas:'Acompanhe a evolução dos processos seletivos e a taxa de retorno das empresas.',
  entrevista:'Ensaie as respostas e reveja os pontos que ainda precisa desenvolver.',
  certificados:'Consulte e imprima os certificados dos cursos e trilhas que você concluiu.',
  carreira:'Guias práticos para preparar seu portfólio, currículo e entrevistas.'
};
let view=get('shelf')==='rows'?'rows':'covers';
A.switchShelf=el=>{
  view=el.dataset.view;
  $('#main').dataset.shelf=view;
  for(const b of $$('[data-act="switchShelf"]')) b.setAttribute('aria-pressed',b.dataset.view===view);
  put('shelf',view);
};
function shelfSwitch(){
  return `<div class="shelf-switch" role="group" aria-label="Visualização dos cursos">
    ${[['covers','Capas'],['rows','Lista']].map(([id,label])=>`<button data-act="switchShelf" data-view="${id}" aria-pressed="${view===id}">${id==='covers'?ico('grid'):'<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16M4 12h16M4 19h16"/></svg>'}${label}</button>`).join('')}
  </div>`;
}
SA.head=(title,sub='',actions='')=>{
  const route=SA.route().name;
  const group=SA.NAV.findIndex(([,items])=>items.some(([id])=>id===route));
  const desc=route==='orientador' && title!=='Orientador de carreira' ? sub : labels[route]||sub;
  const island=['biblioteca','comunidade'].includes(route)?route:['cursos','cursos','arena','mercado','biblioteca'][group];
  const links=group>0&&group<4?SA.NAV[group][1]:[];
  const section=group>0?SA.NAV[group][0]:'Campus';
  const bookshelf=route==='cursos'||(route==='biblioteca'&&!['notes','recent'].includes(tab));
  if (bookshelf) $('#main').dataset.shelf=view;
  return `<header class="page-head section-head" data-zone="${island||'cursos'}">
    ${island?`<a class="zone-emblem" href="#inicio" aria-label="Voltar ao campus" title="Voltar ao campus"><img src="${art(island)}" alt=""></a>`:''}
    <div class="section-intro"><a href="#inicio" class="kicker">${ico('map')}Campus</a>${group>0?`<span class="route-branch"> / ${esc(section)}</span>`:''}
      <h1>${esc(title)}</h1>${desc?`<p class="lead">${desc}</p>`:''}
    </div>
    ${actions||bookshelf?`<div class="head-actions">${actions}${bookshelf?shelfSwitch():''}</div>`:''}
  </header>${links.length?`<nav class="zone-links" aria-label="${esc(section)}">${links.map(([id,label])=>`<a href="#${id}" ${id===route?'aria-current="page"':''}>${esc(label)}</a>`).join('')}</nav>`:''}`;
};
/* Página inicial */
const dayLabel = (d,options) => d.toLocaleDateString('pt-BR',options).replace(/\.$/,'');
function resumeCard(l) {
  const c=l && SA.course(l.course);
  const done=c?.lessons.filter(x=>SA.S.done[x.id]).length;
  const active=c && (done || SA.S.recent.includes(l.id));
  const percent=c?SA.pct(done,c.lessons.length):100;
  return `<section class="feature">
    <img class="feature-art" src="${art('cursos')}" alt="">
    <div class="feature-copy">
      <p class="eyeline">${c?active?'Em andamento':'Primeiro curso':'Etapa concluída'}</p>
      <h2 class="${c?.title.length>28?'long-title':''}">${c?esc(c.title):'Trilha concluída'}</h2>
      ${c?`<div class="lesson-caption"><span>Aula ${pad(l.n)} <i>/</i> ${esc(l.t)}</span><small>${ico('clock')}${l.min} min</small></div>
        <div class="feature-meter">${SA.bar(percent)}<span>${percent}%</span></div>
        <div class="feature-links">
          <a class="btn" href="#aula-${l.id}">${ico('play')}${active?'Continuar aula':'Começar aula'}</a>
          <a href="#curso-${c.id}">Ver curso${ico('right')}</a>
        </div>`:`
        <p>Escolha o próximo assunto para estudar.</p><a class="btn" href="#trilhas">Explorar trilhas${ico('right')}</a>`}
    </div>
  </section>`;
}
function weekCard() {
  const days=Array.from({length:7},(_,i)=>addDays(new Date(),i-6));
  const values=days.map(d=>SA.S.act[dayKey(d)]||0);
  const max=Math.max(1,...values);
  const min=SA.weekMinutes(), hours=SA.S.profile.hours||8;
  const tip=SA.streak();
  return `<section class="week-box">
    <header><h2>Atividade semanal</h2>${btn('editGoal','edit','Editar meta semanal')}</header>
    <div class="week-totals"><strong>${duration(min)}</strong><span>de ${hours} h previstas</span>
      <small title="Sequência de estudos">${ico('flame')}${tip} ${tip===1?'dia':'dias'}</small>
    </div>
    <div class="activity" role="group" aria-label="Atividades nos últimos sete dias">
      ${days.map((d,i)=>{
        const count=values[i],date=dayKey(d),label=dayLabel(d,{weekday:'short'}).slice(0,3);
        const number=count+' '+(count===1?'atividade':'atividades');
        return `<button data-act="showDay" data-date="${date}" aria-label="Agenda de ${SA.fmtDate(d)}, ${number}" aria-pressed="${date===agendaDay}">
          <span class="activity-tooltip">${number}</span><i style="--value:${count/max*100}%"></i><small>${label}</small></button>`;
      }).join('')}
    </div>
  </section>`;
}

A.editGoal = () => {
  SA.modal(`<h2>Meta semanal</h2><p class="muted">Acompanhe os últimos 7 dias. Consideramos o tempo estimado das aulas com prática ou os minutos de foco, o que for maior em cada dia.</p>
    <form class="form" id="goal-form"><label>Horas por semana<input type="number" value="${SA.S.profile.hours||8}" required min="1" max="60" autofocus></label>
    <button class="btn">Salvar meta</button></form>`);
  $('#goal-form').onsubmit=e=>{
    e.preventDefault(); SA.S.profile.hours=+$('#goal-form input').value; SA.save();
    SA.closeModal(); refreshWeek(); SA.toast('Meta atualizada');
  };
};
function refreshWeek() { const box=$('.week-box'); if (box) box.outerHTML=weekCard(); }
/* A ordem dos cursos segue o plano escolhido, mesmo após uma revisão fora da trilha. */
function courseTile(c) {
  const p=SA.courseProg(c.id), tech=SA.tech(c.tech);
  return `<article class="study-tile" style="--cover:${['#ffe1a1','#9fdedc','#efc1e0','#b9d5ff','#c8beff','#d1e795','#ffb08b'][SA.COURSES.findIndex(x=>x.id===c.id)%7]}"><a href="#curso-${c.id}">
    <div class="tile-brand">${SA.logo(c.tech,'md')}<span>${esc(tech.name)}</span></div>
    <h3>${esc(c.title)}</h3><p>${esc(c.desc)}</p>
    <div class="tile-meta"><span>${esc(c.level)}</span><span>${c.lessons.length} aulas</span><span>${SA.hours(c)} h</span></div>
    ${p?`<div class="course-meter">${SA.bar(p*100)}<small>${p===1?'Concluído':Math.round(p*100)+'%'}</small></div>`:''}
  </a>${bookmark(c.id)}</article>`;
}
SA.courseCard=courseTile;
function syllabus() {
  const t=mainTrack();
  const courses=studying().map(SA.course);
  const current=courses.findIndex(c=>SA.courseProg(c.id)<1);
  const start=current===-1?Math.max(0,courses.length-4):Math.min(current,Math.max(0,courses.length-4));
  return `<section class="syllabus">
    <header><h2>${t?'Minha trilha':'Cursos sugeridos'}</h2>
      ${t?titleLink('trilha-'+t.id,'Ver trilha'):titleLink('trilhas','Escolher trilha')}
    </header>
    ${t?`<p>${esc(t.name)} <span>·</span> ${Math.round(SA.trackProg(t.id)*100)}% concluída</p>`:''}
    <ol>${courses.slice(start,start+4).map(c=>{
      const p=SA.courseProg(c.id), next=SA.nextLesson([c.id]);
      const count=c.lessons.filter(l=>SA.S.done[l.id]).length;
      return `<li><a href="#curso-${c.id}">
        <span class="subject-mark">${SA.logo(c.tech,'md')}</span>
        <span class="row-title"><b>${esc(c.title)}</b><small>${esc(c.level)} <i>·</i> ${c.lessons.length} aulas <i>·</i> ${SA.hours(c)} h</small></span>
        <span class="study-status">${!next?`${ico('check')}Concluído`:p?`<span>${count} de ${c.lessons.length} aulas</span>${SA.bar(p*100)}`:'Não iniciado'}</span>
        ${ico('next')}</a></li>`;
    }).join('')}</ol>
  </section>`;
}
function practice() {
  const due=SA.CARDS.filter(c=>!SA.S.cards[c.id] || SA.S.cards[c.id].due<=Date.now()).length;
  const p=SA.PROBLEMS[SA.hash(dayKey())%SA.PROBLEMS.length];
  const items=[
    ['problema-'+p.id,'code','Desafio do dia',p.t,SA.S.solved[p.id]?'Resolvido':p.diff+' · '+p.xp+' XP'],
    ['quiz-relampago','timer','Quiz relâmpago','10 perguntas','20 segundos por questão'],
    ['flashcards','layers','Flashcards',due?`${due} para revisar`:'Revisão em dia','Repetição espaçada']
  ];
  return `<section class="practice-block"><header><h2>Prática</h2>${titleLink('arena','Arena de código')}</header>
    <div>${items.map(([href,icon,tag,title,sub])=>`<a href="#${href}">
      <span>${ico(icon)}${tag}</span><b>${esc(title)}</b><small>${esc(sub)}</small>${ico('right')}</a>`).join('')}</div>
  </section>`;
}

let agendaDay=dayKey();
function agenda() {
  const tasks=SA.S.agenda.filter(t=>t.date===agendaDay);
  const date=parseDay(agendaDay);
  return `<section class="side-card agenda">
    <header><h2>Agenda</h2>${btn('newTask','plus','Adicionar tarefa')}</header>
    <div class="day-nav">${btn('dayStep','prev','Dia anterior','data-step="-1"')}
      <button data-act="today" title="Voltar para hoje">${agendaDay===dayKey()?'Hoje, ':''}${dayLabel(date,{day:'numeric',month:'short'})}</button>
      ${btn('dayStep','next','Dia seguinte','data-step="1"')}</div>
    ${tasks.length?`<ul>${tasks.map(t=>`<li><label><input type="checkbox" data-task="${esc(t.id)}" ${t.done?'checked':''}><span>${esc(t.label)}</span></label>
      ${btn('editTask','edit','Editar tarefa',`data-id="${esc(t.id)}"`)}</li>`).join('')}</ul>`:'<p class="muted">Nenhuma tarefa agendada.</p>'}
    <button class="more-link" data-act="newTask">${ico('plus')}Adicionar tarefa</button></section>`;
}
function redrawAgenda(){
  $('.agenda').outerHTML=agenda();
  $$('.activity button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.date===agendaDay));
}
A.dayStep = el=>{ agendaDay=dayKey(addDays(parseDay(agendaDay),+el.dataset.step)); redrawAgenda(); };
A.today = ()=>{ agendaDay=dayKey(); redrawAgenda(); };
document.addEventListener('change',e=>{
  if (!e.target.matches('input[data-task]')) return;
  const task=SA.S.agenda.find(t=>t.id===e.target.dataset.task);
  if (task) { task.done=e.target.checked; SA.save(); }
});
function taskDialog(t) {
  SA.modal(`<h2>${t?'Editar':'Adicionar'} tarefa</h2><form id="task-form" class="form">
    <label>O que você quer estudar?<input maxlength="110" required pattern=".*\\S.*" placeholder="Ex. Revisar eventos do DOM" value="${esc(t?.label||'')}" autofocus></label>
    <label>Data<input type="date" min="1900-01-01" max="9999-12-31" value="${esc(t?.date||agendaDay)}" required></label>
    <div class="row gap"><button class="btn">Salvar tarefa</button>${t?'<button class="btn-ghost danger" type="button" id="delete-task">Excluir</button>':''}</div>
  </form>`);
  const finish=()=>{ SA.save(); SA.closeModal(); redrawAgenda(); };
  $('#task-form').onsubmit=e=>{
    e.preventDefault();
    const [label,date]=$$('#task-form input');
    agendaDay=date.value;
    if (!t) { t={id:SA.uid(),done:false}; SA.S.agenda.push(t); }
    Object.assign(t,{label:label.value.trim(),date:agendaDay}); finish();
  };
  if (t) $('#delete-task').onclick=()=>{ SA.S.agenda=SA.S.agenda.filter(x=>x!==t); finish(); };
}
A.newTask=()=>taskDialog();
A.editTask=el=>taskDialog(SA.S.agenda.find(x=>x.id===el.dataset.id));

A.showDay=el=>{
  agendaDay=el.dataset.date; redrawAgenda();
  const target=$('.agenda');
  if (target.getBoundingClientRect().bottom>window.innerHeight) target.scrollIntoView({block:'nearest'});
};
P.comunidade=P.inicio;
SA.lessonToResume=lessonToResume;
P.estudos=main=>{
  agendaDay=dayKey();
  main.innerHTML=`<header class="desk-title">
      <h1>Meus estudos</h1>
      <div><a href="#biblioteca" aria-label="Biblioteca" title="Biblioteca">${ico('bookmark')}Biblioteca</a><a href="#painel" aria-label="Meu progresso" title="Meu progresso">${ico('chart')}Meu progresso</a></div>
    </header>
    <div class="study-grid">
      ${resumeCard(lessonToResume())}
      ${syllabus()}
      <aside>${weekCard()}${agenda()}</aside>
    </div>
    ${practice()}
    ${SA.S.demo?`<div class="demo-note"><span>Você está usando o perfil de exemplo de Alex Rocha.</span><button data-act="onboard">Criar meu perfil ${ico('right')}</button></div>`:''}`;
};

/* Biblioteca, histórico e anotações */
let tab='saved', filter='';
const noted=()=>SA.LESSONS.filter(l=>SA.S.notes[l.id]?.trim());
const inProgress=()=>SA.COURSES.filter(c=>SA.courseProg(c.id)>0 && SA.courseProg(c.id)<1);
const finished=()=>SA.COURSES.filter(c=>SA.courseProg(c.id)===1);
const collections=()=>SA.S.collections||[];
function seriesDialog(series){
  const selected=series?.ids||[];
  const choices=[...SA.COURSES].sort((a,b)=>Number(saved(b.id))-Number(saved(a.id)));
  SA.modal(`<h2>${series?'Editar coleção':'Nova coleção'}</h2>
    <form class="form" id="series-form">
      <label>Nome da coleção<input type="text" id="series-name" maxlength="52" pattern=".*\\S.*" required autofocus placeholder="Ex. Preparação para entrevistas" value="${esc(series?.name)}"></label>
      <fieldset class="series-pick"><legend>Escolha os cursos</legend>
        <div>${choices.map(c=>`<label><input type="checkbox" value="${c.id}" ${selected.includes(c.id)?'checked':''}>${SA.logo(c.tech,'sm')}${esc(c.title)}${saved(c.id)?ico('bookmark'):''}</label>`).join('')}</div>
      </fieldset>
      <div class="row gap wrap"><button class="btn" type="submit">Salvar coleção</button>
        ${series?'<button type="button" class="btn-ghost danger" id="discard-series">Excluir coleção</button>':''}</div>
    </form>`);
  function finish(){
    SA.save();
    SA.closeModal();
    tab='collections';filter='';P.biblioteca($('#main'));$('#lib-tabs .on').focus();
  }
  $('#series-form').onsubmit=e=>{
    e.preventDefault();
    const ids=$$('.series-pick input:checked').map(b=>b.value);
    if (!ids.length) { SA.toast('Escolha ao menos um curso.');$('.series-pick input').focus();return; }
    const name=$('#series-name').value.trim();
    if(!name)return;
    const updated={name,ids,id:series?.id||SA.uid()};
    SA.S.collections=series?collections().map(c=>c===series?updated:c):[updated,...collections()];
    finish();
  };
  if (series) $('#discard-series').onclick=()=>{
    SA.modal(`<h2>Excluir a coleção?</h2><p>Apenas o agrupamento “${esc(series.name)}” será removido. Os cursos, o progresso e as anotações serão preservados.</p>
      <div class="row gap"><button class="btn-ghost" data-act="closeModal" autofocus>Cancelar</button>
      <button class="btn danger" id="confirm-discard">Excluir coleção</button></div>`);
    $('#confirm-discard').onclick=()=>{SA.S.collections=collections().filter(c=>c!==series);finish();};
  };
}
A.createSeries=()=>seriesDialog();
A.editSeries=el=>seriesDialog(collections().find(c=>c.id===el.dataset.series));
function renderCollections(){
  const q=norm(filter.trim());
  const all=collections().filter(group=>norm([group.name,...group.ids.map(id=>SA.course(id).title)].join(' ')).includes(q));
  const empty=collections().length?SA.empty('Nenhuma coleção encontrada.'):SA.empty('Reúna cursos de diferentes trilhas para estudar juntos.',`<button class="btn" data-act="createSeries">${ico('plus')}Criar primeira coleção</button>`);
  $('#lib-results').innerHTML=all.length?all.map(c=>`<section class="shelf-group">
    <header><h2>${esc(c.name)}</h2><button class="btn-ghost sm" data-act="editSeries" data-series="${esc(c.id)}">${ico('edit')}Editar</button></header>
    <div class="grid-courses">${c.ids.map(id=>courseTile(SA.course(id))).join('')}</div>
    </section>`).join(''):empty;
}
function librarySets() {
  return [
    ['saved','Salvos',SA.S.library.map(SA.course).filter(Boolean)],
    ['collections','Coleções',collections()],
    ['current','Em andamento',inProgress()],
    ['recent','Histórico',SA.S.recent.map(SA.lesson).filter(Boolean)],
    ['notes','Anotações',noted()],
    ['done','Concluídos',finished()]
  ];
}
A.pinCourse = el=>{
  const id=el.dataset.course;
  if (!SA.course(id)) return;
  SA.S.library=saved(id)?SA.S.library.filter(k=>k!==id):[id,...SA.S.library];
  SA.save();
  for(const b of $$('[data-act="pinCourse"]')) if(b.dataset.course===id) {
    b.setAttribute('aria-pressed',saved(id));
    b.title=saved(id)?'Remover da biblioteca':'Salvar na biblioteca';
    b.setAttribute('aria-label',b.title);
  }
  if(SA.route().name==='biblioteca') P.biblioteca($('#main'));
  if(SA.route().name==='cursos' && SA.ui.courseState==='saved') P.cursos($('#main'));
  SA.toast(saved(id)?'Curso salvo na biblioteca':'Curso removido da biblioteca');
};
A.selectTab=el=>{ tab=el.dataset.tab; filter=''; P.biblioteca($('#main')); $('#lib-tabs .on').focus(); };
A.openNotes=()=>{ tab='notes'; filter=''; location.hash='biblioteca'; };
A.exportNotes=()=>{
  const text=noted().map(l=>`## ${SA.course(l.course).title} · ${l.t}\n\n${SA.S.notes[l.id]}`).join('\n\n');
  download('# Minhas anotações\n\n'+text+'\n','text/markdown;charset=utf-8','anotacoes-sudo.md');
};
function lessonRow(l) {
  const c=SA.course(l.course);
  return `<a class="lesson-row" href="#aula-${l.id}">
    ${SA.logo(c.tech,'md')}<div><small>${esc(c.title)} · Aula ${l.n}</small><h3>${esc(l.t)}</h3>
    ${tab==='notes'?`<p>${esc(SA.S.notes[l.id])}</p>`:`<small>${SA.S.done[l.id]?'Concluída':l.min+' min'}</small>`}</div>${ico('next')}</a>`;
}
P.biblioteca=main=>{
  const sets=librarySets(), [,label,records]=sets.find(([key])=>key===tab);
  const lessons=tab==='recent'||tab==='notes';
  main.innerHTML=SA.head('Biblioteca','Seus cursos, as últimas aulas que você abriu e as anotações que fez pelo caminho.',
    ['saved','collections'].includes(tab)?`<button class="btn" data-act="createSeries">${ico('plus')}Nova coleção</button>`:
    tab==='notes' && records.length?`<button class="btn-ghost" data-act="exportNotes">${ico('download')}Baixar anotações</button>`:'')+
    `<div id="lib-tabs" class="seg wrap">${sets.map(([key,name,list])=>`<button class="${tab===key?'on':''}" data-act="selectTab" data-tab="${key}" aria-pressed="${tab===key}">${name} <small>${list.length}</small></button>`).join('')}</div>
    <label class="search lib-search">${ico('search')}<input type="search" aria-label="Filtrar ${label}" placeholder="Buscar em ${label.toLowerCase()}..." value="${esc(filter)}"></label>
    <div id="lib-results" class="${tab==='collections'?'all-shelves':lessons?'lesson-rows':'grid-courses'}"></div>`;
  function draw() {
    if(tab==='collections') return renderCollections();
    const items=records.filter(x=>norm(lessons?`${SA.course(x.course).title} ${x.t} ${SA.S.notes[x.id]||''}`:`${x.title} ${x.desc} ${x.tech}`).includes(norm(filter).trim()));
    const tip={saved:'Use o marcador nos cursos para guardá-los aqui.',recent:'Abra uma aula para começar seu histórico.',notes:'Escreva no fim de uma aula para criar sua primeira anotação.',current:'Conclua uma aula para acompanhar o curso por aqui.',done:'Seus cursos concluídos vão aparecer aqui.'};
    $('#lib-results').innerHTML=items.length?items.map(lessons?lessonRow:SA.courseCard).join(''):SA.empty(records.length?'Nenhum resultado para essa busca.':tip[tab],records.length?'':'<a class="btn" href="#cursos">Explorar cursos</a>');
  }
  $('.lib-search input').oninput=e=>{filter=e.target.value; draw();}; draw();
};
SA.studyBookmark=bookmark;
SA.visitLesson=id=>{
  SA.S.resumeTrack=false;
  SA.S.recent=[id,...SA.S.recent.filter(x=>x!==id)].slice(0,40);
  SA.save();
};

/* O relógio usa o horário de término para funcionar em abas em segundo plano. */
let focus=null, ticker=null, choice=25;
const timeLeft=()=>focus ? focus.end?Math.max(0,focus.end-Date.now()):focus.left : choice*60000;
const clockText=ms=>`${pad(Math.floor(Math.ceil(ms/1000)/60))}:${pad(Math.ceil(ms/1000)%60)}`;
function persistFocus() { put('focus',JSON.stringify(focus)); }
function renderTime() {
  const label=clockText(timeLeft());
  $('#pomo-t').textContent=label;
  $('.pomo').classList.toggle('run',!!focus);
  $('.pomo').title=focus ? (focus.end?'Em foco · ':'Pausado · ')+label : 'Temporizador de foco';
  if ($('#focus-time')) $('#focus-time').textContent=label;
}
SA.clearFocus=()=>{
  clearInterval(ticker); focus=null; choice=25; persistFocus();
  if($('#pomo-t')) renderTime();
};
function tick() {
  if(focus?.end && !timeLeft()) {
    const {end,minutes,id}=focus;
    const key=dayKey(new Date(end));
    SA.clearFocus();
    if(SA.S.lastFocus!==id) {
      SA.S.lastFocus=id; SA.S.pomos++;
      SA.S.focusMinutes[key]=(SA.S.focusMinutes[key]||0)+minutes;
      SA.addXP(Math.round(minutes*0.6),'sessão de foco concluída');
    }
    if($('#focus-time')) SA.closeModal();
    refreshWeek();
    if(SA.route().name==='painel') SA.render(true);
    return;
  }
  renderTime();
}
function runClock() {
  clearInterval(ticker);
  if (focus?.end) ticker=setInterval(tick,500);
  tick();
}
function restoreFocus() {
  try {
    const state=JSON.parse(get('focus'));
    if (state && [15,25,45,60].includes(state.minutes) && state.id && Number.isFinite(state.end) && Number.isFinite(state.left)) focus=state;
  } catch {}
  runClock();
}
A.pomo=()=>{
  SA.modal(`<div class="focus-dialog"><h2>Temporizador de foco</h2>
    <p class="muted">${focus ? focus.end?'Sessão em andamento':'Sessão pausada' : 'Escolha a duração da sua sessão.'}</p>
    <div id="focus-time" role="timer">${clockText(timeLeft())}</div>
    ${!focus?`<div class="seg">${[15,25,45,60].map(m=>`<button data-act="minutes" data-m="${m}" aria-pressed="${choice===m}" class="${choice===m?'on':''}">${m} min</button>`).join('')}</div>`:''}
    <div class="row gap center mt"><button class="btn" data-act="startFocus">${ico(focus?.end?'pause':'play')}${focus?focus.end?'Pausar':'Retomar':'Iniciar foco'}</button>
    ${focus?'<button class="btn-ghost" data-act="cancelFocus">Encerrar</button>':''}</div>
    <p class="note">A sessão continua ao fechar esta janela. Conclua o tempo escolhido para somar minutos à sua meta.</p></div>`);
};
A.minutes=el=>{ choice=+el.dataset.m; $$('#modal [data-m]').forEach(b=>{b.classList.toggle('on',b===el);b.setAttribute('aria-pressed',b===el);}); $('#focus-time').textContent=clockText(timeLeft()); };
A.startFocus=()=>{
  if(focus?.end && !timeLeft()) return tick();
  if(!focus) focus={minutes:choice,left:choice*60000,end:0,id:SA.uid()};
  if(focus.end) { focus.left=timeLeft(); focus.end=0; }
  else focus.end=Date.now()+focus.left;
  persistFocus(); runClock(); SA.closeModal();
  SA.toast(focus.end?'Foco iniciado':'Foco pausado');
};
A.cancelFocus=()=>{SA.clearFocus(); SA.closeModal(); SA.toast('Sessão encerrada');};

})();
