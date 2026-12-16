/* sudo academy — núcleo: estado, utilidades, markdown, ícones, roteador e casca */
window.SA = window.SA || {};
(() => {
const KEY = 'sudoacademy.v1';
const SKIN = window.SKIN || 'terminal';
SA.skin = SKIN;

/* ---------- utilidades ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad = n => String(n).padStart(2, '0');
const dayKey = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const parseDay = s => { const [y,m,d] = s.split('-').map(Number); return new Date(y, m-1, d); };
const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate()+n); return x; };
const fmtDate = s => { if (!s) return ''; const d = typeof s === 'string' ? parseDay(s.slice(0,10)) : new Date(s); return d.toLocaleDateString('pt-BR', {day:'2-digit', month:'short', year:'numeric'}); };
const brl = k => 'R$ ' + (k*1000).toLocaleString('pt-BR', {maximumFractionDigits:0});
const uid = () => Math.random().toString(36).slice(2, 9);
const hash = s => { let h = 2166136261; for (const c of String(s)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
const rng = seed => () => (seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296;
const pct = (a, b) => b ? Math.round(a / b * 100) : 0;
Object.assign(SA, {$, $$, esc, pad, dayKey, parseDay, addDays, fmtDate, brl, uid, hash, rng, pct});

/* ---------- ícones (traço 2px, 24x24) ---------- */
const P = {
  sun:'M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 2v2M12 20v2M4 12H2M22 12h-2M5 5l1.5 1.5M19 19l-1.5-1.5M5 19l1.5-1.5M19 5l-1.5 1.5',
  moon:'M21 13a9 9 0 0 1-10-10A9 9 0 1 0 21 13z',
  panel:'M3 5a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1zM9 4v16',
  down:'M6 9l6 6 6-6', next:'M9 6l6 6-6 6', prev:'M15 6l-6 6 6 6',
  library:'M4 4v16M8 4v16M12 6v14M16 5l5 14',
  clock:'M12 22a10 10 0 1 0 0-20 10 10 0 1 0 0 20zM12 6v6l4 2',
  download:'M12 3v12M7 10l5 5 5-5M4 16v4h16v-4',
  grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  home:'M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',
  route:'M6 19a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM18 9a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM6 15V9a4 4 0 0 1 4-4h6M18 9v6a4 4 0 0 1-4 4H8',
  book:'M4 4h6a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4zM20 4h-6a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h7z',
  cube:'M12 2l9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10',
  compass:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM15.5 8.5l-2 5-5 2 2-5z',
  quiz:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14M12 17.5v.01',
  code:'M8 6l-6 6 6 6M16 6l6 6-6 6M14 4l-4 16',
  trophy:'M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4',
  layers:'M12 3l9 5-9 5-9-5zM3 13l9 5 9-5M3 17.5l9 5 9-5',
  radar:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 12l6-6',
  scan:'M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M8 9h8M8 12h8M8 15h5',
  building:'M4 21V5a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v16M15 9h4a1 1 0 0 1 1 1v11M2 21h20M8 8h3M8 12h3M8 16h3',
  calendar:'M4 6a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v14H4zM4 10h16M8 3v4M16 3v4M8 14h3',
  file:'M6 2h8l5 5v14a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1zM14 2v5h5M8 13h8M8 17h6',
  kanban:'M4 4h4v16H4zM10 4h4v10h-4zM16 4h4v13h-4z',
  map:'M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15M15 6v15',
  mic:'M12 3a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM5 11a7 7 0 0 0 14 0M12 18v3',
  user:'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0',
  award:'M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM8.5 14l-1.5 8 5-3 5 3-1.5-8',
  search:'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4-4',
  flame:'M12 22c4 0 7-2.7 7-7 0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-4-2 2-5 5-5 8 0 4.3 3 7 7 7z',
  zap:'M13 2L4 14h7l-1 8 9-12h-7z',
  timer:'M12 21a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM12 9v4l2 2M10 2h4',
  check:'M4 12l5 5L20 6',
  lock:'M6 11h12v10H6zM8 11V7a4 4 0 0 1 8 0v4',
  pause:'M8 5v14M16 5v14',
  play:'M7 4l13 8-13 8z',
  right:'M5 12h14M13 6l6 6-6 6',
  left:'M19 12H5M11 6l-6 6 6 6',
  plus:'M12 5v14M5 12h14',
  x:'M6 6l12 12M18 6L6 18',
  ext:'M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5',
  star:'M12 3l2.8 5.8 6.2.9-4.5 4.4 1 6.3L12 17.5 6.5 20.4l1-6.3L3 9.7l6.2-.9z',
  copy:'M9 9h11v11H9zM5 15H4V4h11v1',
  print:'M7 9V3h10v6M7 17H4v-7h16v7h-3M7 14h10v7H7z',
  refresh:'M20 11a8 8 0 0 0-14.8-4M4 4v4h4M4 13a8 8 0 0 0 14.8 4M20 20v-4h-4',
  eye:'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  menu:'M4 6h16M4 12h16M4 18h16',
  bulb:'M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z',
  target:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2z',
  terminal:'M4 17l6-5-6-5M12 19h8',
  chart:'M4 20V10M10 20V4M16 20v-7M22 20H2',
  users:'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21a7 7 0 0 1 14 0M16 3.5a4 4 0 0 1 0 7.5M22 21a7 7 0 0 0-4-6.3',
  trash:'M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3',
  edit:'M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4',
  flag:'M5 21V4M5 4h11l-2 4 2 4H5',
  heart:'M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z',
  bookmark:'M6 3h12v18l-6-4.5L6 21z', message:'M4 5h16v11H10l-6 4z', send:'M4 12l16-8-6 16-3-7z'
};
SA.ico = (n, cls = '') => `<svg class="ico ${cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="${P[n] || P.cube}"/></svg>`;
const ico = SA.ico;

/* ---------- markdown mínimo + realce de código ---------- */
const KW = /\b(const|let|var|function|return|if|else|for|while|of|in|new|class|extends|import|from|export|default|async|await|try|catch|throw|true|false|null|undefined|def|print|with|as|raise|except|SELECT|FROM|WHERE|JOIN|LEFT|ON|GROUP|BY|ORDER|HAVING|LIMIT|AND|OR|AS|WITH|OVER|PARTITION|CREATE|INDEX|COUNT|AVG|ROUND|RANK|DESC|interface|type|record|public|private|final|static|void|resource|provider|variable|output|FROM|RUN|COPY|WORKDIR|CMD|EXPOSE|USER|apiVersion|kind|metadata|spec|func|package|struct|fn|pub|mut|use|impl|match|self|this|super|yield|lambda|None|True|False)\b/g;
function highlight(code) {
  const out = []; let i = 0;
  const re = /((?:^|[ \t])(?:\/\/|#|--)(?:[ \t!][^\n]*)?$|"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|`[^`]*`|\b\d+(?:\.\d+)?\b)/gm;
  let m;
  while ((m = re.exec(code))) {
    out.push(kw(esc(code.slice(i, m.index))));
    const t = m[0];
    const cls = /^\s*(\/\/|#|--)/.test(t) ? 'c' : /^\d/.test(t) ? 'n' : 's';
    out.push(`<span class="hl-${cls}">${esc(t)}</span>`);
    i = m.index + t.length;
  }
  out.push(kw(esc(code.slice(i))));
  return out.join('');
}
const kw = s => s.replace(KW, '<span class="hl-k">$1</span>');
const inline = s => esc(s)
  .replace(/«([^»]+)»/g, '<code>$1</code>')
  .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
  .replace(/\[([^\]]+)\]\((https?:[^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
SA.inline = inline;
SA.md = src => {
  const lines = src.replace(/\r/g,'').split('\n'); const out = []; let i = 0;
  while (i < lines.length) {
    const l = lines[i];
    if (l.startsWith('~~~')) {
      const lang = l.slice(3).trim() || 'code'; const buf = []; i++;
      while (i < lines.length && !lines[i].startsWith('~~~')) buf.push(lines[i++]);
      i++;
      const code = buf.join('\n');
      out.push(`<div class="codeblock"><div class="cb-head"><span>${esc(lang)}</span><button class="btn-ghost sm" data-act="copy" data-text="${esc(code)}">${ico('copy')}Copiar</button></div><pre><code>${highlight(code)}</code></pre></div>`);
      continue;
    }
    if (/^- /.test(l)) { const it = []; while (i < lines.length && /^- /.test(lines[i])) it.push(`<li>${inline(lines[i++].slice(2))}</li>`); out.push(`<ul>${it.join('')}</ul>`); continue; }
    if (/^\d+\. /.test(l)) { const it = []; while (i < lines.length && /^\d+\. /.test(lines[i])) it.push(`<li>${inline(lines[i++].replace(/^\d+\. /,''))}</li>`); out.push(`<ol>${it.join('')}</ol>`); continue; }
    if (l.startsWith('## ')) { out.push(`<h3>${inline(l.slice(3))}</h3>`); i++; continue; }
    if (l.startsWith('> ')) { out.push(`<aside class="tip">${ico('bulb')}<p>${inline(l.slice(2))}</p></aside>`); i++; continue; }
    if (!l.trim()) { i++; continue; }
    const buf = []; while (i < lines.length && lines[i].trim() && !/^(- |\d+\. |~~~|## |> )/.test(lines[i])) buf.push(lines[i++]);
    out.push(`<p>${inline(buf.join(' '))}</p>`);
  }
  return out.join('');
};
SA.highlight = highlight;

/* ---------- estado ---------- */
function blank() {
  return {v:1, demo:false, created:dayKey(),
    profile:{name:'',handle:'',title:'',bio:'',city:'',email:'',phone:'',github:'',linkedin:'',site:'',
      avatar:{style:'pixel',seed:uid()},accent:'',cover:'placa',openToWork:true,goal:'',level:'estudando',hours:8},
    skills:{}, road:{}, done:{}, notes:{}, xp:0, act:{}, quiz:{}, solved:{}, code:{}, certs:[], hack:{}, apps:[],
    resume:{tpl:'ats',target:'',data:null}, resumeScore:0, saved:[], plan:[], pasted:[], cards:{}, cardReviews:0,
    interviews:[], guides:{}, orient:null, pomos:0, library:[], collections:[], recent:[], agenda:[], watch:{}, focusMinutes:{}};
}
function seed() {
  const s = blank(); const t = new Date();
  s.demo = true;
  Object.assign(s.profile, {name:'Alex Rocha',handle:'alexrocha',title:'Desenvolvedor Frontend em formação',
    bio:'Estudo desenvolvimento web há 8 meses, com foco em React e acessibilidade. Antes trabalhei com atendimento no varejo, o que me deu olho para a experiência de quem usa o sistema.',
    city:'Recife, PE',email:'alex.rocha@exemplo.com',phone:'(81) 5555-0142',github:'github.com/alexrocha',linkedin:'linkedin.com/in/alexrocha',
    goal:'frontend',avatar:{style:'pixel',seed:'alex'}});
  s.skills = {html:4,js:3,git:3,react:2,ts:1,figma:2,sql:1};
  const doneIds = ['git-1','git-2','git-3','git-4','git-5','html-css-1','html-css-2','html-css-3','html-css-4','html-css-5','js-1','js-2','js-3'];
  doneIds.forEach((id,i) => s.done[id] = addDays(t, -40 + i*3).getTime());
  s.quiz = {git:{best:4,total:4,ts:addDays(t,-24).getTime()}, 'html-css':{best:3,total:4,ts:addDays(t,-12).getTime()}};
  s.solved = {'two-sum':addDays(t,-9).getTime(), fizzbuzz:addDays(t,-15).getTime()};
  s.certs = [{id:uid(),kind:'curso',ref:'git',date:dayKey(addDays(t,-26)),code:'SUDO-'+(hash('alexgit')%1e8).toString(36).toUpperCase()},
             {id:uid(),kind:'curso',ref:'html-css',date:dayKey(addDays(t,-13)),code:'SUDO-'+(hash('alexhtml')%1e8).toString(36).toUpperCase()}];
  const r = rng(7);
  for (let i = 0; i < 120; i++) { const v = r(); if (v > 0.42 || i < 5) s.act[dayKey(addDays(t,-i))] = 1 + Math.floor(r()*6); }
  s.xp = 13*10 + 200 + 35 + 50 + 20*5 + 60;
  s.apps = [
    {id:uid(),co:'Orbitra Pagamentos',role:'Desenvolvedor(a) Frontend Júnior',jobId:'v01',src:'LinkedIn',ver:'v2 — foco React',date:dayKey(addDays(t,-20)),stage:2,closed:false,resp:dayKey(addDays(t,-14)),notes:'Teste técnico: página de checkout em React, prazo de 5 dias.'},
    {id:uid(),co:'Vetor Educação',role:'Estágio em Desenvolvimento Web',jobId:'v04',src:'Indicação',ver:'v2 — foco React',date:dayKey(addDays(t,-18)),stage:3,closed:false,resp:dayKey(addDays(t,-15)),notes:'Entrevista final com a gestora na próxima semana.'},
    {id:uid(),co:'Kairo Commerce',role:'Fullstack Júnior (PHP + Vue)',jobId:'v11',src:'Portal de vagas',ver:'v1 — genérico',date:dayKey(addDays(t,-30)),stage:0,closed:true,resp:'',notes:'Sem retorno após 30 dias.'},
    {id:uid(),co:'Nuvelo Saúde',role:'QA Analyst Júnior',jobId:'v27',src:'Portal de vagas',ver:'v1 — genérico',date:dayKey(addDays(t,-28)),stage:1,closed:true,resp:'',notes:'Reprovado na conversa com RH: pediam inglês avançado.'},
    {id:uid(),co:'Polar Sistemas',role:'Desenvolvedor(a) Fullstack Pleno',jobId:'v10',src:'LinkedIn',ver:'v1 — genérico',date:dayKey(addDays(t,-25)),stage:0,closed:true,resp:'',notes:''},
    {id:uid(),co:'Trilho Mobilidade',role:'Desenvolvedor(a) React Native Júnior',jobId:'v36',src:'LinkedIn',ver:'v2 — foco React',date:dayKey(addDays(t,-6)),stage:1,closed:false,resp:dayKey(addDays(t,-3)),notes:'RH marcou conversa para sexta.'},
    {id:uid(),co:'Mandacaru Tech',role:'Desenvolvedor(a) Node.js Pleno',jobId:'v08',src:'Portal de vagas',ver:'v1 — genérico',date:dayKey(addDays(t,-22)),stage:0,closed:true,resp:'',notes:''},
    {id:uid(),co:'Orbitra Pagamentos',role:'Desenvolvedor(a) Frontend Júnior',jobId:'',src:'Site da empresa',ver:'v2 — foco React',date:dayKey(addDays(t,-2)),stage:0,closed:false,resp:'',notes:'Vaga de outro time; enviada pelo site.'}
  ].map(a => (a.stages = [], a));
  s.hack = {acessibilidade:{joined:dayKey(addDays(t,-8)),team:'Alex + Bia R.',repo:'',demo:'',desc:'',submitted:false}};
  s.saved = ['v02','v36'];
  s.plan = [{id:uid(),tech:'ts',label:'TypeScript',src:'Vaga: Frontend Pleno — React + TypeScript',done:false},{id:uid(),tech:'testing',label:'Jest / Playwright / Cypress',src:'Vaga: Frontend Pleno — React + TypeScript',done:false}];
  s.interviews = [{qid:'iq0',ans:'Sou o Alex, estudo desenvolvimento frontend há 8 meses...',score:3,date:dayKey(addDays(t,-5))}];
  s.cardReviews = 18; s.pomos = 6;
  s.guides = {curriculo:[true,true,false],linkedin:[true,false,false]};
  return s;
}
function load() {
  try { const raw = localStorage.getItem(KEY); if (raw) { const s = JSON.parse(raw); const b = blank(); return {...b, ...s, profile:{...b.profile, ...s.profile}, resume:{...b.resume, ...s.resume}}; } } catch (e) {}
  return seed();
}
SA.S = load();
SA.restore = raw => {
  const base = blank();
  if (!raw?.profile || !raw.done || raw.v !== base.v) throw Error('Backup inválido');
  for (const key of Object.keys(base)) {
    if (raw[key] === undefined || base[key] === null) continue;
    if (raw[key] === null || typeof raw[key] !== typeof base[key] || Array.isArray(base[key]) !== Array.isArray(raw[key])) throw Error('Formato inválido');
  }
  const s = {...base,...raw,profile:{...base.profile,...raw.profile},resume:{...base.resume,...raw.resume}};
  if (!Number.isFinite(s.xp) || s.xp<0 || typeof s.profile.name!=='string' ||
      !s.collections.every(c=>c && typeof c.id==='string' && typeof c.name==='string' && Array.isArray(c.ids) && c.ids.every(id=>SA.course(id))) ||
      !s.library.every(id=>SA.course(id)) || !s.recent.every(id=>SA.lesson(id)) ||
      !s.agenda.every(t=>t && typeof t.label==='string' && typeof t.date==='string') ||
      !Object.values(s.notes).every(v=>typeof v==='string')) throw Error('Dados inválidos');
  localStorage.setItem(KEY, JSON.stringify(s));
  SA.clearFocus?.(); SA.S = s;
};
let storageWarning = false;
SA.save = () => { try { localStorage.setItem(KEY, JSON.stringify(SA.S)); return true; } catch (e) { if (!storageWarning) SA.toast("Não foi possível salvar neste navegador. Baixe um backup pelo perfil."); storageWarning = true; return false; } };
SA.reset = (demo) => { SA.clearFocus?.(); SA.S = demo ? seed() : blank(); SA.save(); };

/* ---------- progresso, XP e atividade ---------- */
SA.log = (n = 1) => { const k = dayKey(); SA.S.act[k] = (SA.S.act[k] || 0) + n; };
SA.addXP = (n, why) => {
  const before = SA.levelOf(SA.S.xp).lv;
  SA.S.xp += n; SA.log(1); SA.save();
  const after = SA.levelOf(SA.S.xp);
  SA.toast(`+${n} XP${why ? ' · ' + why : ''}`, 'xp');
  if (after.lv > before) setTimeout(() => SA.toast(`Subiu de nível: ${after.name}`, 'lv'), 600);
  SA.checkBadges(); SA.paintChrome();
};
SA.streak = (s = SA.S) => {
  let d = new Date(); let n = 0;
  if (!s.act[dayKey(d)]) d = addDays(d, -1);
  while (s.act[dayKey(d)]) { n++; d = addDays(d, -1); }
  return n;
};
SA.weekMinutes = () => {
  const days = Array.from({length:7},(_,i) => dayKey(addDays(new Date(),-i)));
  const totals = {};
  for (const [id,ts] of Object.entries(SA.S.done)) {
    const key = dayKey(new Date(ts));
    totals[key] = (totals[key] || 0) + (SA.lesson(id)?.min || 0) * 3;
  }
  return days.reduce((sum,key) => sum + Math.max(totals[key] || 0, SA.S.focusMinutes[key] || 0), 0);
};
SA.courseProg = id => { const c = SA.course(id); if (!c) return 0; const d = c.lessons.filter(l => SA.S.done[l.id]).length; return d / c.lessons.length; };
SA.trackProg = id => { const t = SA.track(id); const ls = t.courses.flatMap(c => SA.course(c).lessons); return ls.filter(l => SA.S.done[l.id]).length / ls.length; };
SA.nextLesson = courseIds => { for (const c of courseIds) for (const l of SA.course(c).lessons) if (!SA.S.done[l.id]) return l; return null; };
SA.knows = id => { if ((SA.S.skills[id] || 0) >= 2) return true; const t = SA.tech(id); return !!(t && t.courses[0] && SA.course(t.courses[0]).tech === id && SA.courseProg(t.courses[0]) >= .8); };
SA.match = job => {
  const w = job.must.length*2 + job.nice.length; if (!w) return 0;
  const g = job.must.filter(SA.knows).length*2 + job.nice.filter(SA.knows).length;
  return Math.round(g / w * 100);
};
SA.certCode = (kind, ref) => 'SUDO-' + (hash((SA.S.profile.name||'aluno') + kind + ref + Date.now()) % 2176782336).toString(36).toUpperCase().padStart(6,'0');
SA.issueCerts = () => {
  const S = SA.S; const fresh = [];
  for (const c of SA.COURSES) if (SA.courseProg(c.id) === 1 && !S.certs.some(x => x.kind==='curso' && x.ref===c.id)) { const x = {id:uid(),kind:'curso',ref:c.id,date:dayKey(),code:SA.certCode('curso',c.id)}; S.certs.push(x); fresh.push(x); }
  for (const t of SA.TRACKS) if (SA.trackProg(t.id) === 1 && !S.certs.some(x => x.kind==='trilha' && x.ref===t.id)) { const x = {id:uid(),kind:'trilha',ref:t.id,date:dayKey(),code:SA.certCode('trilha',t.id)}; S.certs.push(x); fresh.push(x); }
  if (fresh.length) { SA.save(); fresh.forEach(x => { SA.addXP(x.kind==='trilha'?500:100, 'certificado emitido'); }); }
  return fresh;
};
SA.checkBadges = () => {
  const S = SA.S; S.badges = S.badges || {};
  for (const b of SA.BADGES) if (!S.badges[b.id] && b.test(S)) { S.badges[b.id] = dayKey(); SA.save(); setTimeout(() => SA.toast('Conquista: ' + b.t, 'badge'), 900); }
};

/* ---------- avatar ---------- */
SA.avatar = (p = SA.S.profile, size = 64) => {
  const acc = /^#[0-9a-f]{6}$/i.test(p.accent) ? p.accent : 'var(--acc)';
  if (SKIN === 'pro' && p.avatar?.style === 'pixel' && p.avatar.seed === 'alex' && SA.S.demo && p === SA.S.profile)
    return `<span class="avatar monogram" style="--size:${size}px" aria-label="Alex Rocha">AR</span>`;
  if (p.avatar?.style === 'initials') {
    const ini = (p.name || '?').split(/\s+/).map(w => w[0]).slice(0,2).join('').toUpperCase();
    return `<svg class="avatar" width="${size}" height="${size}" viewBox="0 0 64 64" role="img" aria-label="Avatar"><rect width="64" height="64" rx="12" fill="${acc}"/><text x="32" y="41" text-anchor="middle" font-size="24" font-weight="700" fill="var(--on-acc)" font-family="var(--fh)">${esc(ini)}</text></svg>`;
  }
  const r = rng(hash(p.avatar?.seed || p.name || 'x')); const cells = [];
  for (let y = 0; y < 8; y++) for (let x = 0; x < 4; x++) if (r() > .5) { cells.push(`<rect x="${x*7+4}" y="${y*7+4}" width="7" height="7"/>`, `<rect x="${(7-x)*7+4}" y="${y*7+4}" width="7" height="7"/>`); }
  return `<svg class="avatar" width="${size}" height="${size}" viewBox="0 0 64 64" role="img" aria-label="Avatar"><rect width="64" height="64" rx="12" fill="var(--panel2)"/><g fill="${acc}">${cells.join('')}</g></svg>`;
};

/* ---------- UI: toast, modal, componentes ---------- */
SA.toast = (msg, kind = '') => {
  let box = $('#toasts'); if (!box) return;
  const el = document.createElement('div'); el.className = 'toast ' + kind;
  el.innerHTML = (kind==='xp'?ico('zap'):kind==='badge'?ico('award'):kind==='lv'?ico('star'):ico('check')) + `<span>${esc(msg)}</span>`;
  box.append(el); setTimeout(() => el.classList.add('out'), 2600); setTimeout(() => el.remove(), 3100);
};
let returnFocus;
SA.modal = (html, opts = {}) => {
  if ($('#modal').hidden) returnFocus = document.activeElement;
  const m = $('#modal'); m.innerHTML = `<div class="modal-card ${opts.wide?'wide':''}" role="dialog" aria-modal="true">${opts.close===false?'':`<button class="modal-x btn-ghost" data-act="closeModal" aria-label="Fechar">${ico('x')}</button>`}${html}</div>`;
  m.querySelector('[role=dialog]').setAttribute('aria-label', m.querySelector('h2')?.textContent || 'Busca');
  m.hidden = false; setTimeout(() => (m.querySelector('[autofocus]') || m.querySelector('input,textarea,button'))?.focus(), 30);
};
SA.closeModal = () => { const m = $('#modal'); m.hidden = true; m.innerHTML = ''; if (returnFocus?.isConnected) returnFocus.focus({preventScroll:true}); returnFocus = null; };
SA.bar = (v, cls = '') => `<div class="bar ${cls}"><i style="width:${Math.max(0,Math.min(100,v))}%"></i></div>`;
SA.ring = (v, size = 44, label) => {
  const r = 18, c = 2*Math.PI*r, o = c*(1-v);
  return `<svg class="ring" width="${size}" height="${size}" viewBox="0 0 44 44"><circle cx="22" cy="22" r="${r}" class="ring-bg"/><circle cx="22" cy="22" r="${r}" class="ring-fg" stroke-dasharray="${c}" stroke-dashoffset="${o}"/><text x="22" y="26" text-anchor="middle">${label ?? Math.round(v*100) + '%'}</text></svg>`;
};
SA.ASSET = window.ASSET ?? 'assets/';
const MONO = {sql:'SQL', powerbi:'BI', excel:'XLS', security:'SEC', redes:'NET', llm:'LLM'};
const LOGOS = new Set(["ad","angular","aws","azure","cicd","cpp","csharp","dart","django","docker","dotnet","figma","flutter","gcp","git","go","html","java","jira","js","k8s","kafka","kotlin","linux","mongo","next","node","observ","pandas","php","postgres","postman","python","pytorch","react","redis","rn","rust","spark","spring","swift","terraform","testing","ts","unity","vue"]);
SA.logo = (id, cls = '') => { const t = SA.tech(id); return LOGOS.has(id) ? `<img class="logo ${cls}" src="${SA.ASSET}logos/${id}.svg" alt="" loading="lazy">` : `<span class="logo mono ${cls}" style="--c:${t ? t.color : '#888'}">${esc(MONO[id] || (t ? t.name : id).replace(/[^A-Za-z0-9+#]/g, '').slice(0, 3).toUpperCase())}</span>`; };
SA.photo = (key, cls = '') => `<img class="photo ${cls}" src="${SA.ASSET}img/${key}.jpg" alt="" loading="lazy">`;
SA.chip = (id, extra = '') => { const t = SA.tech(id); if (!t) return `<span class="chip">${esc(id)}</span>`; return `<a class="chip ${extra}" href="#tech-${t.id}" style="--c:${t.color}">${SA.logo(t.id, 'sm')}${esc(t.name)}</a>`; };
/* banners com foto no topo das seções principais */
SA.BANNER = {cursos:'b-cursos', trilhas:'b-trilhas', catalogo:'b-catalogo', areas:'b-areas', arena:'b-arena', quiz:'b-quiz', hackathons:'b-hackathons', flashcards:'b-flashcards', mercado:'b-mercado', empresas:'b-empresas', curriculo:'b-curriculo', candidaturas:'b-candidaturas', entrevista:'b-entrevista', certificados:'b-certificados', orientador:'b-orientador', plano:'b-plano', analisar:'b-analisar', carreira:'b-carreira', tour:'welcome'};
SA.head = (title, sub = '', actions = '') => { const img = SA.BANNER[SA.route().name];
  if (img) return `<header class="page-head banner-head">${SA.photo(img, 'bh-img')}<div class="bh-in"><div><h1>${esc(title)}</h1>${sub?`<p class="lead">${sub}</p>`:''}</div>${actions?`<div class="head-actions">${actions}</div>`:''}</div></header>`;
  return `<header class="page-head"><div><h1>${SKIN==='terminal'?'<span class="prompt">~/</span>':''}${esc(title)}</h1>${sub?`<p class="lead">${sub}</p>`:''}</div>${actions?`<div class="head-actions">${actions}</div>`:''}</header>`; };
const AREA_IMG = new Set(['backend','cloud','dados','devops','engdados','frontend','fullstack','gamedev','ia','mobile','produto','qa','seguranca','suporte','ux']);
SA.areaImg = (...ids) => ids.flat().find(a => AREA_IMG.has(a)) || 'estudo';
const CODE_POOL = ['frontend','fullstack','backend','b-cursos','b-catalogo','b-arena','b-quiz','b-analisar','estudo','b-orientador'];
SA.courseImg = c => ['todas','frontend','backend'].includes(c.area) ? CODE_POOL[SA.COURSES.indexOf(c) % CODE_POOL.length] : SA.areaImg(c.area, SA.tech(c.tech)?.areas || []);
SA.coverStrip = img => `<figure class="cover-strip">${SA.photo(img)}</figure>`;
SA.empty = (msg, cta = '') => `<div class="empty">${ico('terminal')}<p>${msg}</p>${cta}</div>`;
SA.lvl = c => `<span class="lvl lvl-${esc(c.level||'').normalize('NFD').replace(/[^a-z]/gi,'').toLowerCase()}">${esc(c.level)}</span>`;
SA.hours = c => Math.max(1, Math.round(c.lessons.reduce((s,l)=>s+l.min,0)*3/60)); /* leitura + exercícios + projeto ≈ 3x o tempo das aulas */

/* ---------- navegação ---------- */
SA.NAV = [
  ['Aprender',[['inicio','Início','home'],['trilhas','Trilhas de carreira','route'],['cursos','Cursos','book'],['catalogo','Linguagens e ferramentas','cube'],['areas','Áreas de atuação','compass'],['orientador','Orientador de carreira','target']]],
  ['Praticar',[['arena','Arena de código','code'],['quiz','Quiz','quiz'],['hackathons','Hackathons','trophy'],['flashcards','Flashcards','layers']]],
  ['Mercado e carreira',[['mercado','Radar do mercado','radar'],['analisar','Analisar uma vaga','scan'],['empresas','Empresas e stacks','building'],['plano','Meu plano de estudo','calendar'],['curriculo','Currículo','file'],['candidaturas','Candidaturas','kanban'],['carreira','Guia para conseguir vaga','map'],['entrevista','Simulador de entrevista','mic']]],
  ['Você',[['painel','Meu painel','chart'],['perfil','Perfil','user'],['certificados','Certificados','award'],['tour','Como funciona','play']]]
];
const PARENT = {trilha:'trilhas',curso:'cursos',aula:'cursos',tech:'catalogo',area:'areas',vaga:'mercado',quiz:'quiz',problema:'arena',hack:'hackathons',guia:'carreira',cert:'certificados'};
SA.pages = {};
SA.route = () => {
  let h;
  try { h = decodeURIComponent(location.hash.slice(1)) || 'inicio'; } catch { h = 'inicio'; }
  if (Object.hasOwn(SA.pages, h) && !h.endsWith('-')) return {name:h, param:''};
  const i = h.indexOf('-'); const pre = h.slice(0, i), param = h.slice(i+1);
  if (i > 0 && SA.pages[pre + '-']) return {name:pre + '-', param};
  return {name:'inicio', param:''};
};
SA.render = (keepScroll) => {
  const {name, param} = SA.route(); const main = $('#main');
  SA.stopPlayer?.();
  SA.prevRoute = SA.curRoute; SA.curRoute = name + param;
  const active = PARENT[name.replace(/-$/,'')] || name;
  $$('#nav a').forEach(a => {
    const current = a.dataset.r === active;
    a.classList.toggle('on', current);
    if (current) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    if (current && a.closest('details')) a.closest('details').open = true;
  });
  main.dataset.page = name;
  document.title = ($('#nav a.on span')?.textContent || 'Início') + ' · Sudo Academy';
  $$('#nav .nav-g').forEach(g => g.classList.toggle('on', !!g.querySelector('a.on')));
  try { SA.pages[name](main, param); }
  catch (e) { console.error(e); main.innerHTML = SA.empty('Algo deu errado ao abrir esta página: ' + esc(e.message), `<a class="btn" href="#inicio">Voltar ao início</a>`); }
  if (!keepScroll) { window.scrollTo(0, 0); main.focus({preventScroll:true}); }
  document.body.classList.remove('nav-open');
  SA.closeDrawer?.();
  SA.paintChrome();
};

/* ---------- casca ---------- */
SA.paintChrome = () => {
  const S = SA.S, L = SA.levelOf(S.xp);
  if (SA.decorateChrome) return SA.decorateChrome();
  const st = $('#chrome-stats'); if (!st) return;
  st.innerHTML = `<span class="stat" title="Sequência de dias estudando">${ico('flame')}<b>${SA.streak()}</b><small>dias</small></span>
    <span class="stat" title="Experiência">${ico('zap')}<b>${S.xp.toLocaleString('pt-BR')}</b><small>XP</small></span>
    <a class="me" href="#perfil" title="Seu perfil">${SA.avatar(S.profile, 34)}<span><b>${esc(S.profile.name || 'Visitante')}</b><small>Nv ${L.lv} · ${esc(L.name)}</small></span></a>`;
  const sb = $('#statusbar');
  if (sb) sb.innerHTML = `<span class="mode">${esc(SA.route().name.replace(/-$/,'').toUpperCase())}</span><span>${esc(S.profile.handle||'visitante')}@sudo</span><span class="grow"></span><span>nv ${L.lv} ${esc(L.name)}</span><span>${SA.bar(pct(S.xp-L.cur, L.next-L.cur))}</span><span>${S.xp - L.cur}/${L.next - L.cur} xp</span><span>${ico('flame')}${SA.streak()}d</span>`;
  if (S.profile.accent) document.documentElement.style.setProperty('--acc', S.profile.accent); else document.documentElement.style.removeProperty('--acc');
};
function shell() {
  const app = $('#app');
  if (SA.studyShell) { app.innerHTML = SA.studyShell(); return; }
  app.innerHTML = `
  <a class="skip" href="#main">Pular para o conteúdo</a>
  <header id="topbar">
    <button class="btn-ghost only-m" data-act="toggleNav" aria-label="Menu">${ico('menu')}</button>
    <a class="brand" href="#inicio" aria-label="sudo academy, início">${window.BRAND_MARK || ''}<span class="brand-name">sudo<em>academy</em></span></a>
    <button class="search-trigger" data-act="palette" aria-label="Buscar">${ico('search')}<span>Buscar aulas, tecnologias, vagas…</span><kbd>Ctrl K</kbd></button>
    <button class="btn-ghost pomo" data-act="pomo" title="Timer de foco 25 min">${ico('timer')}<span id="pomo-t">25:00</span></button>
    <div id="chrome-stats"></div>
  </header>
  <nav id="nav" aria-label="Seções">${SA.NAV.map(([g, items]) => `<div class="nav-g"><p>${g}</p><div class="nav-items">${items.map(([r,t,i]) => `<a href="#${r}" data-r="${r}">${ico(i)}<span>${t}</span></a>`).join('')}</div></div>`).join('')}
    ${SKIN==='pro'?'':`<div class="nav-foot"><a href="../index.html">${ico('refresh')}<span>Trocar versão visual</span></a></div>`}</nav>
  <main id="main" tabindex="-1"></main>
  <footer id="footer"><div><b>sudo academy</b><span>Trilhas, prática, mercado e carreira em TI, em um só lugar.</span></div>
    <div class="foot-links">${SA.NAV.flatMap(g => g[1]).slice(1,12).map(([r,t]) => `<a href="#${r}">${t}</a>`).join('')}</div>
    <small>Seu progresso fica salvo neste navegador. Vagas, empresas fictícias e faixas salariais são exemplos de referência.</small></footer>
  <div id="statusbar"></div>
  <div id="toasts" aria-live="polite"></div>
  <div id="modal" hidden></div>`;
}

/* ---------- paleta de comandos ---------- */
function paletteItems() {
  const it = [];
  SA.NAV.forEach(([g, items]) => items.forEach(([r,t,i]) => it.push({t, s:g, h:'#'+r, i})));
  SA.TRACKS.forEach(t => it.push({t:'Trilha: '+t.name, s:'Trilha', h:'#trilha-'+t.id, i:'route'}));
  SA.COURSES.forEach(c => it.push({t:c.title, s:'Curso', h:'#curso-'+c.id, i:'book'}));
  SA.LESSONS.forEach(l => it.push({t:l.t, s:'Aula · '+SA.course(l.course).title, h:'#aula-'+l.id, i:'play'}));
  SA.TECHS.forEach(t => it.push({t:t.name, s:SA.KINDS[t.kind], h:'#tech-'+t.id, i:'cube', k:t.alias.join(' ')}));
  SA.AREAS.forEach(a => it.push({t:a.name, s:'Área de atuação', h:'#area-'+a.id, i:'compass'}));
  SA.JOBS.forEach(j => it.push({t:j.role, s:'Vaga · '+j.co, h:'#vaga-'+j.id, i:'radar'}));
  SA.PROBLEMS.forEach(p => it.push({t:p.t, s:'Arena · '+p.diff, h:'#problema-'+p.id, i:'code'}));
  SA.GUIDES.forEach(g => it.push({t:g.t, s:'Guia de carreira', h:'#guia-'+g.id, i:'map'}));
  SA.HACKS.forEach(h => it.push({t:h.t, s:'Hackathon', h:'#hack-'+h.id, i:'trophy'}));
  SA.LESSONS.forEach(l => { if (SA.S.notes[l.id]?.trim()) it.push({t:l.t, s:'Anotação · '+SA.course(l.course).title, h:'#aula-'+l.id, i:'edit', k:SA.S.notes[l.id]}); });
  return it;
}
const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
SA.openPalette = () => {
  const all = paletteItems();
  SA.modal(`<div class="palette"><label class="pal-in">${ico('search')}<input id="pal-q" aria-label="Buscar na academia" autocomplete="off" placeholder="Digite: react, sql, vaga, currículo…" autofocus></label><div id="pal-r" role="listbox"></div><p class="pal-hint"><kbd>↑</kbd><kbd>↓</kbd> navegar · <kbd>Enter</kbd> abrir · <kbd>Esc</kbd> fechar</p></div>`);
  const q = $('#pal-q'), r = $('#pal-r'); let sel = 0, res = [];
  const draw = () => {
    const v = norm(q.value.trim());
    res = (v ? all.filter(x => {
      const words = norm(x.t + ' ' + x.s + ' ' + (x.k||''));
      return v.split(/\s+/).every(term => words.includes(term));
    }).sort((a,b) => Number(norm(b.t).startsWith(v)) - Number(norm(a.t).startsWith(v))) : all.slice(0, 18)).slice(0, 40);
    sel = Math.min(sel, Math.max(res.length-1, 0));
    r.innerHTML = res.length ? res.map((x,i) => `<a href="${x.h}" class="${i===sel?'on':''}" data-act="closeModal">${ico(x.i)}<span><b>${esc(x.t)}</b><small>${esc(x.s)}</small></span></a>`).join('') : `<p class="muted pad">Nada encontrado.</p>`;
    r.querySelector('.on')?.scrollIntoView({block:'nearest'});
  };
  q.addEventListener('input', () => { sel = 0; draw(); });
  q.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown') { sel = Math.max(0, Math.min(sel+1, res.length-1)); draw(); e.preventDefault(); }
    if (e.key === 'ArrowUp') { sel = Math.max(sel-1, 0); draw(); e.preventDefault(); }
    if (e.key === 'Enter' && res[sel]) { location.hash = res[sel].h; SA.closeModal(); }
  });
  draw();
};

/* ---------- timer de foco ---------- */
let pomo = null;
SA.togglePomo = () => {
  const el = $('#pomo-t'), btn = $('.pomo');
  if (pomo) { clearInterval(pomo.t); pomo = null; el.textContent = '25:00'; btn.classList.remove('run'); SA.toast('Timer de foco parado'); return; }
  const end = Date.now() + 25*60*1000; btn.classList.add('run');
  pomo = {t: setInterval(() => {
    const left = Math.max(0, end - Date.now()); el.textContent = `${pad(Math.floor(left/60000))}:${pad(Math.floor(left/1000)%60)}`;
    if (!left) { clearInterval(pomo.t); pomo = null; btn.classList.remove('run'); el.textContent = '25:00'; SA.S.pomos++; SA.addXP(15, 'sessão de foco concluída'); }
  }, 1000)};
  SA.toast('Foco ligado: 25 minutos');
};

/* ---------- ações globais (delegação) ---------- */
SA.act = {
  closeModal: () => SA.closeModal(),
  toggleNav: () => document.body.classList.toggle('nav-open'),
  palette: () => SA.openPalette(),
  pomo: () => SA.togglePomo(),
  copy: el => { navigator.clipboard?.writeText(el.dataset.text || $(el.dataset.from)?.innerText || '').then(() => SA.toast('Copiado'), () => SA.toast('Não foi possível copiar')); },
  go: el => { location.hash = el.dataset.h; }
};
document.addEventListener('click', e => {
  const el = e.target.closest('[data-act]'); if (!el) { if (e.target.id === 'modal') SA.closeModal(); return; }
  const fn = SA.act[el.dataset.act]; if (fn) { if (el.tagName === 'BUTTON' || el.dataset.prevent) e.preventDefault(); fn(el, e); }
});
document.addEventListener('keydown', e => {
  if (e.key === 'Tab' && !$('#modal').hidden) {
    const items = $$('#modal :is(button,a[href],input,textarea,select,[tabindex]):not([disabled]):not([tabindex="-1"])').filter(el => el.getClientRects().length);
    const first = items[0], last = items.at(-1);
    if (items.length && (!items.includes(document.activeElement) || document.activeElement === (e.shiftKey ? first : last))) {
      e.preventDefault(); (e.shiftKey ? last : first).focus();
    }
  }
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); SA.openPalette(); }
  else if (e.key === 'Escape' && !$('#modal').hidden) SA.closeModal();
  else if (e.key === '/' && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName) && $('#modal').hidden) { e.preventDefault(); SA.openPalette(); }
});

SA.boot = () => {
  shell();
  window.addEventListener('hashchange', () => { if (!$('#modal').hidden) SA.closeModal(); SA.render(); });
  SA.render();
  SA.initStudy?.();
  if (!SA.S.demo) SA.checkBadges();
  else {
    // Conquistas anteriores do perfil de exemplo já foram vistas.
    SA.S.badges ||= {};
    for (const b of SA.BADGES) if (b.test(SA.S)) SA.S.badges[b.id] ||= dayKey();
    SA.save();
  }
};
})();
