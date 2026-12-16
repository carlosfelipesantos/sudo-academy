/* sudo academy — páginas de aprendizado */
(() => {
const {$, $$, esc, ico, pct, dayKey, addDays, fmtDate, parseDay} = SA;
const P = SA.pages, A = SA.act;
SA.ui = SA.ui || {catKind:'todos', catQ:'', courseLvl:'todos', courseQ:''};

/* ======================= INÍCIO ======================= */
function heroVisual(track, next) {
  const S = SA.S, L = SA.levelOf(S.xp);
  if (SA.skin === 'terminal') {
    const tp = track ? Math.round(SA.trackProg(track.id)*100) : 0;
    const blocks = Math.round(tp/5);
    return `<div class="term" aria-label="Resumo do seu progresso">
      <div class="term-bar"><i></i><i></i><i></i><span>${esc(S.profile.handle||'visitante')}@sudo: ~</span></div>
      <pre><span class="t-p">$</span> sudo academy status
<span class="t-k">usuário  </span> ${esc(S.profile.name||'visitante')}
<span class="t-k">nível    </span> ${L.lv} · ${esc(L.name)} (${S.xp} xp)
<span class="t-k">sequência</span> ${SA.streak()} dias
<span class="t-k">trilha   </span> ${esc(track?track.name:'nenhuma — rode o orientador')}
<span class="t-k">progresso</span> [<span class="t-g">${'█'.repeat(blocks)}</span>${'░'.repeat(20-blocks)}] ${tp}%
<span class="t-k">aulas    </span> ${Object.keys(S.done).length}/${SA.LESSONS.length}
<span class="t-k">arena    </span> ${Object.keys(S.solved).length}/${SA.PROBLEMS.length} resolvidos

<span class="t-p">$</span> sudo academy next
${next?`<span class="t-g">→</span> ${esc(SA.course(next.course).title)} / aula ${next.n}: ${esc(next.t)}`:'<span class="t-g">✓</span> trilha concluída'}
<span class="t-p">$</span> <span class="caret"></span></pre></div>`;
  }
  /* blueprint: planta da trilha */
  const cs = track ? track.courses : SA.TRACKS[0].courses;
  const W = 560, n = cs.length, rows = Math.ceil(n/4), H = 80 + (rows-1)*130 + 70;
  const pts = cs.map((c,i) => { const col = i % 4, row = Math.floor(i/4); const x = 70 + (row%2 ? 3-col : col)*140; const y = 80 + row*130; return [x,y,c,row]; });
  const path = pts.map(([x,y],i) => (i?'L':'M')+x+' '+y).join(' ');
  const svg = `<svg viewBox="0 0 ${W} ${H}" role="img">
      <defs><pattern id="bp-grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" class="bp-line"/></pattern></defs>
      <rect width="100%" height="100%" fill="url(#bp-grid)"/>
      <path d="${path}" class="bp-path"/>
      ${pts.map(([x,y,c,row],i) => { const p = SA.courseProg(c); const co = SA.course(c);
        return `<a href="#curso-${c}"><g class="bp-node ${p===1?'done':p>0?'doing':''}">${SA.skin==='pro'?`<rect x="${x-24}" y="${y-24}" width="48" height="48"/>${p>0&&p<1?`<rect x="${x-24}" y="${y+20}" width="${48*p}" height="4" class="bp-bar"/>`:""}`:`<circle cx="${x}" cy="${y}" r="26"/>${p>0&&p<1?`<circle cx="${x}" cy="${y}" r="26" class="bp-prog" stroke-dasharray="${163*p} 200" transform="rotate(-90 ${x} ${y})"/>`:""}`}<text x="${x}" y="${y+5}" text-anchor="middle" class="bp-n">${i+1}</text><text x="${x}" y="${row%2?y+50:y-38}" text-anchor="middle" class="bp-l">${esc(co.title.split(/[:—]| do | para | na | com /)[0].slice(0,22))}</text></g></a>`; }).join('')}
    </svg>`;
  if (SA.skin === 'pro') {
    const tp = track ? Math.round(SA.trackProg(track.id)*100) : 0;
    return `<div class="ws" aria-label="Mapa da sua trilha">
      <div class="ws-bar"><i></i><i></i><i></i><span>~/trilhas/${esc(track?track.id:'frontend')}</span><b>${tp}%</b></div>
      <div class="ws-map">${svg}</div>
      <div class="ws-term"><span class="t-p">$</span> sudo academy next <span class="t-g">→</span> ${next?`${esc(SA.course(next.course).title)} · aula ${next.n}`:'trilha concluída'}<span class="caret"></span></div></div>`;
  }
  return `<figure class="blueprint-fig" aria-label="Planta da sua trilha">${svg}<figcaption>Planta da trilha ${esc(track?track.name:'Frontend')} · círculos preenchidos mostram o progresso</figcaption></figure>`;
}
P.painel = main => {
  const S = SA.S, L = SA.levelOf(S.xp), now = Date.now(), DAY = 864e5;
  const p = S.profile, first = (p.name || '').split(' ')[0];
  const track = SA.track(p.goal) || null;
  const area = track ? (SA.area(track.area) || SA.AREAS.find(a => a.track === track.id)) : null;
  const next = track ? SA.nextLesson(track.courses) : SA.nextLesson(['git','html-css','js']);
  const rel = ts => { const d = Math.floor((now - ts) / DAY); return d <= 0 ? 'hoje' : d === 1 ? 'ontem' : `há ${d} dias`; };
  const dts = s => parseDay(s).getTime();

  /* sem perfil: a tela é um convite, não um painel vazio */
  if (!p.name) {
    main.innerHTML = `<section class="me-empty"><div>
      <p class="kicker">Primeiro acesso</p>
      <h1>Configure seus estudos</h1>
      <p class="lead">Escolha uma trilha e defina quanto tempo quer dedicar aos estudos. Você pode mudar essas opções no perfil.</p>
      <ol class="me-steps"><li><b>Seu objetivo</b><span>A área em que você quer trabalhar, ou o teste do orientador se ainda não sabe.</span></li><li><b>Seu ritmo</b><span>Quantas horas por semana você tem. O plano se ajusta a isso.</span></li><li><b>Seu ponto de partida</b><span>O que você já sabe, para não estudar o que já domina.</span></li></ol>
      <div class="row gap"><button class="btn" data-act="onboard">Montar minha jornada</button><a class="btn-ghost" href="#orientador">Ainda não sei a área</a></div></div>
      <div class="me-media">${SA.photo('welcome', 'me-photo')}</div></section>`;
    return;
  }

  /* prontidão para a vaga-alvo */
  const core = area ? area.core : [];
  const have = core.filter(SA.knows), miss = core.filter(t => !SA.knows(t));
  const tp = track ? SA.trackProg(track.id) : 0;
  const cv = S.resumeScore || 0;
  const ready = Math.round((core.length ? have.length / core.length : 0) * 50 + tp * 30 + cv / 100 * 20);
  const minsLeft = track ? track.courses.flatMap(c => SA.course(c).lessons).filter(l => !S.done[l.id]).reduce((s,l) => s + l.min*3, 0) : 0;
  const weeks = Math.max(1, Math.ceil(minsLeft / 60 / (p.hours || 8)));
  const eta = addDays(new Date(), weeks * 7).toLocaleDateString('pt-BR', {month:'long', year:'numeric'});
  const tname = id => SA.tech(id)?.name || id;

  /* área de vagas do usuário: requisito que mais aparece e ele não tem */
  const areaJobs = SA.JOBS.filter(j => track && (j.area === track.area || SA.area(j.area)?.track === track.id));
  const freq = {}; areaJobs.forEach(j => j.must.forEach(t => { if (!SA.knows(t)) freq[t] = (freq[t]||0) + 1; }));
  const gap = Object.entries(freq).sort((a,b) => b[1]-a[1])[0];
  const cover = areaJobs.filter(j => j.must.every(SA.knows)).length;
  const coverAfter = gap ? areaJobs.filter(j => j.must.every(t => t === gap[0] || SA.knows(t))).length : cover;

  /* ritmo da semana */
  const lastDone = Math.max(0, ...Object.values(S.done));
  const todayN = S.act[dayKey()] || 0, streak = SA.streak();
  const week = [...Array(7)].map((_,i) => S.act[dayKey(addDays(new Date(), i-6))] || 0);
  const wk = ts => ts > now - 7*DAY;
  const weekMin = SA.weekMinutes();
  const goalMin = (p.hours || 8) * 60, weekPct = Math.min(1, weekMin / goalMin);
  const hrs = m => (Math.round(m / 6) / 10).toLocaleString('pt-BR');
  const wins = {
    aulas: Object.values(S.done).filter(wk).length,
    probs: Object.values(S.solved).filter(wk).length,
    dias: week.filter(Boolean).length,
    certs: S.certs.filter(c => wk(dts(c.date))).length,
  };

  /* próxima conquista: a que está mais perto de sair */
  const nDone = Object.keys(S.done).length;
  const BP = {'first-lesson':[nDone,1], 'ten-lessons':[nDone,10], 'fifty-lessons':[nDone,50], solver:[Object.keys(S.solved).length,3], streak7:[streak,7], applied:[S.apps.length,5], interview:[(S.interviews||[]).length,5], cards:[S.cardReviews||0,30], resume:[cv,80]};
  const earned = S.badges || {};
  const nextBadge = SA.BADGES.filter(b => !earned[b.id] && BP[b.id]).map(b => ({b, cur:BP[b.id][0], goal:BP[b.id][1]})).sort((x,y) => y.cur/y.goal - x.cur/x.goal)[0];
  const lastBadge = Object.entries(earned).sort((a,b) => b[1] < a[1] ? -1 : 1).map(([id,d]) => ({b:SA.BADGES.find(x => x.id === id), d})).find(x => x.b);

  /* lembretes de hoje: poucos, gentis, com motivo */
  const openApps = S.apps.filter(a => !a.closed);
  const todo = [];
  if (streak && !todayN) todo.push(['flame', `Mantenha seus ${streak} dias seguidos`, 'Uma aula curta ou um problema da Arena já conta para hoje.', next ? `#aula-${next.id}` : '#arena', 'Estudar']);
  openApps.filter(a => a.stage === 3).forEach(a => todo.push(['mic', `Entrevista final na ${a.co}`, 'Você chegou longe. Treine as perguntas mais comuns no simulador.', '#entrevista', 'Treinar']));
  openApps.filter(a => a.stage === 2).forEach(a => todo.push(['code', `Etapa técnica na ${a.co}`, a.notes || 'Revise os fundamentos pedidos na vaga.', a.jobId ? `#vaga-${a.jobId}` : '#candidaturas', 'Ver vaga']));
  openApps.filter(a => a.stage === 0 && !a.resp && now - dts(a.date) > 7*DAY).slice(0,1).forEach(a => todo.push(['refresh', `A ${a.co} ainda não respondeu`, 'Um follow-up curto e educado costuma destravar a resposta.', '#guia-processo', 'Como escrever']));
  Object.entries(S.hack || {}).filter(([,h]) => !h.submitted).forEach(([id]) => { const h = SA.HACKS.find(x => x.id === id); if (!h) return; const st = SA.hackStatus(h); if (st.k === 'aberto') { const l = st.label.replace('Aberto · ', ''); todo.push(['trophy', `Entrega do ${h.t}`, `${l[0].toUpperCase()}${l.slice(1)}. Seu time: ${(S.hack[id].team || 'só você').replace(/\.$/, '')}.`, `#hack-${id}`, 'Abrir']); } });
  const due = SA.CARDS.filter(c => !S.cards[c.id] || S.cards[c.id].due <= now).length;
  if (due) todo.push(['layers', `${due} flashcards esperando revisão`, 'Cinco minutos hoje fazem o conteúdo ficar na memória.', '#flashcards', '5 min']);
  if (cv && cv < 75) todo.push(['file', `Seu currículo está com nota ${cv}`, 'Acima de 75 ele passa melhor pelos filtros automáticos.', '#curriculo', 'Melhorar']);

  /* histórico do próprio usuário */
  const ev = [
    ...Object.entries(S.done).map(([id, ts]) => ({ts, t:`Concluiu “${SA.lesson(id)?.t || id}”`, s:SA.course(SA.lesson(id)?.course)?.title || '', i:'check'})),
    ...S.certs.map(c => ({ts:dts(c.date), t:`Recebeu o certificado de ${SA.course(c.ref)?.title || c.ref}`, s:c.code, i:'award'})),
    ...Object.entries(S.solved).map(([id, ts]) => ({ts, t:`Resolveu ${SA.PROBLEMS.find(x => x.id === id)?.t || id}`, s:'Arena de código', i:'code'})),
    ...S.apps.map(a => ({ts:dts(a.date), t:`Candidatou-se na ${a.co}`, s:a.role, i:'kanban'})),
  ].sort((a,b) => b.ts - a.ts);
  const firstTs = ev.length ? ev[ev.length-1].ts : now;
  const jobs = areaJobs.map(j => ({j, m:SA.match(j)})).sort((a,b) => b.m - a.m).slice(0,3);
  const stageN = [0,1,2,3,4].map(i => openApps.filter(a => a.stage === i).length);

  /* saudação e frase de abertura: primeiro o que ele já conquistou */
  const hr = new Date().getHours();
  const hello = hr < 5 ? 'Boa noite' : hr < 12 ? 'Bom dia' : hr < 18 ? 'Boa tarde' : 'Boa noite';
  const lead = track
    ? `Você já percorreu <b>${Math.round(tp*100)}%</b> da trilha ${esc(track.name)} e tem <b>${have.length} de ${core.length}</b> requisitos que as vagas de ${esc(area.name)} pedem. ${miss.length === 0 ? 'O básico está coberto: agora é caprichar no portfólio.' : miss.length === 1 ? `Falta só ${esc(tname(miss[0]))}.` : 'Um passo de cada vez.'}`
    : 'Seu próximo passo é escolher uma área. O teste do orientador leva uns 3 minutos e monta a trilha para você.';

  /* aula para continuar */
  const nc = next ? SA.course(next.course) : null;
  const ncDone = nc ? nc.lessons.filter(l => S.done[l.id]).length : 0;

  main.innerHTML = `
  ${S.demo ? `<div class="banner">${ico('eye')}<p><b>Perfil de exemplo.</b> Os dados abaixo são do Alex, para mostrar como a tela fica com uso real.</p><button class="btn" data-act="onboard">Usar com meu perfil</button></div>` : ''}

  <section class="me-hello">
    <div class="me-id">
      ${SA.avatar(p, 56)}
      <div>
        <p class="kicker">${new Date().toLocaleDateString('pt-BR', {weekday:'long', day:'numeric', month:'long'})}</p>
        <h1>Meu progresso</h1>
        <p class="lead">${lead}</p>
      </div>
    </div>
    <div class="me-level">
      <div class="me-level-top"><span>Nível ${L.lv}</span><b>${esc(L.name)}</b></div>
      ${SA.bar((S.xp - L.cur) / (L.next - L.cur) * 100)}
      <small>${S.xp} XP · faltam ${L.next - S.xp} para ${esc(SA.LEVELS[Math.min(L.lv+1, SA.LEVELS.length-1)])}</small>
    </div>
  </section>

  <section class="me-top">
    ${next ? `<a class="card me-continue" href="#aula-${next.id}">
      <div class="mc-logo">${SA.logo(nc.tech, 'xl')}</div>
      <div class="mc-body">
        <p class="kicker">${lastDone ? `Continue de onde parou · ${rel(lastDone)}` : 'Sua primeira aula'}</p>
        <h2>${esc(next.t)}</h2>
        <p class="muted">${esc(nc.title)} · aula ${next.n} de ${nc.lessons.length} · ${next.min} min</p>
        <div class="mc-prog">${SA.bar(ncDone / nc.lessons.length * 100)}<small>${ncDone} de ${nc.lessons.length} aulas do curso</small></div>
      </div>
      <span class="btn mc-go">${ico('play')}Continuar</span>
    </a>` : `<div class="card me-continue done">
      <div class="mc-logo">${ico('award')}</div>
      <div class="mc-body"><p class="kicker">Trilha concluída</p><h2>Você terminou ${esc(track?.name || 'a trilha')}.</h2><p class="muted">Seu certificado já está no perfil. Que tal um hackathon para o portfólio?</p></div>
      <a class="btn mc-go" href="#hackathons">Ver hackathons</a></div>`}

    <article class="card me-week2">
      <header><h2>Últimos 7 dias</h2><span class="muted">meta de ${p.hours || 8} h</span></header>
      <div class="mw-body">
        ${SA.ring(weekPct, 92, `${Math.round(weekPct*100)}%`)}
        <div><b>${hrs(weekMin)} h</b> de ${p.hours || 8} h estudadas<br><span class="muted">${weekPct >= 1 ? 'Meta batida. Pode descansar sem culpa.' : `Faltam ${hrs(goalMin - weekMin)} h: ${(goalMin - weekMin) / 7 < 60 ? "menos de 1 h" : "cerca de " + Math.round((goalMin - weekMin) / 420) + " h"} por dia, sem pressa.`}</span></div>
      </div>
      <ol class="mw-days">${week.map((n,i) => { const d = addDays(new Date(), i-6); return `<li class="${n?'on':''} ${i===6?'today':''}" title="${n} atividade${n===1?'':'s'}"><i>${n ? ico('check') : ''}</i><small>${d.toLocaleDateString('pt-BR',{weekday:'short'}).slice(0,3)}</small></li>`; }).join('')}</ol>
      <p class="mw-streak">${ico('flame')}${streak ? `<span><b>${streak} dia${streak>1?'s':''}</b> seguidos estudando${todayN ? ', incluindo hoje.' : '. Hoje ainda dá tempo.'}</span>` : '<span>Comece uma sequência hoje: uma aula já conta.</span>'}</p>
    </article>
  </section>

  <section class="card me-wins">
    <header><h2>Nos últimos 7 dias</h2>${wins.aulas + wins.probs ? '<span class="muted">bom trabalho</span>' : ''}</header>
    <div class="wins">
      <div><b>${wins.aulas}</b><small>aula${wins.aulas===1?'':'s'} concluída${wins.aulas===1?'':'s'}</small></div>
      <div><b>${wins.dias}</b><small>dia${wins.dias===1?'':'s'} com estudo</small></div>
      <div><b>${wins.probs}</b><small>problema${wins.probs===1?'':'s'} resolvido${wins.probs===1?'':'s'}</small></div>
      <div><b>${S.certs.length}</b><small>certificado${S.certs.length===1?'':'s'} no total</small></div>
      ${nextBadge ? `<div class="win-badge">${ico('award')}<span><small>Próxima conquista</small><b>${esc(nextBadge.b.t)}</b>${SA.bar(nextBadge.cur / nextBadge.goal * 100)}<small>${Math.min(nextBadge.cur, nextBadge.goal)} de ${nextBadge.goal} · ${esc(nextBadge.b.d.toLowerCase())}</small></span></div>` : ''}
    </div>
    ${lastBadge ? `<p class="win-last">${ico('star')}Última conquista: <b>${esc(lastBadge.b.t)}</b> · ${esc(lastBadge.b.d.toLowerCase())}. <a class="link" href="#perfil">Ver todas</a></p>` : ''}
  </section>

  <section class="me-grid">
    <article class="card me-today">
      <header><h2>Lembretes</h2>${todo.length ? `<span class="muted">${todo.length} ${todo.length===1?'item':'itens'}</span>` : ''}</header>
      ${todo.length ? `<ol class="todo">${todo.slice(0,3).map(row).join('')}</ol>
      ${todo.length > 3 ? `<details class="todo-more"><summary>Ver mais ${todo.length-3}</summary><ol class="todo">${todo.slice(3).map(row).join('')}</ol></details>` : ''}` : `<div class="me-calm">${ico('check')}<p><b>Tudo em dia.</b><br><span class="muted">Nada pendente por aqui. Se sobrar tempo, a <a href="#arena">Arena</a> tem problemas novos.</span></p></div>`}
    </article>

    <article class="card me-req">
      <header><h2>Rumo à vaga</h2>${area ? `<a class="link" href="#area-${area.id}">${esc(area.name)}</a>` : ''}</header>
      ${area ? `<div class="me-score"><b>${ready}<small>%</small></b><span>do caminho até<br>${esc(area.name)} Júnior</span></div>
      ${SA.bar(ready)}
      <ul class="req">${core.map(t => { const k = SA.knows(t); return `<li class="${k?'have':'next'}">${k ? ico('check') : '<i class="req-dot"></i>'}<a href="#tech-${t}">${esc(tname(t))}</a><small>${k ? 'você tem' : (gap && gap[0] === t ? 'próximo passo' : 'a estudar')}</small></li>`; }).join('')}</ul>
      <div class="me-impact"><p>Você já atende a <b>${cover} de ${areaJobs.length}</b> vagas da sua área no radar.${gap && coverAfter > cover ? ` Com <a href="#tech-${gap[0]}">${esc(tname(gap[0]))}</a>, passam a ser <b>${coverAfter}</b>.` : ''}</p>${area.salary ? `<p class="muted">Referência para júnior: R$ ${area.salary[0].toLocaleString('pt-BR')} mil por mês. Previsão de fim da trilha: ${eta}.</p>` : ''}</div>` : `<p class="muted">Escolha uma área para ver o que as vagas pedem.</p><a class="btn" href="#orientador">${ico('target')}Fazer o teste do orientador</a>`}
    </article>
  </section>

  ${track ? `<section class="card me-track">
    <header><h2>Sua trilha: ${esc(track.name)}</h2><a class="link" href="#trilha-${track.id}">Ver trilha</a></header>
    ${heroVisual(track, next)}
  </section>` : ''}

  <section class="me-grid">
    <article class="card">
      <header><h2>Suas candidaturas</h2><a class="link" href="#candidaturas">Abrir quadro</a></header>
      ${S.apps.length ? `<div class="pipe">${['Enviadas','RH','Técnica','Final','Oferta'].map((n,i) => `<div class="${stageN[i]?'on':''}"><b>${stageN[i]}</b><small>${n}</small></div>`).join('')}</div>
      <ul class="mini-list">${openApps.slice().sort((a,b) => b.stage - a.stage).slice(0,4).map(a => `<li><b>${esc(a.co)}</b><span>${esc(a.role)}</span><em>${['Enviada','Conversa com RH','Etapa técnica','Entrevista final','Oferta'][a.stage]}</em></li>`).join('')}</ul>` : `<p class="muted">Quando começar a se candidatar, registre aqui. Assim fica fácil ver em que etapa cada processo está.</p><a class="btn-ghost" href="#candidaturas">Registrar a primeira</a>`}
    </article>
    <article class="card">
      <header><h2>Sua evolução</h2><a class="link" href="#perfil">Perfil</a></header>
      ${ev.length ? `<p class="muted">Desde ${new Date(firstTs).toLocaleDateString('pt-BR', {day:'numeric', month:'long'})}: ${nDone} aulas, ${S.certs.length} certificado${S.certs.length===1?'':'s'}, ${Object.keys(S.solved).length} problema${Object.keys(S.solved).length===1?'':'s'} resolvido${Object.keys(S.solved).length===1?'':'s'}.</p>
      <ol class="me-tl">${ev.slice(0,5).map(e => `<li>${ico(e.i)}<div><b>${esc(e.t)}</b><small>${esc(e.s)}</small></div><time>${rel(e.ts)}</time></li>`).join('')}</ol>` : '<p class="muted">Seu histórico aparece aqui conforme você estuda.</p>'}
    </article>
  </section>

  ${jobs.length ? `<section class="card">
    <header><h2>Vagas mais próximas do seu perfil</h2><a class="link" href="#mercado">Radar do mercado</a></header>
    <div class="jobs-mini">${jobs.map(({j,m}) => SA.jobRow(j, m)).join('')}</div>
    <p class="note">Vagas de exemplo. Cole uma vaga real em <a href="#analisar">Analisar uma vaga</a> para ver o quanto ela combina com você.</p>
  </section>` : ''}`;
};
const row = ([ic, t, s, href, cta]) => `<li><span class="todo-i">${ico(ic)}</span><div><b>${esc(t)}</b><small>${esc(s)}</small></div><a class="btn-ghost" href="${href}">${esc(cta)}</a></li>`;
P.tour = main => {
  main.innerHTML = SA.head('Como funciona', 'A sudo academy liga o que você estuda ao que as vagas pedem: cada curso, problema e candidatura alimenta o seu painel.') + `
  <div class="how-band">${[['estudo','1. Estude no seu ritmo','Trilhas com cursos em ordem, vídeo-aulas animadas, checkpoints e certificado com código de verificação.'],['frontend','2. Pratique como no trabalho','Arena de código com testes automáticos, quiz cronometrado, flashcards e hackathons com critérios de banca.'],['carreira','3. Chegue à vaga','Radar com o que as vagas pedem, currículo com nota de triagem automática e acompanhamento das candidaturas.']].map(([img,t,d]) => `<figure><div>${SA.photo(img)}</div><figcaption><b>${t}</b><span>${d}</span></figcaption></figure>`).join('')}</div>
  <section class="card"><h2>${ico('cube')}Tecnologias ensinadas</h2><div class="chips">${SA.TECHS.filter(t => t.courses.length).map(t => SA.chip(t.id)).join('')}</div></section>
  <p class="credits">Fotos: Unsplash (licença Unsplash). Logos de tecnologias: projeto Devicon (MIT); as marcas pertencem aos seus donos.</p>`;
};
SA.badgeHTML = (b, locked) => `<div class="badge ${locked?'locked':''}">${ico(locked?'lock':'award')}<b>${esc(b.t)}</b><small>${esc(b.d)}</small></div>`;

/* onboarding */
A.onboard = () => {
  const p = SA.S.demo ? {} : SA.S.profile;
  SA.modal(`<h2>Perfil de estudante</h2><p class="muted">Defina seu ponto de partida e sua meta semanal.</p>
  <form id="ob" class="form">
    <label>Seu nome<input id="ob-name" required pattern=".*\\S.*" maxlength="80" value="${esc(p.name||'')}" autofocus autocomplete="name"></label>
    <label>Onde você está hoje?<select id="ob-level">
      <option value="zero">Nunca programei</option><option value="estudando" selected>Estudo há pouco tempo</option><option value="ti">Já trabalho com TI</option><option value="transicao">Venho de outra área</option></select></label>
    <label>Área de interesse<select id="ob-goal"><option value="">Ainda não sei — quero fazer o teste</option>${SA.TRACKS.map(t => `<option value="${t.id}" ${p.goal===t.id?'selected':''}>${esc(t.name)}</option>`).join('')}</select></label>
    <label>Horas de estudo por semana<input id="ob-hours" type="number" min="1" max="60" value="${p.hours||8}"></label>
    <div class="row gap"><button class="btn" type="submit">Começar</button><button class="btn-ghost" type="button" data-act="closeModal">Agora não</button></div>
    ${SA.S.demo ? '<p class="note">Isto apaga o perfil de exemplo e começa do zero neste navegador.</p>' : ''}
  </form>`);
  $('#ob').addEventListener('submit', e => {
    e.preventDefault();
    if (SA.S.demo) SA.reset(false);
    const pr = SA.S.profile;
    pr.name = $('#ob-name').value.trim(); pr.level = $('#ob-level').value; pr.goal = $('#ob-goal').value; pr.hours = +$('#ob-hours').value || 8;
    pr.handle = SA.norm(pr.name).replace(/[^a-z0-9]+/g,'').slice(0,16);
    pr.avatar = {style:'pixel', seed:pr.name};
    SA.save(); SA.closeModal();
    location.hash = pr.goal ? 'inicio' : 'orientador'; SA.render();
    SA.toast('Perfil criado. Bons estudos!');
  });
};
SA.norm = s => String(s).normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();

/* ======================= TRILHAS ======================= */
P.trilhas = main => {
  const S = SA.S;
  main.innerHTML = SA.head('Trilhas de carreira', 'Caminhos completos, do zero à vaga: cursos em ordem, projetos-marco e certificado de trilha. Cada uma é ligada a uma área de atuação e às vagas dela.') +
  `<div class="grid-tracks">${SA.TRACKS.map(t => { const p = SA.trackProg(t.id); const hrs = t.courses.reduce((s,c) => s + SA.hours(SA.course(c)), 0);
    return `<a class="track-card ${S.profile.goal===t.id?'goal':''}" href="#trilha-${t.id}" style="--c:${t.color}">
      <div class="tc-photo">${SA.photo(t.area)}</div><div class="tc-top"><span class="tc-logos">${[...new Set(t.courses.map(c => SA.course(c).tech))].slice(0,6).map(x => SA.logo(x,'sm')).join('')}</span>${S.profile.goal===t.id?'<span class="tag acc">Sua trilha</span>':''}</div>
      <h2>${esc(t.name)}</h2><p>${esc(t.desc)}</p>
      <div class="tc-meta"><span>${t.courses.length} cursos</span><span>${Math.round(hrs)} h</span><span>${t.projects.length} projetos</span><span>${SA.JOBS.filter(j => j.area===t.area).length} vagas no radar</span></div>
      ${SA.bar(p*100)}<small>${Math.round(p*100)}% concluído</small></a>`; }).join('')}</div>`;
};
P['trilha-'] = (main, id) => {
  const t = SA.track(id); if (!t) return P.trilhas(main);
  const S = SA.S, p = SA.trackProg(t.id), area = SA.area(t.area), next = SA.nextLesson(t.courses);
  const cert = S.certs.find(c => c.kind==='trilha' && c.ref===t.id);
  const jobs = SA.JOBS.filter(j => j.area===t.area);
  main.innerHTML = `<nav class="crumbs"><a href="#trilhas">Trilhas</a><span>/</span>${esc(t.name)}</nav>
  <figure class="cover">${SA.photo(t.area)}</figure><header class="page-head track-head" style="--c:${t.color}"><div><h1>${esc(t.name)}</h1><p class="lead">${esc(t.desc)}</p>
    <div class="row gap">${next?`<a class="btn" href="#aula-${next.id}">${ico('play')}${p?'Continuar':'Começar trilha'}</a>`:''}
    ${S.profile.goal===t.id?'<span class="tag acc">Sua trilha principal</span>':`<button class="btn-ghost" data-act="setGoal" data-id="${t.id}">${ico('flag')}Definir como minha trilha</button>`}
    <a class="btn-ghost" href="#area-${area.id}">${ico('compass')}Sobre a área ${esc(area.name)}</a></div></div>
    <div class="track-ring">${SA.ring(p, 120)}<small>concluído</small></div></header>
  <div class="split">
    <section><h2 class="sec">Roteiro</h2>
      <ol class="roadmap">${t.courses.map((cid,i) => { const c = SA.course(cid), cp = SA.courseProg(cid);
        return `<li class="${cp===1?'done':cp>0?'doing':''}"><span class="rm-dot">${cp===1?ico('check'):i+1}</span>
        <a class="rm-card" href="#curso-${cid}"><b>${esc(c.title)}</b><span class="muted">${c.lessons.length} aulas · ${SA.hours(c)} h com prática · ${esc(c.level)}</span>${SA.bar(cp*100)}</a></li>`; }).join('')}
        <li class="${cert?'done':''}"><span class="rm-dot">${ico('award')}</span><div class="rm-card"><b>Certificado da trilha</b><span class="muted">${cert?`Emitido em ${fmtDate(cert.date)} · <a href="#cert-${cert.code}">ver certificado</a>`:'Emitido automaticamente ao concluir todas as aulas'}</span></div></li></ol>
    </section>
    <aside class="stack-col">
      <div class="card"><h2>${ico('flag')}Projetos da trilha</h2><ul class="plain">${t.projects.map(([a,b]) => `<li><b>${esc(a)}</b><span class="muted">${esc(b)}</span></li>`).join('')}</ul><p class="note">Use os projetos no portfólio e no currículo.</p></div>
      <div class="card"><h2>${ico('cube')}Você vai dominar</h2><div class="chips">${[...new Set([...area.core, ...area.plus.slice(0,3)])].map(x => SA.chip(x)).join('')}</div></div>
      <div class="card"><h2>${ico('radar')}No mercado</h2><p><b class="big">${jobs.length}</b> vagas de exemplo em ${esc(area.name)}</p><p class="muted">Faixa de referência: ${SA.brl(area.salary[0])} a ${SA.brl(area.salary[2])}</p><a class="btn-ghost" href="#mercado" data-act="filterArea" data-id="${area.id}">Ver vagas da área</a></div>
    </aside>
  </div>`;
};
A.setGoal = el => { SA.S.profile.goal = el.dataset.id; SA.S.resumeTrack = true; SA.save(); SA.toast('Trilha principal definida'); SA.render(true); };

/* ======================= CURSOS ======================= */
P.cursos = main => {
  const lv = ['todos','Iniciante','Intermediário','Avançado'];
  main.innerHTML = SA.head('Cursos', `${SA.COURSES.length} cursos, ${SA.LESSONS.length} aulas com exemplos de código, checkpoints, quiz e certificado.`) +
  `<div class="toolbar"><label class="search">${ico('search')}<input aria-label="Buscar curso ou tecnologia" type="search" id="c-q" placeholder="Buscar curso ou tecnologia" value="${esc(SA.ui.courseQ)}"></label>
   <div class="seg" role="group" aria-label="Nível">${lv.map(l => `<button class="${SA.ui.courseLvl===l?'on':''}" data-act="courseLvl" data-v="${l}">${l==='todos'?'Todos':l}</button>`).join('')}</div></div>
   <div class="catalog-options"><select id="course-state" aria-label="Filtrar progresso">
     <option value="all">Todos os cursos</option><option value="started">Em andamento</option><option value="finished">Concluídos</option><option value="new">Não iniciados</option>${SA.studyBookmark?'<option value="saved">Salvos</option>':''}
   </select><select id="course-sort" aria-label="Ordenar cursos"><option value="default">Ordem sugerida</option><option value="title">Nome de A a Z</option><option value="short">Mais curtos</option></select>
   <span id="course-count" class="muted" role="status"></span></div>
   <div id="c-grid" class="grid-courses"></div>`;
  $('#course-state').value = SA.ui.courseState || 'all';
  $('#course-sort').value = SA.ui.courseSort || 'default';
  const draw = () => {
    const q = SA.norm(SA.ui.courseQ);
    const list = SA.COURSES.filter(c => (SA.ui.courseLvl==='todos' || c.level===SA.ui.courseLvl) && (!q || SA.norm(c.title+' '+c.desc+' '+SA.tech(c.tech).name).includes(q)));
    const selected = list.filter(c=>{
      const p=SA.courseProg(c.id);
      return ({all:true,started:p>0 && p<1,finished:p===1,new:!p,saved:SA.S.library.includes(c.id)})[$('#course-state').value];
    });
    if (SA.ui.courseSort==='title') selected.sort((a,b)=>a.title.localeCompare(b.title,'pt-BR'));
    if (SA.ui.courseSort==='short') selected.sort((a,b)=>SA.hours(a)-SA.hours(b));
    $('#course-count').textContent=selected.length+(selected.length===1?' curso':' cursos');
    $('#c-grid').innerHTML = selected.length ? selected.map(SA.courseCard).join('') : SA.empty('Nenhum curso encontrado.', '<button class="btn-ghost" data-act="clearCourses">Limpar filtros</button>');
  };
  $('#course-sort').onchange=e=>{SA.ui.courseSort=e.target.value; draw();};
  $('#course-state').onchange=e=>{SA.ui.courseState=e.target.value; draw();};
  A.clearCourses=()=>{ Object.assign(SA.ui,{courseLvl:'todos',courseState:'all',courseSort:'default',courseQ:''}); P.cursos(main); };
  $('#c-q').addEventListener('input', e => { SA.ui.courseQ = e.target.value; draw(); });
  draw();
};
SA.courseCard = c => { const t = SA.tech(c.tech), p = SA.courseProg(c.id);
  return `<a class="course-card" href="#curso-${c.id}" style="--c:${t.color}"><div class="cc-art">${SA.photo(SA.courseImg(c), 'cc-photo')}<span class="cc-logo">${SA.logo(t.id,'lg')}</span><span class="cc-name">${esc(t.name)}</span></div>
  <div class="cc-body"><div class="row between">${SA.lvl(c)}<small class="muted">${c.lessons.length} aulas · ${SA.hours(c)} h</small></div><h3>${esc(c.title)}</h3><p>${esc(c.desc)}</p>${SA.bar(p*100)}<small class="muted">${p===1?'Concluído':p?Math.round(p*100)+'% concluído':'Não iniciado'}</small></div></a>`; };
A.courseLvl = el => { SA.ui.courseLvl = el.dataset.v; SA.render(true); };

P['curso-'] = (main, id) => {
  const c = SA.course(id); if (!c) return P.cursos(main);
  const S = SA.S, t = SA.tech(c.tech), p = SA.courseProg(c.id), next = SA.nextLesson([c.id]);
  const cert = S.certs.find(x => x.kind==='curso' && x.ref===c.id); const q = S.quiz[c.id];
  const tracks = SA.TRACKS.filter(tr => tr.courses.includes(c.id));
  main.innerHTML = `<nav class="crumbs"><a href="#cursos">Cursos</a><span>/</span>${esc(c.title)}</nav>
  ${SA.coverStrip(SA.courseImg(c))}
  <header class="page-head course-head" style="--c:${t.color}"><div class="head-logo">${SA.logo(t.id,'xl')}</div><div><div class="row gap">${SA.lvl(c)}${SA.studyBookmark?`<a class="course-tech" href="#tech-${t.id}">${esc(t.name)}</a>${SA.studyBookmark(c.id)}`:SA.chip(t.id)}</div><h1>${esc(c.title)}</h1><p class="lead">${esc(c.desc)}</p>
   <div class="row gap">${next?`<a class="btn" href="#aula-${next.id}">${ico('play')}${p?'Continuar':'Começar curso'}</a>`:`<a class="btn" href="#aula-${c.lessons[0].id}">${ico('refresh')}Revisar</a>`}
   <a class="btn-ghost" href="#quiz-${c.id}">${ico('quiz')}Quiz do curso${q?` · melhor ${q.best}/${q.total}`:''}</a>
   ${cert?`<a class="btn-ghost" href="#cert-${cert.code}">${ico('award')}Ver certificado</a>`:''}</div></div>
   <div class="track-ring">${SA.ring(p, 110)}<small>${c.lessons.filter(l => S.done[l.id]).length}/${c.lessons.length} aulas</small></div></header>
  <div class="split"><section>
    <h2 class="sec">Aulas</h2>
    <ol class="lesson-list">${c.lessons.map(l => `<li class="${S.done[l.id]?'done':''}"><a href="#aula-${l.id}"><span class="ll-n">${S.done[l.id]?ico('check'):l.n}</span><b>${esc(l.t)}</b><small>${l.min} min</small></a></li>`).join('')}</ol>
    <div class="card"><h2>${ico('flag')}Projeto final</h2><p>${esc(c.project)}</p><p class="note">Publique no GitHub e adicione em Currículo → Projetos.</p></div>
  </section><aside class="stack-col">
    <div class="card"><h2>${ico('target')}Ao final você vai</h2><ul class="checks">${c.out.map(o => `<li>${ico('check')}${esc(o)}</li>`).join('')}</ul></div>
    <div class="card"><h2>${ico('award')}Certificado</h2><p class="muted">${cert?`Emitido em ${fmtDate(cert.date)}. Código ${esc(cert.code)}.`:'Emitido automaticamente ao concluir todas as aulas, com código de verificação.'}</p></div>
    ${tracks.length?`<div class="card"><h2>${ico('route')}Faz parte das trilhas</h2><div class="chips">${tracks.map(tr => `<a class="chip" href="#trilha-${tr.id}" style="--c:${tr.color}"><i></i>${esc(tr.name)}</a>`).join('')}</div></div>`:''}
    <div class="card"><h2>${ico('ext')}Documentação oficial</h2><a href="${esc(t.docs)}" target="_blank" rel="noopener">${esc(t.docs.replace(/^https?:\/\//,'').split('/')[0])}</a></div>
  </aside></div>`;
};

/* ======================= AULA ======================= */
P['aula-'] = (main, id) => {
  const l = SA.lesson(id); if (!l) return P.cursos(main);
  document.title = l.t + ' · Sudo Academy';
  const S = SA.S, c = SA.course(l.course), i = l.n - 1;
  SA.visitLesson?.(id);
  const prev = c.lessons[i-1], nxt = c.lessons[i+1];
  const q = c.quiz[i % c.quiz.length];
  main.innerHTML = `<nav class="crumbs"><a href="#cursos">Cursos</a><span>/</span><a href="#curso-${c.id}">${esc(c.title)}</a><span>/</span>Aula ${l.n}</nav>
  <div class="lesson-wrap"><article class="lesson">
    <header><div class="lesson-options"><p class="kicker">Aula ${l.n} de ${c.lessons.length} · ${l.min} min</p>${SA.lessonMode?.()||''}</div><h1>${esc(l.t)}</h1></header>
    ${SA.player(l, c)}
    <div class="prose">${SA.md(l.body)}</div>
    <section class="checkpoint card" id="cp"><h2>${ico('quiz')}Checkpoint</h2><p><b>${esc(q.q)}</b></p>
      <div class="opts">${q.o.map((o,k) => `<button class="opt" data-act="checkpoint" data-k="${k}" data-a="${q.a}">${esc(o)}</button>`).join('')}</div><p id="cp-fb" class="fb" hidden></p></section>
    <section class="card notes"><header><h2>${ico('edit')}Minhas anotações</h2><small class="muted" id="note-status" aria-live="polite"></small>${SA.studyBookmark?'<button class="btn-ghost sm" data-act="openNotes">Abrir caderno</button>':''}</header><textarea aria-label="Minhas anotações" id="note" rows="4" placeholder="Escreva com suas palavras o que aprendeu. Salva sozinho.">${esc(S.notes[l.id]||'')}</textarea></section>
    <div class="lesson-nav">
      ${prev?`<a class="btn-ghost" href="#aula-${prev.id}">${ico('left')}Anterior</a>`:'<span></span>'}
      ${S.done[l.id]?`<span class="done-pill">${ico('check')}Aula concluída</span>`:`<button class="btn" data-act="lessonDone" data-id="${l.id}">${ico('check')}Concluir aula · +10 XP</button>`}
      ${nxt?`<a class="btn-ghost" href="#aula-${nxt.id}">Próxima${ico('right')}</a>`:`<a class="btn-ghost" href="#quiz-${c.id}">Fazer o quiz${ico('right')}</a>`}
    </div>
  </article>
  <aside class="lesson-side"><div class="card sticky"><h2><a href="#curso-${c.id}">${esc(c.title)}</a></h2>${SA.bar(SA.courseProg(c.id)*100)}
    <ol class="lesson-list compact">${c.lessons.map(x => `<li class="${S.done[x.id]?'done':''} ${x.id===l.id?'cur':''}"><a href="#aula-${x.id}"><span class="ll-n">${S.done[x.id]?ico('check'):x.n}</span><b>${esc(x.t)}</b></a></li>`).join('')}</ol></div></aside></div>`;
  SA.playerInit(l, c);
  if ($('.reading-toggle')?.getAttribute('aria-pressed')==='true') $('#vp').hidden=true;
  $('#note').addEventListener('input', e => {
    if (e.target.value.trim()) SA.S.notes[l.id]=e.target.value;
    else delete SA.S.notes[l.id];
    $('#note-status').textContent = SA.save() ? "Salvo neste navegador" : "Sem espaço para salvar";
  });
};
A.lessonDone = el => {
  const id = el.dataset.id; if (SA.S.done[id]) return;
  delete SA.S.watch[id]; SA.S.done[id] = Date.now(); SA.save(); SA.addXP(10, 'aula concluída');
  const l = SA.lesson(id); const c = SA.course(l.course);
  SA.issueCerts();
  if (SA.courseProg(c.id) === 1) SA.toast('Curso concluído! Certificado emitido.', 'badge');
  const nxt = c.lessons[l.n];
  if (nxt) location.hash = 'aula-' + nxt.id; else SA.render(true);
};
A.checkpoint = el => {
  const k = +el.dataset.k, a = +el.dataset.a; const box = el.closest('.checkpoint');
  $$('.opt', box).forEach((b,i) => { b.disabled = true; b.classList.toggle('right', i===a); b.classList.toggle('wrong', i===k && k!==a); });
  const fb = $('#cp-fb'); fb.hidden = false;
  const l = SA.route().param; const c = SA.course(SA.lesson(l).course); const q = c.quiz[(SA.lesson(l).n-1) % c.quiz.length];
  fb.className = 'fb ' + (k===a?'ok':'no'); fb.innerHTML = (k===a?'<b>Isso!</b> ':'<b>Quase.</b> ') + SA.inline(q.e);
  if (k===a) { SA.log(1); SA.save(); SA.paintChrome(); }
};

/* ======================= CATÁLOGO ======================= */
P.catalogo = main => {
  const kinds = ['todos', ...Object.keys(SA.KINDS)];
  main.innerHTML = SA.head('Linguagens e ferramentas', `${SA.TECHS.length} tecnologias com o que são, onde se usam, quem pede, roteiro de estudo e o seu nível em cada uma.`) +
  `<div class="toolbar"><label class="search">${ico('search')}<input id="t-q" placeholder="Buscar: python, docker, power bi…" value="${esc(SA.ui.catQ)}"></label>
  <div class="seg wrap" role="group" aria-label="Tipo">${kinds.map(k => `<button class="${SA.ui.catKind===k?'on':''}" data-act="catKind" data-v="${k}">${k==='todos'?'Todos':SA.KINDS[k]}</button>`).join('')}</div></div>
  <div id="t-grid" class="grid-tech"></div>`;
  const demand = SA.techDemand();
  const draw = () => {
    const q = SA.norm(SA.ui.catQ);
    const list = SA.TECHS.filter(t => (SA.ui.catKind==='todos' || t.kind===SA.ui.catKind) && (!q || SA.norm(t.name+' '+t.alias.join(' ')+' '+t.desc).includes(q)));
    $('#t-grid').innerHTML = list.length ? list.map(t => { const lv = SA.S.skills[t.id]||0;
      return `<a class="tech-card" href="#tech-${t.id}" style="--c:${t.color}"><div class="row between">${SA.logo(t.id,'md')}<small class="muted">${SA.KINDS[t.kind]}</small></div>
      <h3>${esc(t.name)}</h3><p>${esc(t.desc.split('. ')[0])}.</p>
      <div class="row between"><span class="dem" title="Vagas no radar que pedem">${ico('radar')}${demand[t.id]||0} vagas</span><span class="dots" title="Seu nível">${[1,2,3,4,5].map(i => `<i class="${i<=lv?'on':''}"></i>`).join('')}</span></div></a>`; }).join('') : SA.empty('Nada encontrado.');
  };
  $('#t-q').addEventListener('input', e => { SA.ui.catQ = e.target.value; draw(); });
  draw();
};
A.catKind = el => { SA.ui.catKind = el.dataset.v; SA.render(true); };
SA.techDemand = () => { const d = {}; SA.JOBS.forEach(j => [...j.must, ...j.nice].forEach(t => d[t] = (d[t]||0) + 1)); return d; };

const LVL_TXT = ['Não conheço','Já ouvi falar','Básico','Consigo trabalhar','Avançado','Especialista'];
P['tech-'] = (main, id) => {
  const t = SA.tech(id); if (!t) return P.catalogo(main);
  const S = SA.S, lv = S.skills[t.id]||0, road = S.road[t.id]||[];
  const must = SA.JOBS.filter(j => j.must.includes(t.id)), nice = SA.JOBS.filter(j => j.nice.includes(t.id));
  const cos = SA.COMPANIES.filter(c => c.stack.includes(t.id)); const segs = SA.SEGMENTS.filter(s => s.stack.includes(t.id));
  const areas = t.areas.map(SA.area).filter(Boolean);
  const share = pct(must.length + nice.length, SA.JOBS.length);
  main.innerHTML = `<nav class="crumbs"><a href="#catalogo">Linguagens e ferramentas</a><span>/</span>${esc(t.name)}</nav>
  ${SA.coverStrip(SA.areaImg(t.areas || []))}
  <header class="page-head tech-head" style="--c:${t.color}"><div class="head-logo">${SA.logo(t.id,'xl')}</div><div><p class="kicker">${SA.KINDS[t.kind]} · desde ${t.since}</p><h1>${esc(t.name)}</h1><p class="lead">${esc(t.desc)}</p>
   <div class="row gap">${t.courses[0]?`<a class="btn" href="#curso-${t.courses[0]}">${ico('play')}Estudar na plataforma</a>`:''}<a class="btn-ghost" href="${esc(t.docs)}" target="_blank" rel="noopener">${ico('ext')}Documentação oficial</a><a class="btn-ghost" href="#quiz-${t.courses[0]||'relampago'}">${ico('quiz')}Testar conhecimento</a></div></div>
   <div class="demand-box"><b>${share}%</b><small>das vagas do radar pedem ${esc(t.name)}</small><span>${must.length} como obrigatório · ${nice.length} como diferencial</span></div></header>
  <div class="split"><section>
    <div class="card"><h2>${ico('user')}Seu nível em ${esc(t.name)}</h2>
      <div class="level-pick" role="radiogroup" aria-label="Seu nível">${LVL_TXT.map((x,i) => `<button role="radio" aria-checked="${i===lv}" class="${i===lv?'on':''}" data-act="setSkill" data-id="${t.id}" data-v="${i}"><b>${i}</b><small>${x}</small></button>`).join('')}</div>
      <p class="note">Seu nível alimenta o cálculo de compatibilidade com vagas e o preenchimento automático do currículo.</p></div>
    <div class="card"><h2>${ico('route')}Roteiro de estudo</h2><ol class="road">${t.roadmap.map((r,i) => `<li><label><input type="checkbox" data-act="roadStep" data-id="${t.id}" data-i="${i}" ${road.includes(i)?'checked':''}><span>${esc(r)}</span></label></li>`).join('')}</ol>${SA.bar(pct(road.length, t.roadmap.length))}</div>
    <div class="card"><h2>${ico('radar')}Vagas que pedem ${esc(t.name)}</h2>${must.concat(nice).length ? `<div class="jobs-mini">${must.concat(nice).slice(0,6).map(j => SA.jobRow(j, SA.match(j))).join('')}</div>` : '<p class="muted">Nenhuma vaga de exemplo pede esta tecnologia agora.</p>'}</div>
  </section><aside class="stack-col">
    <div class="card"><h2>${ico('compass')}Áreas que usam</h2><div class="chips">${areas.map(a => `<a class="chip" href="#area-${a.id}" style="--c:${a.color}"><i></i>${esc(a.name)}</a>`).join('')}</div></div>
    <div class="card"><h2>${ico('building')}Quem usa</h2>${cos.length?`<ul class="plain">${cos.map(c => `<li><b>${esc(c.name)}</b><span class="muted">${esc(c.seg)} · ${esc(c.note)}</span></li>`).join('')}</ul>`:''}
      ${segs.length?`<p class="muted">Segmentos: ${segs.map(s => esc(s.seg)).join(', ')}.</p>`:''}${!cos.length&&!segs.length?'<p class="muted">Sem registros no momento.</p>':''}<a class="link" href="#empresas">Ver empresas e stacks</a></div>
    <div class="card"><h2>${ico('book')}Cursos relacionados</h2>${t.courses.length?t.courses.map(cid => { const c = SA.course(cid); return `<a class="mini-course" href="#curso-${cid}"><b>${esc(c.title)}</b>${SA.bar(SA.courseProg(cid)*100)}</a>`; }).join(''):'<p class="muted">Ainda sem curso próprio. Use o roteiro e a documentação oficial.</p>'}</div>
  </aside></div>`;
};
A.setSkill = el => { SA.S.skills[el.dataset.id] = +el.dataset.v; SA.save(); SA.toast('Nível atualizado'); SA.checkBadges(); SA.render(true); };
A.roadStep = el => { const id = el.dataset.id, i = +el.dataset.i; const r = new Set(SA.S.road[id]||[]); el.checked ? r.add(i) : r.delete(i); SA.S.road[id] = [...r]; SA.save(); if (el.checked) SA.log(1); SA.render(true); };

/* ======================= ÁREAS ======================= */
P.areas = main => {
  const d = SA.JOBS.reduce((m,j) => (m[j.area]=(m[j.area]||0)+1, m), {});
  const max = Math.max(...SA.AREAS.map(a => a.salary[2]));
  main.innerHTML = SA.head('Áreas de atuação', 'O que cada área faz no dia a dia, quanto paga, o que pede e como entrar. Compare antes de escolher.') +
  `<div class="area-table card"><div class="at-head"><span>Área</span><span>Faixa de referência (júnior → sênior)</span><span>Vagas</span></div>
  ${SA.AREAS.map(a => `<a class="at-row" href="#area-${a.id}" style="--c:${a.color}"><span class="at-name"><i></i>${esc(a.name)}</span>
    <span class="at-sal"><span class="range" style="margin-left:${a.salary[0]/max*100}%;width:${(a.salary[2]-a.salary[0])/max*100}%"></span><small>${SA.brl(a.salary[0])} – ${SA.brl(a.salary[2])}</small></span>
    <span class="at-n">${d[a.id]||0}</span></a>`).join('')}
  <p class="note">Faixas mensais aproximadas de referência para o Brasil, regime CLT; variam muito por região, porte da empresa e modelo de contratação. Use como ponto de partida e confirme em pesquisas salariais atualizadas.</p></div>
  <div class="grid-areas">${SA.AREAS.map(a => `<a class="area-card" href="#area-${a.id}" style="--c:${a.color}"><div class="ac-photo">${SA.photo(a.id)}</div><h3>${esc(a.name)}</h3><p>${esc(a.desc)}</p><div class="chips">${a.core.slice(0,4).map(x => `<span class="chip">${SA.logo(x,'sm')}${esc(SA.tech(x).name)}</span>`).join('')}</div></a>`).join('')}</div>`;
};
P['area-'] = (main, id) => {
  const a = SA.area(id); if (!a) return P.areas(main);
  const jobs = SA.JOBS.filter(j => j.area===a.id); const tr = SA.track(a.track);
  const f = {}; jobs.forEach(j => { j.must.forEach(t => f[t]=(f[t]||0)+2); j.nice.forEach(t => f[t]=(f[t]||0)+1); });
  const top = Object.entries(f).sort((x,y) => y[1]-x[1]).slice(0,8); const tmax = top[0]?.[1]||1;
  const lv = jobs.reduce((m,j) => (m[j.level]=(m[j.level]||0)+1, m), {});
  main.innerHTML = `<nav class="crumbs"><a href="#areas">Áreas de atuação</a><span>/</span>${esc(a.name)}</nav><figure class="cover">${SA.photo(a.id)}</figure>
  <header class="page-head" style="--c:${a.color}"><div><h1>${esc(a.name)}</h1><p class="lead">${esc(a.desc)}</p>
  <div class="row gap"><a class="btn" href="#trilha-${tr.id}">${ico('route')}Trilha recomendada: ${esc(tr.name)}</a><a class="btn-ghost" href="#mercado" data-act="filterArea" data-id="${a.id}">${ico('radar')}${jobs.length} vagas no radar</a></div></div></header>
  <div class="grid-2">
    <div class="card"><h2>${ico('chart')}Faixa salarial de referência</h2>
      <div class="sal-bars">${['Júnior','Pleno','Sênior'].map((n,i) => `<div><span>${n}</span><div class="bar big"><i style="width:${a.salary[i]/a.salary[2]*100}%"></i></div><b>${SA.brl(a.salary[i])}</b></div>`).join('')}</div>
      <p class="note">Valores mensais aproximados (CLT, Brasil). Variam por região, porte e modelo.</p></div>
    <div class="card"><h2>${ico('radar')}O que as vagas pedem</h2>${top.length?`<div class="hbars">${top.map(([t,n]) => `<a href="#tech-${t}" class="hb"><span>${esc(SA.tech(t).name)}</span><div class="bar"><i style="width:${n/tmax*100}%;background:${SA.tech(t).color}"></i></div><small>${SA.knows(t)?'você tem':'estudar'}</small></a>`).join('')}</div>`:'<p class="muted">Sem vagas de exemplo nesta área.</p>'}</div>
  </div>
  <div class="grid-2">
    <div class="card"><h2>${ico('calendar')}O dia a dia</h2><ul class="checks">${a.day.map(d => `<li>${ico('right')}${esc(d)}</li>`).join('')}</ul></div>
    <div class="card"><h2>${ico('route')}Plano de carreira</h2><ol class="ladder">${a.ladder.map(x => { const [h,...r] = x.split(':'); return `<li><b>${esc(h)}</b>${r.length?`<span>${esc(r.join(':'))}</span>`:''}</li>`; }).join('')}</ol></div>
  </div>
  <div class="grid-2">
    <div class="card"><h2>${ico('cube')}Essencial</h2><div class="chips">${a.core.map(x => SA.chip(x, SA.knows(x)?'have':'')).join('')}</div><h2 class="mt">${ico('star')}Diferenciais</h2><div class="chips">${a.plus.map(x => SA.chip(x, SA.knows(x)?'have':'')).join('')}</div><p class="note">Itens marcados você já tem.</p></div>
    <div class="card"><h2>${ico('users')}Vagas por nível</h2>${Object.keys(lv).length?`<div class="hbars">${['Estágio','Júnior','Pleno','Sênior'].filter(k => lv[k]).map(k => `<div class="hb"><span>${k}</span><div class="bar"><i style="width:${lv[k]/jobs.length*100}%"></i></div><small>${lv[k]}</small></div>`).join('')}</div>`:'<p class="muted">Sem dados.</p>'}</div>
  </div>
  ${jobs.length?`<section class="card"><h2>${ico('radar')}Vagas de exemplo em ${esc(a.name)}</h2><div class="jobs-mini">${jobs.map(j => SA.jobRow(j, SA.match(j))).join('')}</div></section>`:''}`;
};

/* ======================= ORIENTADOR ======================= */
let OQ = null;
P.orientador = main => {
  const S = SA.S;
  if (!OQ) {
    if (S.orient) return orientResult(main);
    main.innerHTML = SA.head('Orientador de carreira', 'Oito perguntas sobre o que você gosta e como trabalha. No final, as áreas que mais combinam com você e uma trilha pronta para começar.') +
    `<div class="card center-card"><div class="orient-art">${SA.ico('compass','xl')}</div><h2>Não existe resposta certa</h2><p class="muted">Responda pensando no que você <b>gosta</b>, não no que acha que paga mais. Leva uns 2 minutos.</p><button class="btn" data-act="orientStart">Começar o teste</button></div>`;
    return;
  }
  const i = OQ.i, [q, opts] = SA.ORIENT[i];
  main.innerHTML = SA.head('Orientador de carreira') + `<div class="card center-card quiz-card"><div class="q-top"><span>Pergunta ${i+1} de ${SA.ORIENT.length}</span>${SA.bar(i/SA.ORIENT.length*100)}</div>
  <h2>${esc(q)}</h2><div class="opts col">${opts.map(([t],k) => `<button class="opt" data-act="orientAns" data-k="${k}">${esc(t)}</button>`).join('')}</div></div>`;
};
A.orientStart = () => { OQ = {i:0, sc:{}}; SA.render(true); };
A.orientAns = el => {
  const [, opts] = SA.ORIENT[OQ.i]; const w = opts[+el.dataset.k][1];
  Object.entries(w).forEach(([k,v]) => OQ.sc[k] = (OQ.sc[k]||0) + v);
  OQ.i++;
  if (OQ.i >= SA.ORIENT.length) { SA.S.orient = {sc:OQ.sc, date:dayKey()}; OQ = null; SA.save(); SA.addXP(30, 'teste de orientação'); }
  SA.render(true);
};
A.orientRedo = () => { SA.S.orient = null; OQ = {i:0, sc:{}}; SA.render(true); };
function orientResult(main) {
  const sc = SA.S.orient.sc; const max = Math.max(...Object.values(sc));
  const ranked = Object.entries(sc).sort((a,b) => b[1]-a[1]).slice(0,5).map(([id,v]) => ({a:SA.area(id), v})).filter(x => x.a);
  const top = ranked[0].a; const tr = SA.track(top.track);
  main.innerHTML = SA.head('Seu resultado', `Teste feito em ${fmtDate(SA.S.orient.date)}.`, `<button class="btn-ghost" data-act="orientRedo">${ico('refresh')}Refazer</button>`) +
  `<div class="grid-2"><div class="card result-top" style="--c:${top.color}"><p class="kicker">Combina mais com você</p><h2 class="huge">${esc(top.name)}</h2><p>${esc(top.desc)}</p>
    <div class="row gap"><button class="btn" data-act="setGoal" data-id="${tr.id}">${ico('flag')}Seguir a trilha ${esc(tr.name)}</button><a class="btn-ghost" href="#area-${top.id}">Conhecer a área</a></div></div>
  <div class="card"><h2>${ico('chart')}Afinidade por área</h2><div class="hbars">${ranked.map(({a,v}) => `<a class="hb" href="#area-${a.id}"><span>${esc(a.name)}</span><div class="bar"><i style="width:${v/max*100}%;background:${a.color}"></i></div><small>${Math.round(v/max*100)}%</small></a>`).join('')}</div>
  <p class="note">O teste aponta afinidades, não destino. Experimente a primeira aula de duas áreas antes de decidir.</p></div></div>
  <section class="card"><h2>${ico('play')}Experimente agora</h2><div class="grid-courses">${ranked.slice(0,3).map(({a}) => SA.courseCard(SA.course(SA.track(a.track).courses.find(c => c!=='git' && c!=='carreira') || 'git'))).join('')}</div></section>`;
}

/* ======================= FLASHCARDS ======================= */
let FC = null;
P.flashcards = main => {
  const S = SA.S, now = Date.now();
  const due = SA.CARDS.filter(c => !S.cards[c.id] || S.cards[c.id].due <= now);
  const boxes = [1,2,3,4,5].map(b => SA.CARDS.filter(c => (S.cards[c.id]?.box||0) === b).length);
  const cats = [...new Set(SA.CARDS.map(c => c.c))];
  if (!FC || FC.owner!==S || (FC.done && SA.prevRoute!==SA.curRoute)) FC = {q: due.sort(() => .5 - Math.random()).slice(0, 15), i:0, flip:false, right:0, owner:S};
  const c = FC.q[FC.i];
  main.innerHTML = SA.head('Flashcards', 'Repetição espaçada (método Leitner): o que você acerta volta mais tarde; o que erra volta logo. Cinco minutos por dia fixam os conceitos que caem em entrevista.') +
  `<div class="split"><section>
   ${c ? `<div class="flash ${FC.flip?'flip':''}" data-act="flip" tabindex="0" role="button" aria-label="Virar cartão">
      <div class="f-front"><small>${esc(c.c)} · ${FC.i+1} de ${FC.q.length}</small><h2>${esc(c.t)}</h2><p class="muted">Explique em voz alta. Depois clique para virar.</p></div>
      <div class="f-back"><small>${esc(c.t)}</small><p>${esc(c.d)}</p></div></div>
      <div class="row gap center">${FC.flip ? `<button class="btn-ghost" data-act="cardAns" data-ok="0">${ico('x')}Errei</button><button class="btn" data-act="cardAns" data-ok="1">${ico('check')}Acertei</button>` : `<button class="btn" data-act="flip">Virar cartão</button>`}</div>`
   : FC.done ? `<div class="card center-card"><h2>Rodada concluída</h2>
      <p>Você acertou ${FC.right} de ${FC.q.length} cartões. Os que errou voltam na próxima revisão.</p>
      <div class="row gap center">${due.length?'<button class="btn" data-act="moreCards">Revisar mais cartões</button>':''}<a class="btn-ghost" href="#inicio">Voltar ao início</a></div></div>`
   : `<div class="card center-card"><h2>Revisão em dia</h2><p class="muted">Nenhum cartão pendente agora. Volte amanhã ou estude o glossário abaixo.</p></div>`}
  </section><aside class="stack-col"><div class="card"><h2>${ico('layers')}Suas caixas</h2><div class="boxes">${boxes.map((n,i) => `<div><b>${n}</b><small>Caixa ${i+1}</small></div>`).join('')}</div><p class="muted">${due.length} cartões para revisar hoje · ${S.cardReviews} revisões no total</p></div></aside></div>
  <section class="card"><header><h2>${ico('book')}Glossário</h2><label class="search sm">${ico('search')}<input id="g-q" placeholder="Filtrar termos"></label></header>
  <div id="gloss" class="gloss">${cats.map(ct => `<div><h3>${esc(ct)}</h3><dl>${SA.CARDS.filter(x => x.c===ct).map(x => `<div data-t="${esc(SA.norm(x.t+' '+x.d))}"><dt>${esc(x.t)}</dt><dd>${esc(x.d)}</dd></div>`).join('')}</dl></div>`).join('')}</div></section>`;
  $('#g-q').addEventListener('input', e => { const v = SA.norm(e.target.value); $$('#gloss dl > div').forEach(d => d.hidden = v && !d.dataset.t.includes(v)); });
};
A.moreCards = () => { FC=null; SA.render(); };
A.flip = () => { if (FC && FC.q[FC.i]) { FC.flip = !FC.flip; $('.flash')?.classList.toggle('flip', FC.flip); if (FC.flip) SA.render(true); } };
A.cardAns = el => {
  const c = FC.q[FC.i], S = SA.S, ok = el.dataset.ok === '1';
  const box = ok ? Math.min(5, (S.cards[c.id]?.box||0) + 1) : 1;
  const days = [0,1,2,4,8,16][box];
  S.cards[c.id] = {box, due: Date.now() + days*864e5 - 36e5};
  S.cardReviews++; if (ok) FC.right++;
  FC.i++; FC.flip = false;
  if (FC.i >= FC.q.length) { FC.done = true; SA.addXP(FC.q.length*2, `revisão: ${FC.right}/${FC.q.length} certos`); }
  else { SA.log(1); SA.save(); }
  SA.render(true);
};

/* ======================= VÍDEO-AULA ANIMADA ======================= */
/* Roteiro gerado do próprio conteúdo da aula: abertura, explicações (legenda + narração por voz do navegador)
   e o código sendo digitado. Tempo determinístico: frame(t) desenha qualquer instante, então dá para pular. */
const plain = s => s.replace(/«|»/g, '').replace(/\*\*/g, '').replace(/^[->] /gm, '').replace(/\s+/g, ' ').trim();
SA.lessonScript = (l, c) => {
  const sc = [{k:'intro', d:3.2, cap:`Aula ${l.n}: ${l.t}.`}];
  const parts = l.body.split(/^~~~(\w*)\n([\s\S]*?)^~~~\s*$/m);
  for (let i = 0; i < parts.length; i += 3) {
    const txt = parts[i].split(/\n\s*\n/).map(plain).filter(Boolean);
    txt.forEach(t => sc.push({k:'text', d:Math.max(3.5, t.length / 15), cap:t}));
    if (parts[i+2]) { const code = parts[i+2].replace(/\s+$/, ''); sc.push({k:'code', d:Math.max(4, code.length / 38) + 1.6, code, lang:parts[i+1] || '', cap:sc[sc.length-1]?.k === 'text' ? 'Acompanhe o código linha por linha.' : 'Veja no código.'}); }
  }
  sc.push({k:'outro', d:3.2, cap:'Agora responda ao checkpoint logo abaixo para fixar.'});
  let t = 0; sc.forEach(s => { s.t0 = t; t += s.d; });
  return {scenes:sc, total:t, c, l};
};
const fmtT = s => `${Math.floor(s/60)}:${String(Math.floor(s%60)).padStart(2,'0')}`;
let VP = null;
SA.player = (l, c) => {
  const t = SA.tech(c.tech);
  return `<section class="vp" id="vp" tabindex="0" aria-label="Vídeo-aula animada">
    <div class="vp-stage" data-act="vpToggle"><div id="vp-screen" class="vp-screen"></div>
      <div class="vp-cap" id="vp-cap"></div>
      <button class="vp-big" id="vp-big" aria-label="Reproduzir">${ico('play')}</button></div>
    <div class="vp-bar">
      <button class="vp-btn" data-act="vpToggle" id="vp-pp" aria-label="Reproduzir">${ico('play')}</button>
      <div class="vp-track" id="vp-track" role="slider" aria-label="Posição" tabindex="0"><i id="vp-fill"></i><span id="vp-marks"></span></div>
      <span class="vp-time" id="vp-time">0:00</span>
      <button class="vp-btn txt" data-act="vpSpeed" id="vp-sp" title="Velocidade">1x</button>
      <button class="vp-btn txt on" data-act="vpCC" id="vp-cc" title="Legendas">CC</button>
      <button class="vp-btn txt" data-act="vpVoice" id="vp-vo" title="Narração por voz">Voz</button>
      <button class="vp-btn" data-act="vpFull" title="Tela cheia">${ico('ext')}</button>
    </div>
    <p class="vp-note">Aula animada a partir do conteúdo abaixo. A narração usa a voz do seu navegador.</p>
  </section>`;
};
SA.playerInit = (l, c) => {
  if (VP) { VP.stop(); }
  const S = SA.lessonScript(l, c), tech = SA.tech(c.tech);
  const scr = $('#vp-screen'), cap = $('#vp-cap'), fill = $('#vp-fill'), time = $('#vp-time');
  const st = {t:Math.max(0,Math.min(S.total, Number(SA.S.watch[l.id])||0)), play:false, speed:1, cc:true, voice:false, last:0, raf:0, spoken:-1, wait:false};
  const profile = SA.S;
  const remember = () => {
    if (profile !== SA.S || profile.done[l.id]) return;
    const pos = st.t >= S.total ? 0 : Math.floor(st.t);
    if (pos === (profile.watch[l.id]||0)) return;
    if (pos) profile.watch[l.id] = pos;
    else delete profile.watch[l.id];
    SA.save();
  };
  window.addEventListener('pagehide', remember);
  $('#vp-marks').innerHTML = S.scenes.slice(1).map(s => `<b style="left:${s.t0 / S.total * 100}%"></b>`).join('');
  let drawn = '';
  const frame = () => {
    const s = S.scenes.findLast(x => x.t0 <= st.t) || S.scenes[0], p = Math.min(1, (st.t - s.t0) / s.d);
    let html, key = s.k + s.t0;
    if (s.k === 'intro' && SA.chapter) html = SA.chapter(l,c);
    else if (s.k === 'intro') html = `<div class="vp-intro">${SA.logo(c.tech, 'xl')}<small>${esc(c.title)} · aula ${l.n} de ${c.lessons.length}</small><h3>${esc(l.t)}</h3></div>`;
    else if (s.k === 'outro') html = `<div class="vp-intro">${ico('check')}<h3>Fim da aula ${l.n}</h3><small>Responda ao checkpoint e conclua a aula</small></div>`;
    else if (s.k === 'text') html = `<div class="vp-slide"><small>${esc(l.t)}</small><p>${esc(s.cap)}</p></div>`;
    else { const n = Math.floor(s.code.length * Math.min(1, p * s.d / (s.d - 1.6))); key += ':' + n;
      const shown = s.code.slice(0, n); const ln = shown.split('\n').length;
      html = `<div class="vp-ide"><div class="vp-tab">${SA.logo(c.tech, 'sm')}<span>exemplo.${esc(s.lang || 'txt')}</span></div><pre><code>${shown.split('\n').map((x,i) => `<span class="ln">${i+1}</span>${SA.highlight(x)}`).join('\n')}<span class="vp-caret"></span></code></pre><div class="vp-foot">Ln ${ln}, Col ${shown.length - shown.lastIndexOf('\n')}</div></div>`; }
    if (key !== drawn) {
      scr.innerHTML = html; drawn = key;
      scr.parentElement.classList.toggle('chapter-start',!!SA.chapter && s.k==='intro');
    }
    cap.textContent = s.cap; cap.hidden = !st.cc || (!!SA.chapter && s.k==='intro');
    if (st.play && Math.abs(st.t-(profile.watch[l.id]||0))>=5) remember();
    $('#vp-track').setAttribute('aria-valuenow',Math.round(st.t/S.total*100));
    fill.style.width = (st.t / S.total * 100) + '%';
    time.textContent = `${fmtT(st.t)} / ${fmtT(S.total)}`;
    return S.scenes.indexOf(s);
  };
  const speak = i => {
    if (!st.voice || !('speechSynthesis' in window)) return;
    try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(S.scenes[i].cap); u.lang = 'pt-BR'; u.rate = Math.min(2, st.speed);
      const v = speechSynthesis.getVoices().find(v => /pt-BR|pt_BR/i.test(v.lang)); if (v) u.voice = v;
      st.wait = true; u.onend = u.onerror = () => { st.wait = false; }; speechSynthesis.speak(u); } catch (e) { st.wait = false; }
  };
  const loop = now => {
    if (!document.body.contains(scr)) return stop();
    const dt = Math.min(.1, (now - st.last) / 1000); st.last = now;
    if (st.play) {
      const i = frame(); const s = S.scenes[i];
      if (st.spoken !== i) { st.spoken = i; speak(i); }
      const end = s.t0 + s.d;
      if (!(st.voice && st.wait && st.t + dt * st.speed >= end - .05)) st.t = Math.min(S.total, st.t + dt * st.speed);
      if (st.t >= S.total) { setPlay(false); st.t = S.total; frame(); }
    }
    st.raf = requestAnimationFrame(loop);
  };
  const setPlay = v => { st.play = v; if (st.t >= S.total && v) { st.t = 0; st.spoken = -1; }
    $('#vp-pp').innerHTML = ico(v ? 'pause' : 'play'); $('#vp-pp').setAttribute('aria-label', v ? 'Pausar' : 'Reproduzir');
    $('#vp-pp').classList.toggle('playing', v); $('#vp-big').hidden = v; $('#vp').classList.toggle('playing', v);
    if (!v) remember();
    if (!v && 'speechSynthesis' in window) { try { speechSynthesis.cancel(); } catch (e) {} st.wait = false; st.spoken = -1; } };
  const seek = x => { st.t = Math.max(0, Math.min(S.total, x)); st.spoken = -1; if ('speechSynthesis' in window) try { speechSynthesis.cancel(); } catch (e) {} st.wait = false; frame(); remember(); };
  const stop = () => { remember(); window.removeEventListener('pagehide', remember); cancelAnimationFrame(st.raf); if ('speechSynthesis' in window) try { speechSynthesis.cancel(); } catch (e) {} };
  VP = {st, setPlay, seek, stop, S};
  SA.stopPlayer=()=>{ if (VP) VP.stop(); VP=null; };
  const tr = $('#vp-track');
  const fromX = e => { const r = tr.getBoundingClientRect(); seek((e.clientX - r.left) / r.width * S.total); };
  tr.addEventListener('pointerdown', e => { fromX(e); tr.setPointerCapture(e.pointerId); const mv = ev => fromX(ev); tr.addEventListener('pointermove', mv); tr.addEventListener('pointerup', () => tr.removeEventListener('pointermove', mv), {once:true}); });
  const jump = d => { const i = S.scenes.findLastIndex(x => x.t0 <= st.t + .01); const j = Math.max(0, Math.min(S.scenes.length - 1, i + d)); seek(S.scenes[j].t0); };
  $('#vp').addEventListener('keydown', e => { if (e.target.closest('textarea,input')) return;
    if (e.target.closest('button') && e.key === ' ') return;
    if (e.key === ' ' || e.key === 'k') { e.preventDefault(); setPlay(!st.play); } else if (e.key === 'ArrowRight') { e.preventDefault(); jump(1); } else if (e.key === 'ArrowLeft') { e.preventDefault(); jump(-1); } });
  frame(); st.last = performance.now(); st.raf = requestAnimationFrame(loop);
};
A.vpToggle = (el, e) => { if (!VP) return; if (e && e.target.closest('.vp-bar') && el.id !== 'vp-pp') return; VP.setPlay(!VP.st.play); };
A.vpSpeed = el => { const v = [1, 1.25, 1.5, 2]; VP.st.speed = v[(v.indexOf(VP.st.speed) + 1) % v.length]; el.textContent = VP.st.speed.toLocaleString('pt-BR') + 'x'; };
A.vpCC = el => { VP.st.cc = !VP.st.cc; el.classList.toggle('on', VP.st.cc); $('#vp-cap').hidden = !VP.st.cc || !!$('.chapter-start'); };
A.vpVoice = el => { if (!('speechSynthesis' in window)) return SA.toast('Seu navegador não oferece narração por voz.'); VP.st.voice = !VP.st.voice; el.classList.toggle('on', VP.st.voice); VP.st.spoken = -1; if (!VP.st.voice) try { speechSynthesis.cancel(); } catch (e) {} else if (!VP.st.play) VP.setPlay(true); };
A.vpFull = () => { const el = $('#vp'); try { document.fullscreenElement ? document.exitFullscreen() : el.requestFullscreen().catch(() => SA.toast('Tela cheia indisponível aqui.')); } catch (e) { SA.toast('Tela cheia indisponível aqui.'); } };

})();
