/* sudo academy — mercado: radar de vagas, vaga, analisador, empresas, plano, guia de carreira */
(() => {
const {$, $$, esc, ico, pct, dayKey, fmtDate, addDays, uid} = SA;
const P = SA.pages, A = SA.act;
SA.ui.job = SA.ui.job || {area:'', level:'', mode:'', q:'', fit:false};

SA.jobRow = (j, m) => `<a class="job-row" href="#vaga-${j.id}">
  <div class="jr-main"><b>${esc(j.role)}</b><span class="muted">${esc(j.co)} · ${esc(j.city)} · ${esc(j.mode)}</span>
  <div class="chips sm">${j.must.map(t => `<span class="chip ${SA.knows(t)?'have':''}">${SA.logo(t,'sm')}${esc(SA.tech(t).name)}</span>`).join('')}</div></div>
  <div class="jr-side"><span class="tag">${esc(j.level)}</span><small>${SA.brl(j.sal[0])}–${SA.brl(j.sal[1]).replace('R$ ','')}</small><div class="match" title="Compatibilidade com seu perfil">${SA.ring(m/100, 46, m+'%')}</div></div></a>`;
A.filterArea = el => { SA.ui.job.area = el.dataset.id; };

/* ======================= RADAR DO MERCADO ======================= */
P.mercado = main => {
  const f = SA.ui.job, S = SA.S;
  const demand = {}; SA.JOBS.forEach(j => { j.must.forEach(t => demand[t] = (demand[t]||0) + 1); j.nice.forEach(t => demand[t] = (demand[t]||0) + .5); });
  const src = f.area ? SA.JOBS.filter(j => j.area===f.area) : SA.JOBS;
  const dArea = {}; src.forEach(j => { j.must.forEach(t => dArea[t] = (dArea[t]||0) + 1); j.nice.forEach(t => dArea[t] = (dArea[t]||0) + .5); });
  const top = Object.entries(dArea).sort((a,b) => b[1]-a[1]).slice(0, 12); const tmax = top[0]?.[1] || 1;
  const remote = pct(SA.JOBS.filter(j => j.mode==='Remoto').length, SA.JOBS.length);
  const modes = ['Remoto','Híbrido','Presencial'].map(m => [m, SA.JOBS.filter(j => j.mode===m).length]);
  const avgMatch = Math.round(SA.JOBS.reduce((s,j) => s + SA.match(j), 0) / SA.JOBS.length);
  const gaps = top.filter(([t]) => !SA.knows(t)).slice(0, 3);
  main.innerHTML = SA.head('Radar do mercado', 'O que as vagas de TI estão pedindo, área por área, e o caminho para estudar cada requisito direto na plataforma.', `<a class="btn" href="#analisar">${ico('scan')}Analisar uma vaga real</a>`) +
  `<section class="kpis">
    <div class="kpi"><small>Vagas no radar</small><b>${SA.JOBS.length}</b><em>${SA.AREAS.filter(a => SA.JOBS.some(j => j.area===a.id)).length} áreas</em></div>
    <div class="kpi"><small>Remotas</small><b>${remote}%</b><div class="stackbar">${modes.map(([m,n],i) => `<i class="s${i}" style="width:${pct(n, SA.JOBS.length)}%" title="${m}: ${n}"></i>`).join('')}</div><em>${modes.map(([m,n]) => `${m} ${n}`).join(' · ')}</em></div>
    <div class="kpi"><small>Sua compatibilidade média</small><b>${avgMatch}%</b>${SA.bar(avgMatch)}<em>Com base no seu nível em cada tecnologia</em></div>
    <div class="kpi"><small>Mais pedida</small><b>${esc(SA.tech(Object.entries(demand).sort((a,b) => b[1]-a[1])[0][0]).name)}</b><em>em ${pct(SA.JOBS.filter(j => j.must.includes(Object.entries(demand).sort((a,b) => b[1]-a[1])[0][0])).length, SA.JOBS.length)}% das vagas como obrigatória</em></div>
  </section>
  <div class="grid-2 market">
    <section class="card"><header><h2>${ico('chart')}Mais pedidas ${f.area ? 'em ' + esc(SA.area(f.area).name) : 'no geral'}</h2><label class="select sm"><span class="sr">Área</span><select id="m-area2"><option value="">Todas as áreas</option>${SA.AREAS.map(a => `<option value="${a.id}" ${f.area===a.id?'selected':''}>${esc(a.name)}</option>`).join('')}</select></label></header>
      <div class="hbars">${top.map(([t,n]) => { const tc = SA.tech(t); return `<a class="hb" href="#tech-${t}"><span>${esc(tc.name)}</span><div class="bar"><i style="width:${n/tmax*100}%;background:${tc.color}"></i></div><small class="${SA.knows(t)?'have':''}">${SA.knows(t)?'você tem':'estudar'}</small></a>`; }).join('')}</div>
      <p class="note">Obrigatório conta 1, diferencial conta 0,5.</p></section>
    <section class="card gap-card"><h2>${ico('target')}Habilidades a desenvolver</h2>
      ${gaps.length ? gaps.map(([t]) => { const tc = SA.tech(t); const c = tc.courses[0] && SA.course(tc.courses[0]);
        return `<div class="gap-row"><div><b>${esc(tc.name)}</b><span class="muted">pedida em ${SA.JOBS.filter(j => j.must.includes(t) || j.nice.includes(t)).length} vagas</span></div>${c?`<a class="btn sm" href="#curso-${c.id}">Estudar · ${SA.hours(c)} h</a>`:`<a class="btn-ghost sm" href="#tech-${t}">Roteiro</a>`}</div>`; }).join('') : '<p>Você cobre as tecnologias mais pedidas desta seleção. Hora de aprofundar e aplicar.</p>'}
      <button class="btn-ghost" data-act="planGaps" data-ids="${gaps.map(g => g[0]).join(',')}">${ico('calendar')}Adicionar ao plano de estudo</button></section>
  </div>
  <section class="card"><header><h2>${ico('radar')}Vagas</h2><span class="muted" id="j-count"></span></header>
  <div class="toolbar">
    <label class="search">${ico('search')}<input id="j-q" placeholder="Cargo, empresa ou tecnologia" value="${esc(f.q)}"></label>
    <label class="select">Área<select id="j-area"><option value="">Todas</option>${SA.AREAS.map(a => `<option value="${a.id}" ${f.area===a.id?'selected':''}>${esc(a.name)}</option>`).join('')}</select></label>
    <label class="select">Nível<select id="j-level"><option value="">Todos</option>${['Estágio','Júnior','Pleno','Sênior'].map(l => `<option ${f.level===l?'selected':''}>${l}</option>`).join('')}</select></label>
    <label class="select">Modelo<select id="j-mode"><option value="">Todos</option>${['Remoto','Híbrido','Presencial'].map(l => `<option ${f.mode===l?'selected':''}>${l}</option>`).join('')}</select></label>
    <label class="check"><input type="checkbox" id="j-fit" ${f.fit?'checked':''}>Só compatíveis (60%+)</label>
  </div><div id="j-list" class="jobs-mini"></div>
  <p class="note">Vagas e empresas de exemplo, criadas para demonstrar a plataforma. Para vagas reais, use <a href="#analisar">Analisar uma vaga</a>.</p></section>`;
  const draw = () => {
    const q = SA.norm(f.q);
    const list = SA.JOBS.map(j => ({j, m:SA.match(j)})).filter(({j,m}) => (!f.area || j.area===f.area) && (!f.level || j.level===f.level) && (!f.mode || j.mode===f.mode) && (!f.fit || m >= 60) &&
      (!q || SA.norm(j.role+' '+j.co+' '+[...j.must,...j.nice].map(t => SA.tech(t).name).join(' ')).includes(q))).sort((a,b) => b.m - a.m || a.j.d - b.j.d);
    $('#j-list').innerHTML = list.length ? list.map(({j,m}) => SA.jobRow(j,m)).join('') : SA.empty('Nenhuma vaga com esses filtros.');
    $('#j-count').textContent = `${list.length} de ${SA.JOBS.length}`;
  };
  $('#j-q').addEventListener('input', e => { f.q = e.target.value; draw(); });
  ['area','level','mode'].forEach(k => $('#j-'+k).addEventListener('change', e => { f[k] = e.target.value; k==='area' ? SA.render(true) : draw(); }));
  $('#m-area2').addEventListener('change', e => { f.area = e.target.value; SA.render(true); });
  $('#j-fit').addEventListener('change', e => { f.fit = e.target.checked; draw(); });
  draw();
};
A.planGaps = el => { const ids = el.dataset.ids.split(',').filter(Boolean); ids.forEach(t => SA.addPlan(t, 'Gap do radar do mercado')); SA.toast(ids.length ? `${ids.length} itens no seu plano` : 'Nada a adicionar'); };
SA.addPlan = (tech, src) => { if (SA.S.plan.some(p => p.tech===tech && !p.done)) return false; SA.S.plan.push({id:uid(), tech, label:SA.tech(tech).name, src, done:false}); SA.save(); return true; };

/* plano de estudo para uma lista de requisitos */
function gapPlan(must, nice, srcLabel) {
  const miss = [...must.filter(t => !SA.knows(t)).map(t => [t,'obrigatório']), ...nice.filter(t => !SA.knows(t)).map(t => [t,'diferencial'])];
  const hrs = miss.reduce((s,[t]) => { const c = SA.tech(t).courses[0]; return s + (c ? SA.hours(SA.course(c)) : 10); }, 0);
  const wk = Math.max(1, Math.ceil(hrs / (SA.S.profile.hours || 8)));
  if (!miss.length) return `<div class="card ok-card"><h2>${ico('check')}Você cobre todos os requisitos</h2><p>Foque em um projeto que use esta stack e adapte o currículo para a vaga.</p></div>`;
  return `<div class="card"><header><h2>${ico('calendar')}Plano para esta vaga</h2><span class="muted">≈ ${Math.round(hrs)} h de estudo e prática · ${wk} semana${wk>1?'s':''} no seu ritmo</span></header>
  <ol class="gap-plan">${miss.map(([t,k],i) => { const tc = SA.tech(t); const c = tc.courses[0] && SA.course(tc.courses[0]);
    return `<li><span class="gp-n">${i+1}</span><div><div class="row between"><b>${esc(tc.name)}</b><span class="tag ${k==='obrigatório'?'acc':''}">${k}</span></div>
      <p class="muted">${tc.roadmap.slice(0,3).map(esc).join(' → ')}</p>
      <div class="row gap">${c ? `<a class="btn sm" href="#curso-${c.id}">${ico('play')}${esc(c.title)}${SA.courseProg(c.id)?' · '+Math.round(SA.courseProg(c.id)*100)+'%':''}</a>` : ''}<a class="btn-ghost sm" href="#tech-${t}">Roteiro e documentação</a></div></div></li>`; }).join('')}</ol>
  <button class="btn" data-act="planAll" data-ids="${miss.map(m => m[0]).join(',')}" data-src="${esc(srcLabel)}">${ico('plus')}Adicionar tudo ao meu plano</button>
  <p class="note">Horas incluem leitura, exercícios e projeto. Sem curso próprio na plataforma: estimativa de 10 h.</p></div>`;
}
SA.gapPlan = gapPlan;
A.planAll = el => { const ids = el.dataset.ids.split(','); let n = 0; ids.forEach(t => n += SA.addPlan(t, el.dataset.src) ? 1 : 0); SA.toast(n ? `${n} itens adicionados ao plano` : 'Já estavam no seu plano'); };

/* ======================= VAGA ======================= */
P['vaga-'] = (main, id) => {
  const j = SA.job(id); if (!j) return P.mercado(main);
  const S = SA.S, m = SA.match(j), saved = S.saved.includes(id), applied = S.apps.some(a => a.jobId===id);
  const sim = SA.JOBS.filter(x => x.id!==id && x.area===j.area).slice(0,3);
  main.innerHTML = `<nav class="crumbs"><a href="#mercado">Radar do mercado</a><span>/</span>${esc(j.co)}</nav>
  <header class="page-head job-head"><div><p class="kicker">${esc(j.co)} · publicada há ${j.d} dia${j.d>1?'s':''}</p><h1>${esc(j.role)}</h1>
    <div class="row gap"><span class="tag">${esc(j.level)}</span><span class="tag">${esc(j.mode)}</span><span class="tag">${esc(j.city)}</span><span class="tag">${SA.brl(j.sal[0])} a ${SA.brl(j.sal[1])}</span><a class="tag" href="#area-${j.area}">${esc(SA.area(j.area).name)}</a></div>
    <p class="lead">${esc(j.desc)}</p>
    <div class="row gap"><button class="btn" data-act="applyJob" data-id="${id}">${ico(applied?'check':'kanban')}${applied?'Candidatura registrada':'Registrar candidatura'}</button>
    <button class="btn-ghost" data-act="tailorCV" data-id="${id}">${ico('file')}Adaptar currículo</button>
    <button class="btn-ghost" data-act="saveJob" data-id="${id}">${ico('star')}${saved?'Salva':'Salvar vaga'}</button></div></div>
    <div class="match-big">${SA.ring(m/100, 130, m+'%')}<small>compatível com você</small></div></header>
  <div class="grid-2">
    <div class="card"><h2>${ico('check')}Requisitos</h2>
      <h3 class="sub">Obrigatórios</h3><ul class="req">${j.must.map(t => `<li class="${SA.knows(t)?'have':'miss'}">${ico(SA.knows(t)?'check':'x')}<a href="#tech-${t}">${esc(SA.tech(t).name)}</a><small>${SA.knows(t)?'você tem':'falta'}</small></li>`).join('')}</ul>
      <h3 class="sub">Diferenciais</h3><ul class="req">${j.nice.map(t => `<li class="${SA.knows(t)?'have':'miss soft'}">${ico(SA.knows(t)?'check':'plus')}<a href="#tech-${t}">${esc(SA.tech(t).name)}</a><small>${SA.knows(t)?'você tem':'diferencial'}</small></li>`).join('')}</ul>
      <p class="note">"Você tem" = nível 2+ no perfil ou curso principal 80% concluído. <a href="#perfil">Ajustar níveis</a></p></div>
    ${gapPlan(j.must, j.nice, 'Vaga: ' + j.role)}
  </div>
  ${sim.length ? `<section class="card"><h2>${ico('radar')}Vagas parecidas</h2><div class="jobs-mini">${sim.map(x => SA.jobRow(x, SA.match(x))).join('')}</div></section>` : ''}
  <p class="note">Vaga de exemplo, empresa fictícia.</p>`;
};
A.saveJob = el => { const id = el.dataset.id, s = SA.S.saved; const i = s.indexOf(id); i >= 0 ? s.splice(i,1) : s.push(id); SA.save(); SA.render(true); };
A.applyJob = el => {
  const j = SA.job(el.dataset.id); if (SA.S.apps.some(a => a.jobId===j.id)) { location.hash = 'candidaturas'; return; }
  SA.S.apps.push({id:uid(), co:j.co, role:j.role, jobId:j.id, src:'Radar sudo academy', ver:SA.S.resumeVersions?.slice(-1)[0]?.name || '', date:dayKey(), stage:0, closed:false, resp:'', notes:''});
  SA.save(); SA.addXP(5, 'candidatura registrada'); SA.render(true);
};
A.tailorCV = el => { SA.S.resume.target = el.dataset.id; SA.save(); location.hash = 'curriculo'; };

/* ======================= ANALISAR VAGA REAL ======================= */
const SAMPLE = `Desenvolvedor(a) Backend Pleno — Remoto

Sobre a vaga: buscamos pessoa desenvolvedora para atuar no time de pagamentos.

Requisitos:
- Experiência com Node.js e TypeScript
- APIs REST e mensageria (RabbitMQ ou Kafka)
- Banco de dados PostgreSQL e Redis
- Docker e pipelines de CI/CD (GitHub Actions)
- Git e code review

Diferenciais:
- AWS (Lambda, SQS)
- Kubernetes
- Testes automatizados com Jest`;
SA.detect = text => {
  const t = ' ' + SA.norm(text) + ' ';
  const cut = (() => { const m = t.search(/diferencia|desejave|nice to have|sera um plus|e um plus|bonus|seria legal/); return m < 0 ? t.length : m; })();
  const found = {};
  for (const tc of SA.TECHS) for (const a of [tc.name, ...tc.alias]) {
    const al = SA.norm(a).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = new RegExp('(^|[^a-z0-9#+])' + al + '(?=$|[^a-z0-9#+])', 'g'); let m;
    while ((m = re.exec(t))) { const pos = m.index; found[tc.id] = Math.min(found[tc.id] ?? 1e9, pos); }
  }
  const must = Object.keys(found).filter(id => found[id] < cut), nice = Object.keys(found).filter(id => found[id] >= cut);
  const level = /estagi/.test(t) ? 'Estágio' : /senior|\bsr\b/.test(t) ? 'Sênior' : /pleno|\bpl\b/.test(t) ? 'Pleno' : /junior|\bjr\b/.test(t) ? 'Júnior' : 'Não identificado';
  const mode = /remot/.test(t) ? 'Remoto' : /hibrid/.test(t) ? 'Híbrido' : /presencial/.test(t) ? 'Presencial' : 'Não identificado';
  const areaScore = {}; [...must, ...nice].forEach(id => SA.tech(id).areas.forEach(a => areaScore[a] = (areaScore[a]||0) + 1));
  const area = Object.entries(areaScore).sort((a,b) => b[1]-a[1])[0]?.[0] || '';
  const title = text.trim().split('\n')[0].slice(0, 90);
  return {must, nice, level, mode, area, title};
};
let AN = null;
P.analisar = main => {
  main.innerHTML = SA.head('Analisar uma vaga', 'Cole a descrição de qualquer vaga real (LinkedIn, portais, site da empresa). A plataforma identifica as tecnologias pedidas, mede sua compatibilidade e monta o plano de estudo.') +
  `<div class="split"><section class="card"><label for="an-t" class="lbl">Descrição da vaga</label><textarea id="an-t" rows="14" placeholder="Cole aqui o texto completo da vaga">${esc(AN?.text||'')}</textarea>
  <div class="row gap"><button class="btn" data-act="analyze">${ico('scan')}Analisar</button><button class="btn-ghost" data-act="analyzeSample">Usar um exemplo</button></div>
  <p class="note">A análise roda no seu navegador; o texto não é enviado para lugar nenhum. Tecnologias listadas depois de "diferenciais" ou "desejável" contam como diferencial.</p></section>
  <aside class="stack-col"><div class="card"><h2>${ico('book')}Vagas analisadas</h2>${SA.S.pasted.length ? `<ul class="plain">${SA.S.pasted.slice().reverse().map(p => `<li><a href="#analisar" data-act="loadPasted" data-id="${p.id}"><b>${esc(p.title)}</b></a><span class="muted">${fmtDate(p.date)} · ${p.must.length + p.nice.length} tecnologias</span></li>`).join('')}</ul>` : '<p class="muted">As vagas que você salvar aparecem aqui.</p>'}</div></aside></div>
  <div id="an-r"></div>`;
  if (AN?.res) drawAnalysis();
};
function drawAnalysis() {
  const r = AN.res, box = $('#an-r'); if (!box) return;
  if (!r.must.length && !r.nice.length) { box.innerHTML = `<div class="card">${SA.empty('Não encontrei tecnologias conhecidas nesse texto. Verifique se colou a descrição completa.')}</div>`; return; }
  const fake = {must:r.must, nice:r.nice}; const m = SA.match(fake);
  const sim = SA.JOBS.map(j => ({j, s:[...j.must,...j.nice].filter(t => r.must.includes(t) || r.nice.includes(t)).length})).filter(x => x.s >= 2).sort((a,b) => b.s - a.s).slice(0,3);
  box.innerHTML = `<div class="grid-2"><div class="card"><header><h2>${ico('scan')}Resultado</h2><div class="match">${SA.ring(m/100, 64, m+'%')}</div></header>
    <dl class="facts"><div><dt>Nível</dt><dd>${esc(r.level)}</dd></div><div><dt>Modelo</dt><dd>${esc(r.mode)}</dd></div><div><dt>Área provável</dt><dd>${r.area?`<a href="#area-${r.area}">${esc(SA.area(r.area)?.name||r.area)}</a>`:'—'}</dd></div></dl>
    <h3 class="sub">Obrigatórias (${r.must.length})</h3><div class="chips">${r.must.map(t => SA.chip(t, SA.knows(t)?'have':'')).join('') || '<span class="muted">nenhuma</span>'}</div>
    <h3 class="sub">Diferenciais (${r.nice.length})</h3><div class="chips">${r.nice.map(t => SA.chip(t, SA.knows(t)?'have':'')).join('') || '<span class="muted">nenhuma</span>'}</div>
    <div class="row gap mt"><button class="btn-ghost" data-act="savePasted">${ico('star')}Salvar análise</button><button class="btn-ghost" data-act="pastedToApps">${ico('kanban')}Registrar candidatura</button></div></div>
    ${gapPlan(r.must, r.nice, 'Vaga analisada: ' + r.title)}</div>
    ${sim.length ? `<section class="card"><h2>${ico('radar')}Vagas parecidas no radar</h2><div class="jobs-mini">${sim.map(x => SA.jobRow(x.j, SA.match(x.j))).join('')}</div></section>` : ''}`;
}
A.analyze = () => { const text = $('#an-t').value; if (text.trim().length < 20) return SA.toast('Cole a descrição da vaga primeiro'); AN = {text, res:SA.detect(text)}; drawAnalysis(); SA.log(1); $('#an-r').scrollIntoView({behavior:'smooth'}); };
A.analyzeSample = () => { $('#an-t').value = SAMPLE; A.analyze(); };
A.savePasted = () => { const r = AN.res; SA.S.pasted.push({id:uid(), title:r.title, text:AN.text, must:r.must, nice:r.nice, date:dayKey()}); SA.save(); SA.toast('Análise salva'); SA.render(true); };
A.loadPasted = el => { const p = SA.S.pasted.find(x => x.id===el.dataset.id); AN = {text:p.text, res:SA.detect(p.text)}; SA.render(true); };
A.pastedToApps = () => { const r = AN.res; SA.S.apps.push({id:uid(), co:'Empresa (editar)', role:r.title, jobId:'', src:'Vaga analisada', ver:'', date:dayKey(), stage:0, closed:false, resp:'', notes:''}); SA.save(); SA.addXP(5, 'candidatura registrada'); location.hash = 'candidaturas'; };

/* ======================= EMPRESAS E STACKS ======================= */
SA.ui.who = SA.ui.who || 'react';
P.empresas = main => {
  const who = SA.ui.who, tc = SA.tech(who);
  const cos = SA.COMPANIES.filter(c => c.stack.includes(who)), segs = SA.SEGMENTS.filter(s => s.stack.includes(who));
  const fict = {}; SA.JOBS.filter(j => j.must.includes(who) || j.nice.includes(who)).forEach(j => (fict[j.co] = fict[j.co] || []).push(j));
  const stackChip = s => SA.tech(s) ? SA.chip(s) : `<span class="chip"><i></i>${esc(s)}</span>`;
  main.innerHTML = SA.head('Empresas e stacks', 'Quais empresas e segmentos usam cada ferramenta, para você mirar os estudos nas empresas onde quer trabalhar.') +
  `<section class="card who"><div class="who-q"><h2>Quem usa</h2><label class="select big"><span class="sr">Tecnologia</span><select id="who">${SA.TECHS.map(t => `<option value="${t.id}" ${t.id===who?'selected':''}>${esc(t.name)}</option>`).join('')}</select></label><h2>?</h2></div>
   <div class="grid-3">
    <div><h3 class="sub">Empresas conhecidas</h3>${cos.length ? `<ul class="plain">${cos.map(c => `<li><b>${esc(c.name)}</b><span class="muted">${esc(c.seg)} · ${esc(c.note)}</span></li>`).join('')}</ul>` : '<p class="muted">Sem registro nesta lista.</p>'}</div>
    <div><h3 class="sub">Segmentos</h3>${segs.length ? `<ul class="plain">${segs.map(s => `<li><b>${esc(s.seg)}</b><span class="muted">${esc(s.why)}</span></li>`).join('')}</ul>` : '<p class="muted">Uso mais pontual.</p>'}</div>
    <div><h3 class="sub">No radar de vagas</h3>${Object.keys(fict).length ? `<ul class="plain">${Object.entries(fict).map(([co, js]) => `<li><b>${esc(co)}</b>${js.map(j => `<a href="#vaga-${j.id}">${esc(j.role)}</a>`).join('')}</li>`).join('')}</ul>` : '<p class="muted">Nenhuma vaga de exemplo agora.</p>'}</div>
   </div><div class="row gap"><a class="btn-ghost" href="#tech-${who}">${ico('cube')}Sobre ${esc(tc.name)}</a>${tc.courses[0]?`<a class="btn-ghost" href="#curso-${tc.courses[0]}">${ico('play')}Estudar</a>`:''}</div></section>
  <h2 class="sec">Stacks de empresas conhecidas</h2>
  <div class="grid-companies">${SA.COMPANIES.map(c => `<div class="card co-card"><div class="row between"><h3>${esc(c.name)}</h3><span class="tag">${esc(c.seg)}</span></div><p class="muted">${esc(c.note)}</p><div class="chips sm">${c.stack.map(stackChip).join('')}</div></div>`).join('')}</div>
  <p class="note">Stacks divulgadas publicamente em blogs de engenharia e palestras das próprias empresas; mudam com o tempo e cada time pode usar ferramentas diferentes.</p>
  <h2 class="sec">Por segmento</h2>
  <div class="grid-companies">${SA.SEGMENTS.map(s => `<div class="card co-card"><h3>${esc(s.seg)}</h3><p class="muted">${esc(s.why)}</p><div class="chips sm">${s.stack.map(stackChip).join('')}</div></div>`).join('')}</div>`;
  $('#who').addEventListener('change', e => { SA.ui.who = e.target.value; SA.render(true); });
};

/* ======================= MEU PLANO ======================= */
P.plano = main => {
  const S = SA.S, hw = S.profile.hours || 8;
  const items = S.plan;
  const goal = SA.track(S.profile.goal);
  let acc = 0; const start = new Date();
  const sched = items.filter(p => !p.done).map(p => { const c = SA.tech(p.tech).courses[0]; const h = c ? Math.max(1, SA.hours(SA.course(c))*(1-SA.courseProg(c))) : 10; const w0 = Math.floor(acc / hw); acc += h; const w1 = Math.floor((acc-0.01) / hw); return {p, h, w0, w1, c}; });
  const totalW = Math.max(1, Math.ceil(acc / hw));
  main.innerHTML = SA.head('Meu plano de estudo', `Tudo o que você decidiu estudar, em ordem, distribuído no seu ritmo de ${hw} h por semana.`, `<a class="btn-ghost" href="#perfil">${ico('timer')}Mudar horas por semana</a>`) +
  (items.length ? `<div class="split"><section>
    <div class="card"><header><h2>${ico('calendar')}Cronograma</h2><span class="muted">${Math.round(acc)} h · ${totalW} semana${totalW>1?'s':''} · previsão ${fmtDate(dayKey(addDays(start, totalW*7)))}</span></header>
    <div class="gantt">${sched.map(({p,h,w0,w1}) => `<div class="g-row"><span>${esc(p.label)}</span><div class="g-track"><i style="left:${w0/totalW*100}%;width:${(w1-w0+1)/totalW*100}%;background:${SA.tech(p.tech).color}"></i></div><small>${Math.round(h)} h</small></div>`).join('')}
    <div class="g-row g-axis"><span></span><div class="g-track">${[...Array(Math.min(totalW, 12))].map((_,i) => `<small style="left:${i/Math.min(totalW,12)*100}%">S${Math.round(i*totalW/Math.min(totalW,12))+1}</small>`).join('')}</div><small></small></div></div></div>
    <div class="card"><h2>${ico('check')}Itens</h2><ul class="plan-list">${items.map(p => { const tc = SA.tech(p.tech); const c = tc.courses[0];
      return `<li class="${p.done?'done':''}"><label><input type="checkbox" data-act="planToggle" data-id="${p.id}" ${p.done?'checked':''}><span><b>${esc(p.label)}</b><small class="muted">${esc(p.src)}</small></span></label>
      ${c ? `<div class="pl-prog">${SA.bar(SA.courseProg(c)*100)}<a class="link" href="#curso-${c}">${SA.courseProg(c)?'continuar':'começar'}</a></div>` : `<a class="link" href="#tech-${tc.id}">roteiro</a>`}
      <button class="btn-ghost sm" data-act="planDel" data-id="${p.id}" aria-label="Remover">${ico('trash')}</button></li>`; }).join('')}</ul></div>
  </section><aside class="stack-col">
    <div class="card"><h2>${ico('plus')}Adicionar</h2><label class="select full"><span class="sr">Tecnologia</span><select id="pl-add"><option value="">Escolha uma tecnologia</option>${SA.TECHS.map(t => `<option value="${t.id}">${esc(t.name)}</option>`).join('')}</select></label></div>
    ${goal ? `<div class="card"><h2>${ico('route')}Da sua trilha</h2><p class="muted">Próximos cursos de ${esc(goal.name)}:</p>${goal.courses.filter(c => SA.courseProg(c) < 1).slice(0,4).map(c => `<a class="mini-course" href="#curso-${c}"><b>${esc(SA.course(c).title)}</b>${SA.bar(SA.courseProg(c)*100)}</a>`).join('')}</div>` : ''}
  </aside></div>` :
  `<div class="card">${SA.empty('Seu plano está vazio. Ele é montado a partir das vagas que você quer: abra uma vaga no radar, analise uma vaga real ou adicione tecnologias aqui.', `<div class="row gap center"><a class="btn" href="#mercado">Abrir radar</a><a class="btn-ghost" href="#analisar">Analisar vaga</a></div>`)}</div>`);
  $('#pl-add')?.addEventListener('change', e => { if (e.target.value) { SA.addPlan(e.target.value, 'Adicionado manualmente') ? SA.toast('Adicionado ao plano') : SA.toast('Já está no plano'); SA.render(true); } });
};
A.planToggle = el => { const p = SA.S.plan.find(x => x.id===el.dataset.id); p.done = el.checked; SA.save(); if (p.done) SA.addXP(20, 'item do plano concluído'); SA.render(true); };
A.planDel = el => { SA.S.plan = SA.S.plan.filter(x => x.id!==el.dataset.id); SA.save(); SA.render(true); };

/* ======================= GUIA PARA CONSEGUIR VAGA ======================= */
P.carreira = main => {
  const S = SA.S;
  const steps = [['orientador','Escolha a área','target'],['trilhas','Siga a trilha','route'],['hackathons','Construa projetos','trophy'],['curriculo','Monte o currículo','file'],['mercado','Mire as vagas','radar'],['candidaturas','Candidate-se e meça','kanban'],['entrevista','Treine entrevistas','mic']];
  main.innerHTML = SA.head('Guia para conseguir sua vaga', 'O caminho completo, da escolha da área até a proposta, com guias práticos e as ferramentas da plataforma para cada etapa.') +
  `<ol class="journey">${steps.map(([h,t,i],k) => `<li><a href="#${h}"><span class="j-ico">${ico(i)}</span><small>Etapa ${k+1}</small><b>${t}</b></a></li>`).join('')}</ol>
  <div class="grid-guides">${SA.GUIDES.map(g => { const ck = S.guides[g.id] || []; const n = ck.filter(Boolean).length;
    return `<a class="guide-card" href="#guia-${g.id}"><small class="muted">${g.min} min de leitura</small><h3>${esc(g.t)}</h3><p>${esc(g.sum)}</p>${SA.bar(pct(n, g.check.length))}<small class="muted">${n}/${g.check.length} itens do checklist</small></a>`; }).join('')}</div>`;
};
P['guia-'] = (main, id) => {
  const g = SA.GUIDES.find(x => x.id===id); if (!g) return P.carreira(main);
  const ck = SA.S.guides[id] || []; const i = SA.GUIDES.indexOf(g); const nx = SA.GUIDES[i+1];
  main.innerHTML = `<nav class="crumbs"><a href="#carreira">Guia para conseguir vaga</a><span>/</span>${esc(g.t)}</nav>
  <div class="lesson-wrap"><article class="lesson"><header><p class="kicker">${g.min} min de leitura</p><h1>${esc(g.t)}</h1><p class="lead">${esc(g.sum)}</p></header>
  <div class="prose">${SA.md(g.body)}</div>
  ${nx ? `<div class="lesson-nav"><span></span><span></span><a class="btn-ghost" href="#guia-${nx.id}">${esc(nx.t)}${ico('right')}</a></div>` : ''}</article>
  <aside class="lesson-side"><div class="card sticky"><h2>${ico('check')}Checklist</h2><ul class="checklist">${g.check.map((c,k) => `<li><label><input type="checkbox" data-act="guideCk" data-id="${id}" data-k="${k}" ${ck[k]?'checked':''}>${esc(c)}</label></li>`).join('')}</ul></div></aside></div>`;
};
A.guideCk = el => { const g = SA.S.guides[el.dataset.id] = SA.S.guides[el.dataset.id] || []; g[+el.dataset.k] = el.checked; SA.save(); if (el.checked) SA.log(1); };
})();
