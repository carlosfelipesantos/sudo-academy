/* sudo academy — carreira: currículo + ATS, candidaturas + métricas, perfil, certificados */
(() => {
const {$, $$, esc, ico, pct, dayKey, fmtDate, parseDay, uid} = SA;
const P = SA.pages, A = SA.act;

/* ======================= CURRÍCULO ======================= */
const TPLS = [['ats','Clássico ATS','Uma coluna, leitura perfeita por robôs de triagem'],['moderno','Moderno','Barra lateral com contatos e habilidades'],['terminal','Terminal','Visual nerd, monoespaçado, para vagas de tech'],['compacto','Compacto','Denso, ideal para quem tem muita experiência']];
const VERBS = ['desenvolvi','criei','implementei','reduzi','aumentei','automatizei','construí','liderei','otimizei','migrei','projetei','entreguei','melhorei','integrei','resolvi','coordenei','mantive','configurei','documentei','treinei','analisei','publiquei','refatorei','organizei','atendi','apoiei','elaborei','conduzi','estruturei','escalei','monitorei'];
function blankCV() { return {name:'',title:'',email:'',phone:'',city:'',linkedin:'',github:'',site:'',summary:'',exp:[],edu:[],proj:[],skills:'',langs:'',certs:''}; }
function autoFill(d, force) {
  const S = SA.S, p = S.profile; d = d || blankCV();
  ['name','title','email','phone','city','linkedin','github','site'].forEach(k => { if (force || !d[k]) d[k] = p[k] || d[k]; });
  const sk = Object.entries(S.skills).filter(([,v]) => v >= 2).sort((a,b) => b[1]-a[1]).map(([id]) => SA.tech(id)?.name).filter(Boolean);
  if (force || !d.skills) d.skills = sk.join(', ');
  d.certs = S.certs.map(c => `${c.kind==='trilha'?'Trilha '+SA.track(c.ref).name:SA.course(c.ref).title} — sudo academy (${fmtDate(c.date).replace(/^\d+ de /,'')}) · código ${c.code}`).join('\n');
  const area = SA.track(p.goal);
  if (!d.summary) d.summary = `${p.title || 'Profissional de tecnologia'}${area ? ' com foco em ' + area.name : ''}. ${sk.length ? 'Conhecimentos em ' + sk.slice(0,6).join(', ') + '.' : ''} ${(p.bio||'').split('. ').slice(0,2).join('. ')}`.replace(/\s+/g,' ').trim();
  Object.entries(S.hack).filter(([,h]) => h.submitted).forEach(([id,h]) => { const hk = SA.HACKS.find(x => x.id===id); if (!d.proj.some(x => x.name===hk.t)) d.proj.push({name:hk.t + (h.team?' ('+h.team+')':''), link:h.repo||h.demo, desc:h.desc || hk.brief}); });
  SA.COURSES.filter(c => SA.courseProg(c.id)===1 && c.project).forEach(c => { const n = 'Projeto: ' + c.title; if (!d.proj.some(x => x.name===n) && d.proj.length < 4) d.proj.push({name:n, link:'', desc:c.project}); });
  if (S.demo && !d.exp.length) {
    d.exp = [{role:'Desenvolvedor Frontend (freelancer)',co:'Projetos independentes',period:'2026 — atual',bullets:'Desenvolvi o site de 3 pequenos comércios locais com HTML, CSS e JavaScript, com nota 95+ de acessibilidade no Lighthouse\nCriei um sistema de agendamento em React que reduziu ligações para a loja em cerca de 30%'},
             {role:'Atendente e operador de caixa',co:'Varejo de eletrônicos',period:'2022 — 2025',bullets:'Atendi em média 60 clientes por dia, com nota 4,8 de satisfação\nAutomatizei a planilha de controle de estoque da loja com fórmulas e macros, economizando 4 horas semanais'}];
    d.edu = [{course:'Análise e Desenvolvimento de Sistemas (em andamento)',inst:'Faculdade de tecnologia',period:'2025 — 2027'}];
    d.langs = 'Português nativo · Inglês intermediário (leitura técnica)';
  }
  return d;
}
SA.analyzeCV = (d, tpl, job) => {
  const items = []; let score = 0;
  const add = (pts, max, ok, t, tip) => { score += pts; items.push({pts, max, ok, t, tip}); };
  const contact = ['email','phone','city'].filter(k => d[k]).length + (d.linkedin || d.github ? 1 : 0);
  add(contact/4*15, 15, contact===4, 'Contato completo', contact===4 ? 'Email, telefone, cidade e links presentes.' : 'Inclua email, telefone, cidade e LinkedIn ou GitHub.');
  const sw = d.summary.split(/\s+/).filter(Boolean).length;
  add(sw>=30&&sw<=110?10:sw?5:0, 10, sw>=30&&sw<=110, 'Resumo profissional', sw ? `${sw} palavras. ${sw<30?'Muito curto: diga cargo-alvo, stack e um resultado.':sw>110?'Longo demais: recrutadores leem em segundos.':'Bom tamanho.'}` : 'Escreva 2 a 4 frases com cargo-alvo, stack e diferencial.');
  const blocks = d.exp.length + d.proj.length;
  add(Math.min(blocks,3)/3*15, 15, blocks>=3, 'Experiência e projetos', blocks>=3 ? `${d.exp.length} experiências e ${d.proj.length} projetos.` : 'Sem experiência formal? Projetos contam: inclua pelo menos 3 itens entre experiências e projetos.');
  const bullets = d.exp.flatMap(e => e.bullets.split('\n')).concat(d.proj.map(p => p.desc)).map(s => s.trim()).filter(Boolean);
  const verb = bullets.filter(b => VERBS.includes(SA.norm(b.split(/\s+/)[0]).replace(/[^a-z]/g,'') ) || VERBS.some(v => SA.norm(b).startsWith(SA.norm(v)))).length;
  add(bullets.length ? verb/bullets.length*10 : 0, 10, bullets.length && verb/bullets.length >= .6, 'Verbos de ação', bullets.length ? `${verb} de ${bullets.length} frases começam com verbo de ação (desenvolvi, reduzi, automatizei…).` : 'Descreva o que você fez começando por verbos de ação.');
  const quant = bullets.filter(b => /\d/.test(b)).length;
  add(bullets.length ? Math.min(1, quant/bullets.length/.5)*15 : 0, 15, bullets.length && quant/bullets.length >= .5, 'Resultados com números', bullets.length ? `${quant} de ${bullets.length} frases têm número (%, tempo, volume). Meta: metade.` : 'Mostre impacto com números: "reduzi em 30%", "60 atendimentos/dia".');
  const text = SA.norm([d.title, d.summary, d.skills, d.certs, ...d.exp.map(e => e.role+' '+e.bullets), ...d.proj.map(p => p.name+' '+p.desc)].join(' '));
  let missing = [];
  const reqs = job ? [...job.must.map(t => [t,2]), ...job.nice.map(t => [t,1])] : (SA.area(SA.track(SA.S.profile.goal)?.area)?.core || ['git']).map(t => [t,1]);
  let got = 0, tot = 0;
  reqs.forEach(([t,w]) => { tot += w; const tc = SA.tech(t); const hit = [tc.name, ...tc.alias].some(a => { const al = SA.norm(a).replace(/[.*+?^${}()|[\]\\]/g,'\\$&'); return new RegExp('(^|[^a-z0-9#+])' + al + '(?=$|[^a-z0-9#+])').test(text); }); if (hit) got += w; else missing.push(t); });
  add(tot ? got/tot*25 : 25, 25, !missing.length, job ? 'Palavras-chave da vaga' : 'Palavras-chave da sua área', missing.length ? `Faltam ${missing.length}: só inclua o que você realmente sabe; o resto vira plano de estudo.` : 'Todas as palavras-chave aparecem.');
  const words = text.split(/\s+/).length;
  add(words>=200&&words<=700?5:2, 5, words>=200&&words<=700, 'Tamanho', `${words} palavras. ${words<200?'Pouco conteúdo.':words>700?'Provavelmente passa de uma página.':'Cabe em uma página.'}`);
  add(tpl==='moderno'?2:5, 5, tpl!=='moderno', 'Formato legível por ATS', tpl==='moderno' ? 'Layouts com coluna lateral podem embaralhar a leitura de alguns ATS. Para envio em portais, prefira o Clássico ATS.' : 'Uma coluna e títulos padrão.');
  return {score: Math.round(score), items, missing};
};
const field = (id, label, v, type = 'text', ph = '') => `<label>${label}<input id="${id}" data-cv="${id.slice(3)}" type="${type}" value="${esc(v||'')}" placeholder="${esc(ph)}"></label>`;
function cvPaper(d, tpl) {
  const links = [d.email, d.phone, d.city, d.linkedin, d.github, d.site].filter(Boolean);
  const sec = (t, body) => body ? `<section><h3>${t}</h3>${body}</section>` : '';
  const exp = d.exp.map(e => `<div class="cv-item"><div class="cv-row"><b>${esc(e.role)}</b><span>${esc(e.period)}</span></div><i>${esc(e.co)}</i><ul>${e.bullets.split('\n').filter(Boolean).map(b => `<li>${esc(b)}</li>`).join('')}</ul></div>`).join('');
  const proj = d.proj.map(p => `<div class="cv-item"><div class="cv-row"><b>${esc(p.name)}</b>${p.link?`<span>${esc(p.link)}</span>`:''}</div><p>${esc(p.desc)}</p></div>`).join('');
  const edu = d.edu.map(e => `<div class="cv-item"><div class="cv-row"><b>${esc(e.course)}</b><span>${esc(e.period)}</span></div><i>${esc(e.inst)}</i></div>`).join('');
  const certs = d.certs ? `<ul>${d.certs.split('\n').filter(Boolean).map(c => `<li>${esc(c)}</li>`).join('')}</ul>` : '';
  if (tpl === 'moderno') return `<div class="cv cv-moderno"><aside><h1>${esc(d.name)}</h1><p class="cv-title">${esc(d.title)}</p><h3>Contato</h3>${links.map(l => `<p>${esc(l)}</p>`).join('')}${d.skills?`<h3>Habilidades</h3><p>${esc(d.skills)}</p>`:''}${d.langs?`<h3>Idiomas</h3><p>${esc(d.langs)}</p>`:''}</aside>
    <div class="cv-main">${sec('Resumo', d.summary?`<p>${esc(d.summary)}</p>`:'')}${sec('Experiência', exp)}${sec('Projetos', proj)}${sec('Formação', edu)}${sec('Certificados', certs)}</div></div>`;
  return `<div class="cv cv-${tpl}"><header><h1>${tpl==='terminal'?'> ':''}${esc(d.name)}</h1><p class="cv-title">${esc(d.title)}</p><p class="cv-links">${links.map(esc).join(' · ')}</p></header>
   ${sec(tpl==='terminal'?'## resumo':'Resumo', d.summary?`<p>${esc(d.summary)}</p>`:'')}${sec(tpl==='terminal'?'## stack':'Habilidades', d.skills?`<p>${esc(d.skills)}</p>`:'')}${sec(tpl==='terminal'?'## experiência':'Experiência', exp)}${sec(tpl==='terminal'?'## projetos':'Projetos', proj)}${sec(tpl==='terminal'?'## formação':'Formação', edu)}${sec(tpl==='terminal'?'## certificados':'Certificados', certs)}${sec(tpl==='terminal'?'## idiomas':'Idiomas', d.langs?`<p>${esc(d.langs)}</p>`:'')}</div>`;
}
SA.cvText = d => [d.name, d.title, [d.email,d.phone,d.city,d.linkedin,d.github,d.site].filter(Boolean).join(' | '), '', 'RESUMO', d.summary, '', 'HABILIDADES', d.skills, '', 'EXPERIÊNCIA',
  ...d.exp.flatMap(e => [`${e.role} — ${e.co} (${e.period})`, ...e.bullets.split('\n').filter(Boolean).map(b => '- ' + b), '']), 'PROJETOS', ...d.proj.flatMap(p => [`${p.name}${p.link?' — '+p.link:''}`, p.desc, '']),
  'FORMAÇÃO', ...d.edu.map(e => `${e.course} — ${e.inst} (${e.period})`), '', 'CERTIFICADOS', d.certs, '', 'IDIOMAS', d.langs].join('\n');

P.curriculo = main => {
  const S = SA.S, R = S.resume;
  if (!R.data) { R.data = autoFill(null); SA.save(); }
  const d = R.data, job = SA.job(R.target);
  main.innerHTML = SA.head('Currículo', 'Templates prontos, preenchimento automático com o que você conquistou na plataforma e análise de compatibilidade com a vaga-alvo, como um robô de triagem (ATS) faria.',
    `<button class="btn" data-act="cvAuto">${ico('zap')}Preencher automaticamente</button>`) +
  `<div class="tpl-pick" role="radiogroup" aria-label="Template">${TPLS.map(([id,n,dsc]) => `<button role="radio" aria-checked="${R.tpl===id}" class="${R.tpl===id?'on':''}" data-act="cvTpl" data-v="${id}"><span class="tpl-thumb t-${id}"><i></i><i></i><i></i><i></i></span><b>${n}</b><small>${dsc}</small></button>`).join('')}</div>
  <div class="cv-layout">
   <section class="cv-form card"><form id="cv-f" class="form" autocomplete="on">
    <h2>${ico('target')}Vaga-alvo</h2>
    <label>Comparar com<select id="cv-target"><option value="">Minha área (${esc(SA.track(S.profile.goal)?.name || 'defina no perfil')})</option>${SA.JOBS.map(j => `<option value="${j.id}" ${R.target===j.id?'selected':''}>${esc(j.role)} · ${esc(j.co)}</option>`).join('')}</select></label>
    <h2>${ico('user')}Dados</h2><div class="grid-form">
     ${field('cv-name','Nome',d.name)}${field('cv-title','Cargo-alvo',d.title,'text','Ex.: Desenvolvedora Backend Júnior')}${field('cv-email','Email',d.email,'email')}${field('cv-phone','Telefone',d.phone,'tel')}${field('cv-city','Cidade',d.city)}${field('cv-linkedin','LinkedIn',d.linkedin)}${field('cv-github','GitHub',d.github)}${field('cv-site','Portfólio',d.site)}</div>
    <label>Resumo profissional<textarea id="cv-summary" data-cv="summary" rows="4">${esc(d.summary)}</textarea></label>
    <label>Habilidades (separe por vírgula)<textarea id="cv-skills" data-cv="skills" rows="2">${esc(d.skills)}</textarea></label>
    <h2 class="row between">${ico('kanban')}Experiência<button type="button" class="btn-ghost sm" data-act="cvAdd" data-k="exp">${ico('plus')}Adicionar</button></h2>
    ${d.exp.map((e,i) => `<fieldset class="cv-block"><div class="grid-form"><label>Cargo<input data-arr="exp" data-i="${i}" data-f="role" value="${esc(e.role)}"></label><label>Empresa<input data-arr="exp" data-i="${i}" data-f="co" value="${esc(e.co)}"></label><label>Período<input data-arr="exp" data-i="${i}" data-f="period" value="${esc(e.period)}"></label></div>
      <label>Realizações (uma por linha, comece com verbo e use números)<textarea rows="3" data-arr="exp" data-i="${i}" data-f="bullets">${esc(e.bullets)}</textarea></label><button type="button" class="btn-ghost sm" data-act="cvDel" data-k="exp" data-i="${i}">${ico('trash')}Remover</button></fieldset>`).join('') || '<p class="muted">Sem experiência formal? Tudo bem: capriche em projetos.</p>'}
    <h2 class="row between">${ico('flag')}Projetos<button type="button" class="btn-ghost sm" data-act="cvAdd" data-k="proj">${ico('plus')}Adicionar</button></h2>
    ${d.proj.map((p,i) => `<fieldset class="cv-block"><div class="grid-form"><label>Nome<input data-arr="proj" data-i="${i}" data-f="name" value="${esc(p.name)}"></label><label>Link<input data-arr="proj" data-i="${i}" data-f="link" value="${esc(p.link)}"></label></div>
      <label>Descrição e resultado<textarea rows="2" data-arr="proj" data-i="${i}" data-f="desc">${esc(p.desc)}</textarea></label><button type="button" class="btn-ghost sm" data-act="cvDel" data-k="proj" data-i="${i}">${ico('trash')}Remover</button></fieldset>`).join('')}
    <h2 class="row between">${ico('book')}Formação<button type="button" class="btn-ghost sm" data-act="cvAdd" data-k="edu">${ico('plus')}Adicionar</button></h2>
    ${d.edu.map((e,i) => `<fieldset class="cv-block"><div class="grid-form"><label>Curso<input data-arr="edu" data-i="${i}" data-f="course" value="${esc(e.course)}"></label><label>Instituição<input data-arr="edu" data-i="${i}" data-f="inst" value="${esc(e.inst)}"></label><label>Período<input data-arr="edu" data-i="${i}" data-f="period" value="${esc(e.period)}"></label></div><button type="button" class="btn-ghost sm" data-act="cvDel" data-k="edu" data-i="${i}">${ico('trash')}Remover</button></fieldset>`).join('')}
    <label>Certificados (preenchido pela plataforma; edite à vontade)<textarea id="cv-certs" data-cv="certs" rows="3">${esc(d.certs)}</textarea></label>
    <label>Idiomas<input id="cv-langs" data-cv="langs" value="${esc(d.langs)}"></label>
   </form></section>
   <section class="cv-right"><div class="card ats" id="ats"></div>
    <div class="paper-wrap"><div class="paper-tools"><button class="btn-ghost sm" data-act="cvPrint">${ico('print')}Imprimir / PDF</button><button class="btn-ghost sm" data-act="cvCopy">${ico('copy')}Copiar texto</button><button class="btn-ghost sm" data-act="cvVersion">${ico('star')}Salvar versão</button></div>
    <div id="paper" class="paper"></div></div></section>
  </div>`;
  const paint = () => {
    $('#paper').innerHTML = cvPaper(d, R.tpl);
    const a = SA.analyzeCV(d, R.tpl, SA.job(R.target)); S.resumeScore = a.score; SA.save();
    $('#ats').innerHTML = `<header><h2>${ico('scan')}Análise ATS ${R.target?'· '+esc(SA.job(R.target).role):''}</h2>${SA.ring(a.score/100, 72, a.score)}</header>
     <ul class="ats-list">${a.items.map(x => `<li class="${x.ok?'ok':x.pts/x.max>=.5?'mid':'no'}"><span class="ats-ico">${ico(x.ok?'check':x.pts/x.max>=.5?'bulb':'x')}</span><div><b>${esc(x.t)} <small>${Math.round(x.pts)}/${x.max}</small></b><p>${esc(x.tip)}</p></div></li>`).join('')}</ul>
     ${a.missing.length ? `<div class="ats-miss"><b>Palavras-chave ausentes</b><div class="chips">${a.missing.map(t => SA.chip(t)).join('')}</div><button class="btn-ghost sm" data-act="planAll" data-ids="${a.missing.join(',')}" data-src="Currículo: palavras-chave ausentes">${ico('calendar')}Estudar as que faltam</button></div>` : ''}`;
    SA.checkBadges();
  };
  paint();
  let t;
  $('#cv-f').addEventListener('input', e => {
    const el = e.target;
    if (el.dataset.cv) d[el.dataset.cv] = el.value;
    else if (el.dataset.arr) d[el.dataset.arr][+el.dataset.i][el.dataset.f] = el.value;
    clearTimeout(t); t = setTimeout(paint, 250);
  });
  $('#cv-target').addEventListener('change', e => { R.target = e.target.value; SA.save(); paint(); });
};
A.cvTpl = el => { SA.S.resume.tpl = el.dataset.v; SA.save(); SA.render(true); };
A.cvAuto = () => { SA.S.resume.data = autoFill(SA.S.resume.data, true); SA.save(); SA.toast('Preenchido com perfil, habilidades, certificados e projetos'); SA.render(true); };
A.cvAdd = el => { const d = SA.S.resume.data; const k = el.dataset.k; d[k].push(k==='exp'?{role:'',co:'',period:'',bullets:''}:k==='proj'?{name:'',link:'',desc:''}:{course:'',inst:'',period:''}); SA.save(); SA.render(true); };
A.cvDel = el => { SA.S.resume.data[el.dataset.k].splice(+el.dataset.i, 1); SA.save(); SA.render(true); };
A.cvCopy = () => { navigator.clipboard?.writeText(SA.cvText(SA.S.resume.data)).then(() => SA.toast('Texto do currículo copiado'), () => SA.toast('Não foi possível copiar')); };
A.cvPrint = () => { document.body.classList.add('print-cv'); const done = () => document.body.classList.remove('print-cv'); window.addEventListener('afterprint', done, {once:true}); try { window.print(); } catch (e) { SA.toast('Impressão bloqueada aqui. Abra a versão local ou use Copiar texto.'); } setTimeout(done, 1500); };
A.cvVersion = () => {
  SA.modal(`<h2>Salvar versão do currículo</h2><p class="muted">Dê um nome para comparar o desempenho de cada versão em Candidaturas.</p><form id="vf" class="form"><label>Nome da versão<input id="vn" required autofocus placeholder="Ex.: v3 — foco em backend"></label><div class="row gap"><button class="btn">Salvar</button></div></form>`);
  $('#vf').addEventListener('submit', e => { e.preventDefault(); const S = SA.S; S.resumeVersions = S.resumeVersions || []; S.resumeVersions.push({name:$('#vn').value.trim(), date:dayKey(), score:S.resumeScore, tpl:S.resume.tpl, target:S.resume.target, data:JSON.parse(JSON.stringify(S.resume.data))}); SA.save(); SA.closeModal(); SA.toast('Versão salva'); });
};

/* ======================= CANDIDATURAS ======================= */
const STG = ['Enviada','Conversa com RH','Etapa técnica','Entrevista final','Oferta'];
const DIAG = [
  ['Triagem de currículo', 'A maioria das candidaturas não recebe resposta. Ajuste o currículo para cada vaga (palavras-chave), mire vagas com compatibilidade acima de 60% e use indicações.', '#curriculo', 'Abrir currículo'],
  ['Conversa com RH', 'Você passa na triagem mas cai no RH. Treine o "fale sobre você", alinhe pretensão salarial e pesquise a empresa antes.', '#entrevista', 'Treinar entrevista'],
  ['Etapa técnica', 'O gargalo é técnico. Pratique problemas na Arena com cronômetro e revise os fundamentos da stack da vaga.', '#arena', 'Ir para a Arena'],
  ['Entrevista final', 'Você chega longe e cai no fim. Prepare histórias STAR e perguntas para a liderança.', '#guia-comportamental', 'Guia STAR']
];
P.candidaturas = main => {
  const S = SA.S, apps = S.apps;
  const n = apps.length, reached = i => apps.filter(a => a.stage >= i).length;
  const resp = apps.filter(a => a.resp && a.stage >= 1);
  const avgDays = resp.length ? Math.round(resp.reduce((s,a) => s + (parseDay(a.resp) - parseDay(a.date))/864e5, 0) / resp.length) : null;
  const decided = apps.filter(a => a.closed || a.stage >= 1);
  let worst = -1, wv = 2;
  for (let i = 0; i < 4; i++) { const base = apps.filter(a => a.stage >= i && (a.closed || a.stage > i)).length; if (base >= 2) { const conv = reached(i+1) / base; if (conv < wv) { wv = conv; worst = i; } } }
  const group = key => { const g = {}; apps.forEach(a => { const k = a[key] || 'Não informado'; (g[k] = g[k] || []).push(a); }); return Object.entries(g).map(([k, xs]) => [k, xs.length, pct(xs.filter(a => a.stage >= 1).length, xs.length)]).sort((a,b) => b[2]-a[2]); };
  main.innerHTML = SA.head('Candidaturas', 'Registre cada candidatura e acompanhe as métricas que mostram onde você está perdendo vagas: taxa de resposta, funil por etapa, desempenho por canal e por versão de currículo.', `<button class="btn" data-act="appNew">${ico('plus')}Nova candidatura</button>`) +
  (n ? `<section class="kpis">
    <div class="kpi"><small>Candidaturas</small><b>${n}</b><em>${apps.filter(a => !a.closed).length} em andamento</em></div>
    <div class="kpi"><small>Taxa de resposta</small><b>${pct(reached(1), n)}%</b>${SA.bar(pct(reached(1), n))}<em>receberam retorno positivo</em></div>
    <div class="kpi"><small>Chegaram à etapa técnica</small><b>${pct(reached(2), n)}%</b><em>${reached(2)} candidaturas</em></div>
    <div class="kpi"><small>Tempo até a resposta</small><b>${avgDays ?? '—'}<span>${avgDays !== null ? ' dias' : ''}</span></b><em>média entre envio e primeiro retorno</em></div>
  </section>
  <div class="grid-2">
    <section class="card"><h2>${ico('chart')}Funil</h2><div class="funnel">${STG.map((s,i) => `<div class="fn-row"><span>${s}</span><div class="fn-bar"><i style="width:${Math.max(2, pct(reached(i), n))}%"></i><b>${reached(i)}</b></div><small>${i ? pct(reached(i), reached(i-1)) + '% da anterior' : '100%'}</small></div>`).join('')}</div></section>
    <section class="card diag"><h2>${ico('target')}Diagnóstico</h2>${worst >= 0 && decided.length >= 3 ? `<p class="kicker">Seu maior gargalo</p><h3>${DIAG[worst][0]}</h3><p>${DIAG[worst][1]}</p><a class="btn sm" href="${DIAG[worst][2]}">${DIAG[worst][3]}</a>` : '<p class="muted">Registre pelo menos 3 candidaturas com desfecho para ver o diagnóstico.</p>'}
    <div class="grid-2 mt"><div><h3 class="sub">Por canal</h3><table class="mini"><thead><tr><th>Canal</th><th>Qtd</th><th>Resposta</th></tr></thead><tbody>${group('src').map(([k,c,r]) => `<tr><td>${esc(k)}</td><td>${c}</td><td>${r}%</td></tr>`).join('')}</tbody></table></div>
    <div><h3 class="sub">Por versão do currículo</h3><table class="mini"><thead><tr><th>Versão</th><th>Qtd</th><th>Resposta</th></tr></thead><tbody>${group('ver').map(([k,c,r]) => `<tr><td>${esc(k)}</td><td>${c}</td><td>${r}%</td></tr>`).join('')}</tbody></table></div></div></section>
  </div>
  <section class="kanban" aria-label="Quadro de candidaturas">${[...STG.map((s,i) => [s, apps.filter(a => !a.closed && a.stage===i), i]), ['Encerradas', apps.filter(a => a.closed), 'x']].map(([s, xs, i]) => `
    <div class="col" data-drop="${i}"><header><b>${s}</b><span>${xs.length}</span></header>
    ${xs.map(a => `<article class="kcard" draggable="true" data-id="${a.id}"><b>${esc(a.co)}</b><span>${esc(a.role)}</span><small class="muted">${fmtDate(a.date)} · ${esc(a.src||'')}</small>${a.closed?`<small class="tag">parou em: ${STG[a.stage]}</small>`:''}
      <div class="k-act">${!a.closed && a.stage>0?`<button class="btn-ghost sm" data-act="appMove" data-id="${a.id}" data-d="-1" aria-label="Voltar etapa">${ico('left')}</button>`:''}${!a.closed && a.stage<4?`<button class="btn-ghost sm" data-act="appMove" data-id="${a.id}" data-d="1" aria-label="Avançar etapa">${ico('right')}</button>`:''}
      <button class="btn-ghost sm" data-act="appClose" data-id="${a.id}" title="${a.closed?'Reabrir':'Encerrar'}">${ico(a.closed?'refresh':'x')}</button><button class="btn-ghost sm" data-act="appEdit" data-id="${a.id}" aria-label="Editar">${ico('edit')}</button></div></article>`).join('')}</div>`).join('')}</section>
  <p class="note">Arraste os cartões entre colunas ou use as setas. "Encerrar" guarda a etapa em que o processo parou, para o funil.</p>`
  : `<div class="card">${SA.empty('Nenhuma candidatura registrada ainda. Registre cada envio para descobrir onde ajustar sua estratégia.', `<button class="btn" data-act="appNew">${ico('plus')}Registrar a primeira</button>`)}</div>`);
  $$('.kcard').forEach(c => c.addEventListener('dragstart', e => e.dataTransfer.setData('text/plain', c.dataset.id)));
  $$('.col').forEach(col => {
    col.addEventListener('dragover', e => { e.preventDefault(); col.classList.add('over'); });
    col.addEventListener('dragleave', () => col.classList.remove('over'));
    col.addEventListener('drop', e => { e.preventDefault(); const a = S.apps.find(x => x.id === e.dataTransfer.getData('text/plain')); if (!a) return; const d = col.dataset.drop;
      if (d === 'x') a.closed = true; else { a.closed = false; setStage(a, +d); } SA.save(); SA.render(true); });
  });
};
function setStage(a, s) { if (s >= 1 && !a.resp) a.resp = dayKey(); a.stage = s; }
A.appMove = el => { const a = SA.S.apps.find(x => x.id===el.dataset.id); setStage(a, Math.max(0, Math.min(4, a.stage + +el.dataset.d))); SA.save(); if (a.stage===4) SA.toast('Oferta! Veja o guia de negociação.', 'badge'); SA.render(true); };
A.appClose = el => { const a = SA.S.apps.find(x => x.id===el.dataset.id); a.closed = !a.closed; SA.save(); SA.render(true); };
function appForm(a) {
  const vers = [...new Set([...(SA.S.resumeVersions||[]).map(v => v.name), ...SA.S.apps.map(x => x.ver).filter(Boolean)])];
  SA.modal(`<h2>${a ? 'Editar candidatura' : 'Nova candidatura'}</h2><form id="af" class="form"><div class="grid-form">
    <label>Empresa<input id="af-co" required value="${esc(a?.co||'')}" autofocus></label><label>Cargo<input id="af-role" required value="${esc(a?.role||'')}"></label>
    <label>Canal<input id="af-src" list="af-srcs" value="${esc(a?.src||'')}" placeholder="LinkedIn, indicação…"><datalist id="af-srcs">${['LinkedIn','Indicação','Portal de vagas','Site da empresa','Comunidade','Recrutador me chamou'].map(x => `<option value="${x}">`).join('')}</datalist></label>
    <label>Versão do currículo<input id="af-ver" list="af-vers" value="${esc(a?.ver||'')}"><datalist id="af-vers">${vers.map(v => `<option value="${esc(v)}">`).join('')}</datalist></label>
    <label>Data de envio<input id="af-date" type="date" value="${esc(a?.date||dayKey())}"></label>
    <label>Etapa<select id="af-stage">${STG.map((s,i) => `<option value="${i}" ${a?.stage===i?'selected':''}>${s}</option>`).join('')}</select></label></div>
    <label>Anotações<textarea id="af-notes" rows="3">${esc(a?.notes||'')}</textarea></label>
    <div class="row gap"><button class="btn">Salvar</button>${a?`<button type="button" class="btn-ghost danger" data-act="appDel" data-id="${a.id}">${ico('trash')}Excluir</button>`:''}</div></form>`);
  $('#af').addEventListener('submit', e => {
    e.preventDefault(); const isNew = !a; a = a || {id:uid(), jobId:'', closed:false, resp:''};
    Object.assign(a, {co:$('#af-co').value.trim(), role:$('#af-role').value.trim(), src:$('#af-src').value.trim(), ver:$('#af-ver').value.trim(), date:$('#af-date').value || dayKey()});
    const st = +$('#af-stage').value; a.stage = a.stage ?? 0; setStage(a, st); a.notes = $('#af-notes').value;
    if (isNew) { SA.S.apps.push(a); SA.addXP(5, 'candidatura registrada'); } else SA.save();
    SA.closeModal(); SA.render(true);
  });
}
A.appNew = () => appForm(null);
A.appEdit = el => appForm(SA.S.apps.find(x => x.id===el.dataset.id));
A.appDel = el => { SA.S.apps = SA.S.apps.filter(x => x.id!==el.dataset.id); SA.save(); SA.closeModal(); SA.render(true); };

/* ======================= PERFIL ======================= */
const ACCENTS = ['', '#ff6b4a', '#5ce1b0', '#7cc7ff', '#ffc857', '#b48cff', '#ff5dab', '#2ead33', '#e8251a'];
const COVERS = [['placa','Placa'],['rede','Rede'],['codigo','Código'],['time','Time'],['circuito','Circuito'],['grade','Grade'],['matriz','Matriz'],['ondas','Ondas']];
P.perfil = main => {
  const S = SA.S, p = S.profile, L = SA.levelOf(S.xp);
  const weeks = 26, end = new Date(); const startD = SA.addDays(end, -(weeks*7 - 1) - end.getDay());
  const cells = []; for (let i = 0; i < weeks*7; i++) { const d = SA.addDays(startD, i); if (d > end) break; const v = S.act[dayKey(d)] || 0; cells.push(`<i class="h${v===0?0:v<2?1:v<4?2:v<6?3:4}" title="${fmtDate(dayKey(d))}: ${v} atividade${v===1?'':'s'}"></i>`); }
  const active = Object.values(S.act).filter(Boolean).length;
  const skills = Object.entries(S.skills).filter(([,v]) => v > 0).sort((a,b) => b[1]-a[1]);
  main.innerHTML = `<section class="profile-card cover-${esc(p.cover)}">
    <div class="pc-cover"></div>
    <div class="pc-body">${SA.avatar(p, 112)}<div class="pc-id"><h1>${esc(p.name || 'Visitante')}</h1><p>${esc(p.title || 'Defina seu título abaixo')}</p>
      <p class="muted">${[p.city, p.handle && '@'+p.handle].filter(Boolean).map(esc).join(' · ')}</p>${p.openToWork?'<span class="otw">Aberto a oportunidades</span>':''}</div>
      <div class="pc-stats"><div><b>${L.lv}</b><small>${esc(L.name)}</small></div><div><b>${S.xp}</b><small>XP</small></div><div><b>${Object.keys(S.done).length}</b><small>aulas</small></div><div><b>${Object.keys(S.solved).length}</b><small>problemas</small></div><div><b>${S.certs.length}</b><small>certificados</small></div></div></div>
    ${p.bio?`<p class="pc-bio">${esc(p.bio)}</p>`:''}
    <div class="pc-links">${[['github','GitHub'],['linkedin','LinkedIn'],['site','Portfólio']].filter(([k]) => p[k]).map(([k,n]) => `<a href="https://${esc(p[k].replace(/^https?:\/\//,''))}" target="_blank" rel="noopener">${ico('ext')}${n}</a>`).join('')}</div>
    ${skills.length?`<div class="chips">${skills.map(([id,v]) => `<a class="chip" href="#tech-${id}" style="--c:${SA.tech(id)?.color}">${SA.logo(id,'sm')}${esc(SA.tech(id)?.name)} <small>${v}/5</small></a>`).join('')}</div>`:''}
  </section>
  <section class="card"><header><h2>${ico('calendar')}Atividade</h2><span class="muted">${active} dias com estudo · sequência atual ${SA.streak()} dias</span></header><div class="heat" style="--w:${weeks}">${cells.join('')}</div></section>
  <section class="card"><h2>${ico('award')}Conquistas</h2><div class="badges">${SA.BADGES.map(b => SA.badgeHTML(b, !(S.badges||{})[b.id])).join('')}</div></section>
  <div class="grid-2">
  <section class="card"><h2>${ico('edit')}Editar perfil</h2><form id="pf" class="form">
    <div class="grid-form">
      <label>Nome<input id="pf-name" value="${esc(p.name)}"></label><label>Usuário<input id="pf-handle" value="${esc(p.handle)}"></label>
      <label class="full">Título<input id="pf-title" value="${esc(p.title)}" placeholder="Ex.: Analista de Dados Júnior"></label>
      <label>Cidade<input id="pf-city" value="${esc(p.city)}"></label><label>Email<input id="pf-email" type="email" value="${esc(p.email)}"></label>
      <label>Telefone<input id="pf-phone" value="${esc(p.phone)}"></label><label>GitHub<input id="pf-github" value="${esc(p.github)}" placeholder="github.com/voce"></label>
      <label>LinkedIn<input id="pf-linkedin" value="${esc(p.linkedin)}"></label><label>Portfólio<input id="pf-site" value="${esc(p.site)}"></label>
      <label class="full">Bio<textarea id="pf-bio" rows="3">${esc(p.bio)}</textarea></label>
      <label>Trilha principal<select id="pf-goal"><option value="">Nenhuma</option>${SA.TRACKS.map(t => `<option value="${t.id}" ${p.goal===t.id?'selected':''}>${esc(t.name)}</option>`).join('')}</select></label>
      <label>Horas de estudo por semana<input id="pf-hours" type="number" min="1" max="60" value="${p.hours}"></label>
      <label class="check full"><input id="pf-otw" type="checkbox" ${p.openToWork?'checked':''}>Mostrar "Aberto a oportunidades"</label>
    </div><button class="btn">Salvar perfil</button></form></section>
  <section class="card"><h2>${ico('star')}Aparência</h2>
    <h3 class="sub">Avatar</h3><div class="row gap">${SA.avatar(p, 72)}<div class="seg"><button class="${p.avatar.style==='pixel'?'on':''}" data-act="avStyle" data-v="pixel">Pixel</button><button class="${p.avatar.style==='initials'?'on':''}" data-act="avStyle" data-v="initials">Iniciais</button></div><button class="btn-ghost" data-act="avSeed">${ico('refresh')}Gerar outro</button></div>
    <h3 class="sub">Cor de destaque da plataforma</h3><div class="swatches">${ACCENTS.map(c => `<button class="sw ${p.accent===c?'on':''}" style="--s:${c||'var(--acc0)'}" data-act="accent" data-v="${c}" aria-label="${c||'Padrão da versão'}">${c?'':'<small>padrão</small>'}</button>`).join('')}</div>
    <h3 class="sub">Capa</h3><div class="covers">${COVERS.map(([id,n]) => `<button class="cov cover-${id} ${p.cover===id?'on':''}" data-act="cover" data-v="${id}"><span class="pc-cover"></span><small>${n}</small></button>`).join('')}</div>
    <h3 class="sub">Seus dados</h3><div class="row gap">${SA.act.downloadBackup?`<button class="btn-ghost sm" data-act="downloadBackup">${ico('download')}Baixar backup</button>`:''}<button class="btn-ghost sm" data-act="exportData">${ico('copy')}Copiar backup (JSON)</button><button class="btn-ghost sm" data-act="importData">${ico('refresh')}Restaurar backup</button><button class="btn-ghost sm danger" data-act="resetAll">${ico('trash')}Apagar tudo</button></div>
    <p class="note">Tudo fica salvo neste navegador. Use o backup para levar seu progresso para outro computador.</p></section></div>`;
  $('#pf').addEventListener('submit', e => {
    e.preventDefault();
    if (p.goal!==$('#pf-goal').value) S.resumeTrack=true;
    ['name','handle','title','city','email','phone','github','linkedin','site','bio','goal'].forEach(k => p[k] = $('#pf-'+k).value.trim());
    p.hours = +$('#pf-hours').value || 8; p.openToWork = $('#pf-otw').checked; S.demo = false;
    SA.save(); SA.toast('Perfil salvo'); SA.checkBadges(); SA.render(true);
  });
};
A.avStyle = el => { SA.S.profile.avatar.style = el.dataset.v; SA.save(); SA.render(true); };
A.avSeed = () => { SA.S.profile.avatar.seed = uid(); SA.save(); SA.render(true); };
A.accent = el => { SA.S.profile.accent = el.dataset.v; SA.save(); SA.render(true); };
A.cover = el => { SA.S.profile.cover = el.dataset.v; SA.save(); SA.render(true); };
A.exportData = () => { navigator.clipboard?.writeText(JSON.stringify(SA.S)).then(() => SA.toast('Backup copiado. Cole em um arquivo .json para guardar.'), () => SA.toast('Não foi possível copiar')); };
A.importData = () => {
  SA.modal(`<h2>Restaurar backup</h2><p class="muted">Cole o conteúdo do backup (JSON). Isso substitui o progresso atual deste navegador.</p><form id="imf" class="form"><label>Arquivo JSON<input id="im-file" type="file" accept=".json,application/json"></label><label>Ou cole o texto do backup<textarea id="imt" rows="8" autofocus></textarea></label><div class="row gap"><button class="btn">Restaurar</button></div></form>`);
  $('#im-file').onchange=async e=>{
    const f=e.target.files[0]; if (!f) return;
    try { $('#imt').value=await f.text(); } catch { SA.toast('Não foi possível ler o arquivo'); }
  };
  $('#imf').addEventListener('submit', e => { e.preventDefault(); try { const s = JSON.parse($('#imt').value); if (!s.profile || !s.done) throw 0; SA.restore(s); SA.closeModal(); SA.toast('Backup restaurado'); SA.render(); } catch { SA.toast('Conteúdo inválido'); } });
};
A.resetAll = () => {
  SA.modal(`<h2>Apagar todo o progresso?</h2><p>Aulas, XP, certificados, currículo e candidaturas deste navegador serão apagados. Não dá para desfazer, a não ser com um backup.</p><div class="row gap"><button class="btn danger" data-act="resetYes">Apagar tudo</button><button class="btn-ghost" data-act="resetDemo">Voltar ao perfil de exemplo</button><button class="btn-ghost" data-act="closeModal">Cancelar</button></div>`);
};
A.resetYes = () => { SA.reset(false); SA.closeModal(); location.hash = 'inicio'; SA.render(); A.onboard(); };
A.resetDemo = () => { SA.reset(true); SA.closeModal(); location.hash = 'inicio'; SA.render(); };

/* ======================= CERTIFICADOS ======================= */
P.certificados = main => {
  const S = SA.S;
  const near = SA.COURSES.map(c => ({c, p:SA.courseProg(c.id)})).filter(x => x.p > 0 && x.p < 1).sort((a,b) => b.p - a.p).slice(0,4);
  main.innerHTML = SA.head('Certificados', 'Emitidos automaticamente ao concluir cursos e trilhas, com código de verificação. Adicionados ao seu currículo pelo preenchimento automático.', `<a class="btn-ghost" href="#verificar">${ico('scan')}Verificar um código</a>`) +
  (S.certs.length ? `<div class="grid-certs">${S.certs.slice().reverse().map(c => { const name = c.kind==='trilha' ? SA.track(c.ref).name : SA.course(c.ref).title;
    return `<a class="cert-mini ${c.kind}" href="#cert-${c.code}"><span>${ico('award')}</span><small>${c.kind==='trilha'?'Trilha':'Curso'}</small><b>${esc(name)}</b><em>${fmtDate(c.date)} · ${esc(c.code)}</em></a>`; }).join('')}</div>`
  : `<div class="card">${SA.empty('Você ainda não tem certificados. Conclua todas as aulas de um curso para receber o primeiro.', '<a class="btn" href="#cursos">Ver cursos</a>')}</div>`) +
  (near.length ? `<section class="card"><h2>${ico('target')}Quase lá</h2>${near.map(({c,p}) => `<a class="mini-course" href="#curso-${c.id}"><b>${esc(c.title)}</b>${SA.bar(p*100)}<small class="muted">${c.lessons.filter(l => !S.done[l.id]).length} aula(s) para o certificado</small></a>`).join('')}</section>` : '');
};
P['cert-'] = (main, code) => {
  const c = SA.S.certs.find(x => x.code === code); if (!c) return P.verificar(main, code);
  const isT = c.kind === 'trilha'; const obj = isT ? SA.track(c.ref) : SA.course(c.ref);
  const hrs = isT ? obj.courses.reduce((s,id) => s + SA.hours(SA.course(id)), 0) : SA.hours(obj);
  main.innerHTML = `<nav class="crumbs"><a href="#certificados">Certificados</a><span>/</span>${esc(code)}</nav>
  <div class="cert-wrap"><div class="certificate" id="cert">
    <div class="cert-border"></div>
    <div class="cert-top"><span class="cert-brand">${window.BRAND_MARK||''}<b>sudo</b>academy</span><span class="cert-kind">Certificado de conclusão de ${isT?'trilha':'curso'}</span></div>
    <p class="cert-pre">Certificamos que</p><h1>${esc(SA.S.profile.name || 'Aluno(a)')}</h1>
    <p class="cert-pre">concluiu ${isT?'a trilha':'o curso'}</p><h2>${esc(isT ? obj.name : obj.title)}</h2>
    <p class="cert-desc">${esc(isT ? obj.desc : obj.desc)}</p>
    <div class="cert-foot"><div><small>Carga horária</small><b>${Math.round(hrs*10)/10} h</b></div><div><small>Concluído em</small><b>${fmtDate(c.date)}</b></div><div><small>Código de verificação</small><b>${esc(c.code)}</b></div></div>
    <svg class="cert-seal" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="44"/><circle cx="50" cy="50" r="36"/><path d="M34 52l11 11 21-25"/></svg>
  </div>
  <div class="row gap center"><button class="btn" data-act="certPrint">${ico('print')}Imprimir / PDF</button><button class="btn-ghost" data-act="copy" data-text="${esc((isT?obj.name:obj.title) + ' — sudo academy — código ' + c.code)}">${ico('copy')}Copiar para o LinkedIn</button></div></div>`;
};
A.certPrint = () => { document.body.classList.add('print-cert'); const done = () => document.body.classList.remove('print-cert'); window.addEventListener('afterprint', done, {once:true}); try { window.print(); } catch (e) { SA.toast('Impressão bloqueada aqui. Abra a versão local.'); } setTimeout(done, 1500); };
P.verificar = (main, code = '') => {
  main.innerHTML = SA.head('Verificar certificado', 'Confira se um código de certificado foi emitido neste navegador.') +
  `<div class="card center-card"><form id="vf2" class="form row gap"><label class="grow">Código<input id="vc" value="${esc(code)}" placeholder="SUDO-XXXXXX" autofocus></label><button class="btn">Verificar</button></form><div id="vr"></div></div>`;
  const check = () => { const v = $('#vc').value.trim().toUpperCase(); if (!v) return; const c = SA.S.certs.find(x => x.code === v);
    $('#vr').innerHTML = c ? `<p class="fb ok">${ico('check')}Certificado válido: ${esc(c.kind==='trilha'?SA.track(c.ref).name:SA.course(c.ref).title)}, emitido em ${fmtDate(c.date)}. <a href="#cert-${c.code}">Abrir</a></p>` : `<p class="fb no">Código não encontrado neste navegador.</p>`; };
  $('#vf2').addEventListener('submit', e => { e.preventDefault(); check(); });
  if (code) check();
};
})();
