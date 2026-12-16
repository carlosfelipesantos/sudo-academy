/* sudo academy — prática: quiz, arena de código, hackathons, simulador de entrevista */
(() => {
const {$, $$, esc, ico, pct, dayKey, fmtDate, parseDay} = SA;
const P = SA.pages, A = SA.act;

/* ======================= QUIZ ======================= */
let QZ = null, QT = null;
P.quiz = main => {
  const S = SA.S;
  main.innerHTML = SA.head('Quiz', 'Teste o que aprendeu com explicação em cada resposta. 20 segundos por pergunta, XP por acerto e seu melhor resultado salvo.') +
  `<a class="card quick" href="#quiz-relampago"><div>${ico('zap','xl')}</div><div><h2>Quiz relâmpago</h2><p class="muted">10 perguntas sorteadas de todos os cursos. Bom para aquecer antes de uma entrevista.</p></div>${ico('right')}</a>
  <div class="grid-quiz">${SA.COURSES.map(c => { const q = S.quiz[c.id]; const t = SA.tech(c.tech);
    return `<a class="quiz-tile" href="#quiz-${c.id}" style="--c:${t.color}">${SA.logo(t.id,'md')}<b>${esc(c.title)}</b><small>${c.quiz.length} perguntas</small>${q?`<span class="score ${q.best===q.total?'full':''}">${q.best}/${q.total}</span>`:'<span class="score none">novo</span>'}</a>`; }).join('')}</div>`;
};
P['quiz-'] = (main, id) => {
  clearInterval(QT);
  if (QZ && QZ.saved && SA.prevRoute !== SA.curRoute) QZ = null;
  if (!QZ || QZ.id !== id || QZ.owner !== SA.S) {
    const pool = id === 'relampago' ? SA.COURSES.flatMap(c => c.quiz) : (SA.course(id)?.quiz || []);
    if (!pool.length) return P.quiz(main);
    QZ = {id, qs: [...pool].sort(() => .5 - Math.random()).slice(0, 10), i:0, ok:0, ans:null, answers:[], t0:Date.now(), owner:SA.S};
  }
  const title = id === 'relampago' ? 'Quiz relâmpago' : SA.course(id).title;
  if (QZ.i >= QZ.qs.length) return quizEnd(main, title);
  const q = QZ.qs[QZ.i];
  main.innerHTML = `<nav class="crumbs"><a href="#quiz">Quiz</a><span>/</span>${esc(title)}</nav>
  <div class="card center-card quiz-card"><div class="q-top"><span>Pergunta ${QZ.i+1} de ${QZ.qs.length}</span><span>${QZ.ok} acertos</span></div>
  <div class="timer"><i id="qt"></i></div>
  <h2>${esc(q.q)}</h2>
  <div class="opts col">${q.o.map((o,k) => `<button class="opt ${QZ.ans!==null?(k===q.a?'right':k===QZ.ans?'wrong':''):''}" ${QZ.ans!==null?'disabled':''} data-act="quizAns" data-k="${k}"><kbd>${'ABCD'[k]}</kbd>${esc(o)}</button>`).join('')}</div>
  ${QZ.ans!==null ? `<p class="fb ${QZ.ans===q.a?'ok':'no'}">${QZ.ans===-1?'<b>Tempo esgotado.</b> ':QZ.ans===q.a?'<b>Correto.</b> ':'<b>Não foi dessa vez.</b> '}${SA.inline(q.e)}</p>
  <div class="row end"><button class="btn" data-act="quizNext" autofocus>${QZ.i+1<QZ.qs.length?'Próxima':'Ver resultado'}${ico('right')}</button></div>` : ''}
  </div>`;
  if (QZ.ans === null) {
    const end = Date.now() + 20000, bar = $('#qt');
    QT = setInterval(() => { const left = end - Date.now(); if (!document.body.contains(bar)) return clearInterval(QT); bar.style.width = Math.max(0, left/200) + '%'; if (left <= 0) { clearInterval(QT); QZ.ans = -1; SA.render(true); } }, 100);
  }
};
document.addEventListener('keydown', e => {
  if (!QZ || !$('#modal').hidden || !location.hash.startsWith('#quiz-') || /INPUT|TEXTAREA/.test(document.activeElement.tagName)) return;
  const k = 'abcd'.indexOf(e.key.toLowerCase());
  if (k >= 0 && QZ.ans === null && QZ.qs[QZ.i]?.o[k]) $$('.opt')[k]?.click();
});
A.quizAns = el => { clearInterval(QT); const k = +el.dataset.k, q = QZ.qs[QZ.i]; QZ.ans = k; if (k === q.a) QZ.ok++; SA.render(true); };
A.quizNext = () => { QZ.answers[QZ.i]=QZ.ans; QZ.i++; QZ.ans = null; SA.render(true); };
A.quizAgain = () => { QZ = null; SA.render(true); };
function quizEnd(main, title) {
  const S = SA.S, n = QZ.qs.length, ok = QZ.ok;
  if (!QZ.saved) {
    QZ.saved = true; const prev = S.quiz[QZ.id];
    if (!prev || ok > prev.best) S.quiz[QZ.id] = {best:ok, total:n, ts:Date.now()};
    SA.save(); if (ok) SA.addXP(ok*5, 'quiz'); SA.checkBadges();
  }
  const secs = Math.round((Date.now() - QZ.t0)/1000);
  const best = S.quiz[QZ.id] || {best:ok, total:n};
  const course = SA.course(QZ.id);
  const missed = QZ.qs.map((q,i)=>({q,i,answer:QZ.answers[i]})).filter(({q,answer})=>q.a!==answer);
  const review = missed.length ? `<section class="quiz-review"><h2>Para revisar (${missed.length})</h2>
    ${missed.map(({q,i,answer})=>`<details class="card"><summary>${i+1}. ${esc(q.q)}</summary>
      <p class="no">${answer===-1?'Tempo esgotado':'Sua resposta foi “'+esc(q.o[answer])+'”'}</p>
      <p><b>Resposta correta</b> · ${esc(q.o[q.a])}</p>
      <p>${SA.inline(q.e)}</p>
      <a class="link" href="#curso-${q.course}">Revisar ${esc(SA.course(q.course).title)} ${ico('right')}</a>
    </details>`).join('')}</section>` : '';
  main.innerHTML = `<nav class="crumbs"><a href="#quiz">Quiz</a><span>/</span>${esc(title)}</nav>
  <div class="card center-card result"><div class="big-score">${SA.ring(ok/n, 140, ok+'/'+n)}</div>
  <h2>${ok===n?'Gabaritou!':ok/n>=.7?'Mandou bem':ok/n>=.4?'Bom começo':'Hora de revisar'}</h2>
  <p class="muted">${ok} de ${n} corretas em ${Math.floor(secs/60)} min ${secs%60} s · +${ok*5} XP · melhor resultado: ${best.best}/${best.total}</p>
  <div class="row gap center"><button class="btn" data-act="quizAgain">${ico('refresh')}Tentar de novo</button>${course?`<a class="btn-ghost" href="#curso-${course.id}">Revisar o curso</a>`:''}<a class="btn-ghost" href="#quiz">Outros quizzes</a></div></div>${review}`;
}

/* ======================= ARENA ======================= */
SA.ui.arenaDiff = SA.ui.arenaDiff || 'todos';
P.arena = main => {
  const S = SA.S; const diffs = ['todos','Fácil','Médio','Difícil'];
  const tags = [...new Set(SA.PROBLEMS.flatMap(p => p.tags))];
  const solved = Object.keys(S.solved).length;
  const by = d => SA.PROBLEMS.filter(p => p.diff===d);
  const daily = SA.PROBLEMS[SA.hash(dayKey()) % SA.PROBLEMS.length];
  main.innerHTML = SA.head('Arena de código', 'Problemas no estilo das entrevistas técnicas, resolvidos em JavaScript direto no navegador, com testes automáticos, dicas e solução comentada.') +
  `<div class="arena-top">
    <div class="card arena-stats">${SA.ring(solved/SA.PROBLEMS.length, 110, solved)}<div>${['Fácil','Médio','Difícil'].map(d => `<div class="hb"><span>${d}</span><div class="bar d-${SA.norm(d)}"><i style="width:${pct(by(d).filter(p => S.solved[p.id]).length, by(d).length)}%"></i></div><small>${by(d).filter(p => S.solved[p.id]).length}/${by(d).length}</small></div>`).join('')}</div></div>
    <a class="card daily-big" href="#problema-${daily.id}"><small>Problema do dia</small><h2>${esc(daily.t)}</h2><p class="muted">${esc(daily.diff)} · ${esc(daily.tags.join(', '))} · +${daily.xp} XP</p><span class="btn">${S.solved[daily.id]?'Resolvido · rever':'Resolver'}</span></a>
  </div>
  <div class="toolbar"><div class="seg">${diffs.map(d => `<button class="${SA.ui.arenaDiff===d?'on':''}" data-act="arenaDiff" data-v="${d}">${d==='todos'?'Todos':d}</button>`).join('')}</div><small class="muted">Padrões: ${tags.map(esc).join(' · ')}</small></div>
  <div class="card table-card"><table class="ptable"><thead><tr><th></th><th>Problema</th><th>Dificuldade</th><th>Padrões</th><th>XP</th></tr></thead><tbody>
  ${SA.PROBLEMS.filter(p => SA.ui.arenaDiff==='todos' || p.diff===SA.ui.arenaDiff).map(p => `<tr data-act="go" data-h="#problema-${p.id}" tabindex="0"><td>${S.solved[p.id]?`<span class="ok-ico">${ico('check')}</span>`:S.code[p.id]?'<span class="try-ico" title="Em andamento">•</span>':''}</td><td><a href="#problema-${p.id}">${esc(p.t)}</a></td><td><span class="diff d-${SA.norm(p.diff)}">${p.diff}</span></td><td class="muted">${esc(p.tags.join(', '))}</td><td>${p.xp}</td></tr>`).join('')}
  </tbody></table></div>`;
};
A.arenaDiff = el => { SA.ui.arenaDiff = el.dataset.v; SA.render(true); };

const WORKER = `onmessage = e => {
  const {code, fn, tests} = e.data; const res = [];
  let f;
  try { f = new Function(code + '\\n;return typeof ' + fn + ' === "function" ? ' + fn + ' : undefined;')(); }
  catch (err) { postMessage({error: 'Erro de sintaxe: ' + err.message}); return; }
  if (typeof f !== 'function') { postMessage({error: 'Função "' + fn + '" não encontrada. Mantenha o nome da função.'}); return; }
  const logs = []; console.log = (...a) => logs.push(a.map(x => typeof x === 'string' ? x : JSON.stringify(x)).join(' '));
  for (const [args, exp] of tests) {
    const t0 = performance.now();
    try { const got = f(...JSON.parse(JSON.stringify(args))); res.push({args, exp, got: got === undefined ? '__undef__' : got, ok: JSON.stringify(got) === JSON.stringify(exp), ms: performance.now() - t0}); }
    catch (err) { res.push({args, exp, err: err.message, ok: false}); }
  }
  postMessage({res, logs: logs.slice(0, 50)});
};`;
let wurl = null, curW = null, runSeq = 0;
function runTests(code, p, cb) {
  if (curW) { curW.terminate(); curW = null; }
  try { wurl = wurl || URL.createObjectURL(new Blob([WORKER], {type:'text/javascript'})); } catch (e) {}
  let w; try { w = curW = new Worker(wurl); } catch (e) { return cb({error:'Seu navegador bloqueou a execução isolada (Web Worker).'}); }
  const to = setTimeout(() => { w.terminate(); cb({error:'Tempo esgotado (3 s). Verifique loops infinitos.'}); }, 3000);
  w.onmessage = e => { clearTimeout(to); w.terminate(); cb(e.data); };
  w.onerror = e => { clearTimeout(to); w.terminate(); cb({error: e.message}); e.preventDefault(); };
  w.postMessage({code, fn:p.fn, tests:p.tests});
}
const PS = {};
P['problema-'] = (main, id) => {
  const p = SA.PROBLEMS.find(x => x.id===id); if (!p) return P.arena(main);
  const S = SA.S; const st = PS[id] = PS[id] || {hints:0, tries:0, sol:false};
  const code = S.code[id] ?? p.starter;
  main.innerHTML = `<nav class="crumbs"><a href="#arena">Arena</a><span>/</span>${esc(p.t)}</nav>
  <div class="ide">
    <section class="ide-left card"><div class="row between"><h1>${esc(p.t)}</h1>${S.solved[id]?`<span class="done-pill">${ico('check')}Resolvido</span>`:''}</div>
      <div class="row gap"><span class="diff d-${SA.norm(p.diff)}">${p.diff}</span>${p.tags.map(t => `<span class="tag">${esc(t)}</span>`).join('')}<span class="tag">+${p.xp} XP</span></div>
      <div class="prose">${SA.md(p.st)}</div>
      <h3>Exemplos</h3>${p.ex.map(([i,o]) => `<div class="example"><div><small>Entrada</small><code>${esc(i)}</code></div><div><small>Saída</small><code>${esc(o)}</code></div></div>`).join('')}
      <h3>Dicas</h3>${p.hints.slice(0, st.hints).map((h,i) => `<aside class="tip">${ico('bulb')}<p><b>Dica ${i+1}.</b> ${SA.inline(h)}</p></aside>`).join('')}
      ${st.hints < p.hints.length ? `<button class="btn-ghost sm" data-act="hint" data-id="${id}">${ico('bulb')}Mostrar dica ${st.hints+1} de ${p.hints.length}</button>` : ''}
      <h3>Solução comentada</h3>${st.sol || S.solved[id] ? `<div class="codeblock"><div class="cb-head"><span>javascript</span></div><pre><code>${SA.highlight(p.sol)}</code></pre></div>` :
        `<p class="muted">${st.tries ? 'Disponível agora, mas tente mais uma vez antes.' : 'Liberada depois da primeira execução.'}</p>${st.tries?`<button class="btn-ghost sm" data-act="showSol" data-id="${id}">${ico('eye')}Ver solução</button>`:''}`}
    </section>
    <section class="ide-right"><div class="editor card"><div class="ed-head"><span>${ico('code')}solucao.js</span><span class="muted">JavaScript · Ctrl+Enter executa</span></div>
      <div class="ed-body"><pre class="gutter" id="gut" aria-hidden="true"></pre><textarea id="ed" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="Editor de código">${esc(code)}</textarea></div>
      <div class="ed-foot"><button class="btn-ghost sm" data-act="resetCode" data-id="${id}">${ico('refresh')}Resetar</button><span class="grow"></span><button class="btn" data-act="runCode" data-id="${id}">${ico('play')}Executar testes</button></div></div>
      <div class="card console" id="out" role="status"><p class="muted">${ico('terminal')} Execute para ver o resultado dos ${p.tests.length} testes.</p></div></section>
  </div>`;
  const ed = $('#ed'), gut = $('#gut');
  const lines = () => { gut.textContent = ed.value.split('\n').map((_,i) => i+1).join('\n'); };
  lines();
  ed.addEventListener('input', () => { lines(); SA.S.code[id] = ed.value; SA.save(); });
  ed.addEventListener('scroll', () => gut.scrollTop = ed.scrollTop);
  ed.addEventListener('keydown', e => {
    if (e.key === 'Tab' && !e.shiftKey) { e.preventDefault(); const s = ed.selectionStart; ed.setRangeText('  ', s, ed.selectionEnd, 'end'); ed.dispatchEvent(new Event('input')); }
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); A.runCode({dataset:{id}}); }
    if (e.key === 'Enter' && !e.ctrlKey && !e.metaKey) { const s = ed.selectionStart; const line = ed.value.slice(0, s).split('\n').pop(); const ind = line.match(/^\s*/)[0] + (/[{[(]\s*$/.test(line) ? '  ' : ''); e.preventDefault(); ed.setRangeText('\n' + ind, s, ed.selectionEnd, 'end'); ed.dispatchEvent(new Event('input')); }
  });
};
A.hint = el => { PS[el.dataset.id].hints++; SA.render(true); };
A.showSol = el => { PS[el.dataset.id].sol = true; SA.render(true); };
A.resetCode = el => {
  const p = SA.PROBLEMS.find(x => x.id===el.dataset.id);
  if ($('#ed').value===p.starter) return;
  SA.modal('<h2>Restaurar o código inicial?</h2><p>Você perderá as alterações feitas neste desafio.</p><div class="row gap"><button class="btn-ghost" autofocus data-act="closeModal">Cancelar</button><button class="btn danger" id="reset-editor">Restaurar</button></div>');
  $('#reset-editor').onclick=()=>{ delete SA.S.code[p.id]; SA.save(); SA.closeModal(); SA.render(true); };
};
A.runCode = el => {
  const id = el.dataset.id, p = SA.PROBLEMS.find(x => x.id===id), code = $('#ed').value, out = $('#out');
  SA.S.code[id] = code; SA.save();
  out.innerHTML = `<p class="muted">${ico('timer')} Executando…</p>`;
  const my = ++runSeq, owner = SA.S;
  runTests(code, p, r => {
    if (my !== runSeq || owner !== SA.S) return;
    curW = null;
    const here = SA.route().param === id && document.body.contains(out);
    PS[id].tries++;
    if (!here) { if (!r.error && r.res.every(x => x.ok) && !SA.S.solved[id]) { SA.S.solved[id] = Date.now(); SA.save(); SA.addXP(p.xp, "problema resolvido"); } return; }
    if (r.error) { out.innerHTML = `<p class="fb no">${esc(r.error)}</p>`; return; }
    const ok = r.res.filter(x => x.ok).length, all = ok === r.res.length;
    const fmt = v => v === '__undef__' ? 'undefined' : JSON.stringify(v);
    out.innerHTML = `<div class="run-sum ${all?'ok':'no'}">${ico(all?'check':'x')}<b>${ok}/${r.res.length} testes passaram</b></div>
      <ol class="tests">${r.res.map((x,i) => `<li class="${x.ok?'ok':'no'}"><span>${ico(x.ok?'check':'x')}Teste ${i+1}</span><code>${esc(p.fn)}(${esc(x.args.map(a => JSON.stringify(a)).join(', '))})</code>${x.ok?`<small>${x.ms<1?'<1':Math.round(x.ms)} ms</small>`:`<div class="diffbox"><small>esperado</small><code>${esc(fmt(x.exp))}</code><small>${x.err?'erro':'recebido'}</small><code>${esc(x.err || fmt(x.got))}</code></div>`}</li>`).join('')}</ol>
      ${r.logs.length?`<details open><summary>console.log</summary><pre>${esc(r.logs.join('\n'))}</pre></details>`:''}`;
    if (all && !SA.S.solved[id]) { SA.S.solved[id] = Date.now(); SA.save(); SA.addXP(p.xp, 'problema resolvido'); const tag=document.createElement('span'); tag.className='done-pill'; tag.innerHTML=ico('check')+'Resolvido'; $('.ide-left .row').append(tag); }
  });
};

/* ======================= HACKATHONS ======================= */
SA.hackStatus = h => {
  const now = new Date(); now.setHours(0,0,0,0);
  const s = parseDay(h.start), e = parseDay(h.end); const days = d => Math.round((d - now) / 864e5);
  if (now < s) return {k:'breve', label:`Começa em ${days(s)} dias`, cls:'soon'};
  if (now <= e) { const d = days(e); return {k:'aberto', label: d ? `Aberto · termina em ${d} dia${d>1?'s':''}` : 'Aberto · último dia', cls:'open'}; }
  return {k:'fim', label:`Encerrado em ${fmtDate(h.end)}`, cls:'closed'};
};
P.hackathons = main => {
  const S = SA.S; const order = {aberto:0, breve:1, fim:2};
  const list = SA.HACKS.map(h => ({h, st:SA.hackStatus(h)})).sort((a,b) => order[a.st.k] - order[b.st.k]);
  main.innerHTML = SA.head('Hackathons e desafios', 'Projetos com prazo, critérios claros e banca: a forma mais rápida de construir portfólio com cara de trabalho real e de conhecer gente para formar time.') +
  `<div class="grid-hacks">${list.map(({h, st}) => { const me = S.hack[h.id];
    return `<a class="hack-card ${st.cls}" href="#hack-${h.id}" style="--c:${h.color}"><div class="hk-photo">${SA.photo('h-'+h.id)}</div><div class="hk-band"><span class="status">${esc(st.label)}</span><b>+${h.xp} XP</b></div>
    <h2>${esc(h.t)}</h2><p>${esc(h.brief)}</p><div class="chips">${h.stack.map(t => `<span class="chip">${SA.logo(t,'sm')}${esc(SA.tech(t).name)}</span>`).join('')}</div>
    <div class="row between"><small class="muted">${fmtDate(h.start)} → ${fmtDate(h.end)} · ${esc(h.team)}</small>${me?`<span class="tag acc">${me.submitted?'Entregue':'Inscrito'}</span>`:''}</div></a>`; }).join('')}</div>`;
};
P['hack-'] = (main, id) => {
  const h = SA.HACKS.find(x => x.id===id); if (!h) return P.hackathons(main);
  const S = SA.S, st = SA.hackStatus(h), me = S.hack[id];
  const s = parseDay(h.start), e = parseDay(h.end), now = new Date(); const prog = Math.max(0, Math.min(1, (now - s) / (e - s)));
  main.innerHTML = `<nav class="crumbs"><a href="#hackathons">Hackathons</a><span>/</span>${esc(h.t)}</nav><figure class="cover">${SA.photo('h-'+h.id)}</figure>
  <header class="page-head" style="--c:${h.color}"><div><span class="status-pill ${st.cls}">${esc(st.label)}</span><h1>${esc(h.t)}</h1><p class="lead">${esc(h.brief)}</p>
  <div class="row gap">${st.k==='fim' ? '<span class="muted">Inscrições encerradas.</span>' : me ? `<span class="done-pill">${ico('check')}Você está inscrito${me.team?' · '+esc(me.team):''}</span>` : `<button class="btn" data-act="hackJoin" data-id="${id}">${ico('flag')}Inscrever-me · +50 XP</button>`}</div></div></header>
  <div class="card"><div class="timeline"><div><b>${fmtDate(h.start)}</b><small>Abertura</small></div><div class="tl-bar">${SA.bar(prog*100)}</div><div><b>${fmtDate(h.end)}</b><small>Entrega</small></div></div></div>
  <div class="grid-2">
    <div class="card"><h2>${ico('flag')}Entregáveis</h2><ul class="checks">${h.req.map(r => `<li>${ico('check')}${esc(r)}</li>`).join('')}</ul><p class="muted">Time: ${esc(h.team)}</p></div>
    <div class="card"><h2>${ico('chart')}Critérios de avaliação</h2><div class="hbars">${h.rubric.map(([r,w]) => `<div class="hb"><span>${esc(r)}</span><div class="bar"><i style="width:${w}%"></i></div><small>${w}%</small></div>`).join('')}</div></div>
  </div>
  <div class="grid-2">
    <div class="card"><h2>${ico('cube')}Stack sugerida</h2><div class="chips">${h.stack.map(t => SA.chip(t, SA.knows(t)?'have':'')).join('')}</div>
      <p class="note">Falta alguma? ${h.stack.filter(t => !SA.knows(t)).map(t => SA.tech(t).courses[0] ? `<a href="#curso-${SA.tech(t).courses[0]}">${esc(SA.tech(t).name)}</a>` : esc(SA.tech(t).name)).join(', ') || 'Você já tem todas.'}</p></div>
    <div class="card"><h2>${ico('users')}Mural de times</h2><ul class="plain">${SA.TEAMMATES.filter(x => x.h===id).concat(SA.TEAMMATES.filter(x => x.h!==id)).slice(0,3).map(x => `<li><b>${esc(x.n)}</b> <span class="muted">${esc(x.r)}</span><span>${esc(x.l)}</span></li>`).join('')}</ul><p class="note">Perfis de exemplo para demonstrar o mural.</p></div>
  </div>
  ${me ? `<section class="card"><h2>${ico('file')}Sua entrega</h2><form id="hk-f" class="form grid-form">
    <label>Nome do time<input id="hk-team" value="${esc(me.team||'')}"></label>
    <label>Repositório<input id="hk-repo" type="url" placeholder="https://github.com/…" value="${esc(me.repo||'')}"></label>
    <label>Demo<input id="hk-demo" type="url" placeholder="https://…" value="${esc(me.demo||'')}"></label>
    <label class="full">Descrição do projeto<textarea id="hk-desc" rows="4" placeholder="Problema, solução, stack e resultado">${esc(me.desc||'')}</textarea></label>
    <div class="full row gap"><button class="btn" type="submit" ${st.k==='fim'?'disabled':''}>${me.submitted?'Atualizar entrega':'Enviar entrega · +300 XP'}</button><small class="muted">A entrega vira um projeto no seu currículo automaticamente.</small></div></form></section>` : ''}`;
  $('#hk-f')?.addEventListener('submit', ev => {
    ev.preventDefault(); const m = S.hack[id]; const first = !m.submitted;
    Object.assign(m, {team:$('#hk-team').value.trim(), repo:$('#hk-repo').value.trim(), demo:$('#hk-demo').value.trim(), desc:$('#hk-desc').value.trim(), submitted:true});
    SA.save(); if (first) SA.addXP(300, 'entrega no hackathon'); else SA.toast('Entrega atualizada'); SA.render(true);
  });
};
A.hackJoin = el => { SA.S.hack[el.dataset.id] = {joined:dayKey(), team:'', repo:'', demo:'', desc:'', submitted:false}; SA.save(); SA.addXP(50, 'inscrição no hackathon'); SA.render(true); };

/* ======================= SIMULADOR DE ENTREVISTA ======================= */
let IV = {area:'todas', type:'todas', i:0, t:null};
P.entrevista = main => {
  const S = SA.S;
  const pool = SA.INTERVIEW.filter(q => (IV.type==='todas' || q.type===IV.type) && (IV.area==='todas' || q.area===IV.area || q.area==='todas'));
  const q = pool[IV.i % pool.length];
  const areas = ['todas', ...new Set(SA.INTERVIEW.map(q => q.area).filter(a => a!=='todas'))];
  main.innerHTML = SA.head('Simulador de entrevista', 'Perguntas reais de processos seletivos de TI. Responda por escrito com o cronômetro ligado, avalie-se com o checklist e guarde seu banco de respostas.') +
  `<div class="toolbar"><div class="seg">${[['todas','Todas'],['comportamental','Comportamentais'],['tecnica','Técnicas']].map(([v,t]) => `<button class="${IV.type===v?'on':''}" data-act="ivType" data-v="${v}">${t}</button>`).join('')}</div>
  <label class="select">Área<select id="iv-area">${areas.map(a => `<option value="${a}" ${IV.area===a?'selected':''}>${a==='todas'?'Todas':esc(SA.area(a)?.name||a)}</option>`).join('')}</select></label></div>
  <div class="split"><section class="card iv-card">
    <div class="row between"><span class="tag">${q.type==='tecnica'?'Técnica':'Comportamental'}${q.area!=='todas'?' · '+esc(SA.area(q.area)?.name||q.area):''}</span><span class="iv-timer" id="iv-t">02:00</span></div>
    <h2>${esc(q.q)}</h2>
    <textarea id="iv-ans" rows="8" placeholder="Escreva como falaria na entrevista. Dica: para comportamentais use Situação → Tarefa → Ação → Resultado."></textarea>
    <fieldset class="star"><legend>Autoavaliação</legend>${(q.type==='tecnica'?['Respondi o que foi perguntado','Dei um exemplo concreto','Citei trade-offs ou limitações','Fui claro e organizado']:['Situação e contexto claros','Deixei claro o MEU papel','Ações específicas','Resultado com número ou impacto']).map((x,i) => `<label><input type="checkbox" class="iv-c" id="iv-c${i}">${x}</label>`).join('')}</fieldset>
    <details class="hint"><summary>${ico('bulb')}O que quem entrevista procura</summary><p>${esc(q.hint)}</p></details>
    <div class="row gap"><button class="btn" data-act="ivSave" data-q="${q.id}">${ico('check')}Salvar resposta · +15 XP</button><button class="btn-ghost" data-act="ivNext">Próxima pergunta${ico('right')}</button></div>
  </section><aside class="stack-col"><div class="card"><h2>${ico('book')}Seu banco de respostas</h2>
    ${S.interviews.length ? `<ul class="plain iv-hist">${S.interviews.slice().reverse().slice(0,8).map(r => { const qq = SA.INTERVIEW.find(x => x.id===r.qid); return `<li><b>${esc(qq?.q||'')}</b><span class="muted">${fmtDate(r.date)} · ${r.score}/4 no checklist</span><details><summary>Ver resposta</summary><p>${esc(r.ans)}</p></details></li>`; }).join('')}</ul>` : '<p class="muted">Suas respostas salvas aparecem aqui para revisar antes das entrevistas.</p>'}
    <a class="link" href="#guia-comportamental">Guia: método STAR</a></div></aside></div>`;
  $('#iv-area').addEventListener('change', e => { IV.area = e.target.value; IV.i = 0; SA.render(true); });
  clearInterval(IV.t); const end = Date.now() + 120000;
  IV.t = setInterval(() => { const el = $('#iv-t'); if (!el) return clearInterval(IV.t); const l = Math.max(0, end - Date.now()); el.textContent = `${SA.pad(Math.floor(l/60000))}:${SA.pad(Math.floor(l/1000)%60)}`; el.classList.toggle('late', l < 20000); if (!l) clearInterval(IV.t); }, 500);
};
A.ivType = el => { IV.type = el.dataset.v; IV.i = 0; SA.render(true); };
A.ivNext = () => { IV.i++; SA.render(true); };
A.ivSave = el => {
  const ans = $('#iv-ans').value.trim(); if (ans.length < 30) return SA.toast('Escreva uma resposta um pouco mais completa');
  const score = $$('.iv-c').filter(c => c.checked).length;
  SA.S.interviews.push({qid:el.dataset.q, ans, score, date:dayKey()}); SA.save(); SA.addXP(15, 'resposta de entrevista'); IV.i++; SA.render(true);
};
})();
