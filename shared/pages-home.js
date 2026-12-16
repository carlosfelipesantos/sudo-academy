/* sudo academy — Início em formato de feed: o lugar onde a pessoa fica */
(() => {
const {$, $$, esc, ico, dayKey, addDays, hash, rng} = SA;
const P = SA.pages, A = SA.act;
const F = () => { const S = SA.S; S.feed = S.feed || {}; const f = S.feed; for (const k of ['likes','saved','ans','flip','follow','seen','com']) f[k] = f[k] || {}; f.posts = f.posts || []; f.archive ||= {}; return f; };
SA.ui.feedTab = SA.ui.feedTab || 'foryou';

/* comunidade de exemplo */
const PEOPLE = [
  {id:'bia', name:'Bia Ramos', r:'Frontend · React', accent:'#e0569b'},
  {id:'diego', name:'Diego Martins', r:'Backend · Node.js', accent:'#3fb950'},
  {id:'lara', name:'Lara Teixeira', r:'Dados · Python', accent:'#d29922'},
  {id:'rafa', name:'Rafa Souza', r:'IA · LLMs', accent:'#a371f7'},
  {id:'julio', name:'Júlio Costa', r:'UX/UI', accent:'#f78166'},
  {id:'nina', name:'Nina Alves', r:'DevOps · Cloud', accent:'#39c5cf'},
  {id:'caio', name:'Caio Lima', r:'QA · Testes', accent:'#6b86ff'},
  {id:'marina', name:'Marina Duarte', r:'Mobile · Flutter', accent:'#ff7b72'},
].map(p => ({...p, avatar:{style:'pixel', seed:p.name}}));
const person = id => PEOPLE.find(p => p.id === id);

const strip = s => String(s).replace(/~~~[\s\S]*?~~~/g, '').replace(/\*\*|__|`|[«»]/g, '').replace(/^[-#>]\s*/gm, '').replace(/\s+/g, ' ').trim();
const sentence = (s, max = 150) => { const t = strip(s); const m = t.match(/^.{20,}?[.!?](\s|$)/); const r = m ? m[0].trim() : t; return r.length > max ? r.slice(0, max - 1).trimEnd() + '…' : r; };
const codeOf = body => { const m = String(body).match(/~~~(\w*)\n([\s\S]*?)~~~/); return m ? {lang:m[1] || 'txt', code:m[2].split('\n').slice(0, 9).join('\n').trimEnd()} : null; };
const ago = min => min < 60 ? `${Math.max(1, Math.round(min))} min` : min < 1440 ? `${Math.round(min/60)} h` : `${Math.round(min/1440)} d`;
const firstName = () => (SA.S.profile.name || '').split(' ')[0];
const greet = () => { const h = new Date().getHours(); return h < 5 ? 'Boa noite' : h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite'; };

/* contexto do usuário: o que ele estuda define o que aparece */
const ctx = () => {
  const S = SA.S, p = S.profile, track = SA.track(p.goal) || null;
  const courses = track ? track.courses : ['git','html-css','js'];
  const area = track ? (SA.area(track.area) || SA.AREAS.find(a => a.track === track.id)) : null;
  const techs = [...new Set(courses.map(c => SA.course(c)?.tech).filter(Boolean))];
  const next = SA.nextLesson(courses);
  const jobs = SA.JOBS.map(j => ({j, m:SA.match(j)})).sort((a,b) => ((b.j.area === track?.area) - (a.j.area === track?.area)) || b.m - a.m);
  return {S, p, track, area, courses, techs, next, jobs};
};

/* ---------- moldura de post ---------- */
const brandAv = () => `<span class="fp-av brand">${window.BRAND_MARK || '>_'}</span>`;
const who = {
  brand: (sub) => ({av:brandAv(), name:'sudo academy', sub, verified:true}),
  course: (c, sub) => ({av:`<span class="fp-av">${SA.logo(c.tech, 'sm')}</span>`, name:c.title, sub}),
  person: (pp, sub) => ({av:SA.avatar(pp, 40), name:pp.name, sub: sub || pp.r, pid:pp.id}),
  me: (sub) => ({av:SA.avatar(SA.S.profile, 40), name:SA.S.profile.name, sub, me:true}),
  co: (j) => ({av:`<span class="fp-av co">${esc(j.co.split(/\s+/).map(w => w[0]).slice(0,2).join(''))}</span>`, name:j.co, sub:`${j.city} · ${j.mode}`}),
};
const frame = (it, body, cta = '') => {
  const f = F(), id = it.id, liked = !!f.likes[id], n = it.likes + (liked ? 1 : 0), coms = f.com[id] || [];
  const w = it.who;
  return `<article class="fp" data-id="${esc(id)}">
    <header class="fp-h">${w.av}<div><b>${esc(w.name)}${w.verified ? `<span class="fp-ver" title="Conteúdo oficial">${ico('check')}</span>` : ''}</b><small>${esc(w.sub)} · ${it.me ? 'você' : it.archived ? 'salvo' : 'há ' + ago(it.min)}</small></div>
      ${w.pid && !w.me ? `<button class="fp-follow ${f.follow[w.pid] ? 'on' : ''}" data-act="fFollow" data-id="${w.pid}">${f.follow[w.pid] ? 'Seguindo' : 'Seguir'}</button>` : ''}
      ${it.own ? `<button class="fp-x" data-act="fDel" data-id="${esc(id)}" aria-label="Apagar publicação">${ico('trash')}</button>` : ''}</header>
    ${body}
    <footer class="fp-f">
      <button class="fp-a like ${liked ? 'on' : ''}" data-act="fLike" aria-label="Curtir" data-id="${esc(id)}" data-n="${it.likes}" aria-pressed="${liked}">${ico('heart')}<span>${n || ''}</span></button>
      <button class="fp-a" data-act="fCom" aria-label="Comentários" data-id="${esc(id)}">${ico('message')}<span>${(it.coms + coms.length) || ''}</span></button>
      <button class="fp-a save ${f.saved[id] ? 'on' : ''}" data-act="fSave" data-id="${esc(id)}" aria-label="Salvar" aria-pressed="${!!f.saved[id]}">${ico('bookmark')}</button>
      ${cta}
    </footer>
    <div class="fp-com" hidden>
      <ul>${coms.map(c => `<li>${SA.avatar(SA.S.profile, 24)}<p><b>${esc(firstName() || 'Você')}</b> ${esc(c.t)}</p></li>`).join('')}</ul>
      <form data-id="${esc(id)}" class="fp-com-f"><input maxlength="300" placeholder="Escreva um comentário" aria-label="Comentário"><button class="btn-ghost" type="submit" aria-label="Enviar comentário">${ico('send')}</button></form>
    </div>
  </article>`;
};
const cta = (href, label) => `<a class="fp-cta" href="${href}">${esc(label)}${ico('right')}</a>`;

/* ---------- tipos de post ---------- */
const R = {
  clip: it => { const l = it.l, c = SA.course(l.course), co = codeOf(l.body), done = SA.S.done[l.id];
    return frame(it, `<p class="fp-t">${esc(sentence(l.body))}</p>
      <a class="fp-clip" href="#aula-${l.id}">
        ${co ? `<div class="fp-ide"><span class="dots"><i></i><i></i><i></i></span><span>${esc(l.t.toLowerCase().replace(/[^a-z0-9]+/g,'-').slice(0,28))}.${esc(co.lang === 'bash' ? 'sh' : co.lang)}</span></div><pre><code>${esc(co.code)}</code></pre>`
             : `<div class="fp-slide">${SA.logo(c.tech, 'xl')}<b>${esc(l.t)}</b><small>${esc(c.title)} · aula ${l.n}</small></div>`}
        <span class="fp-play">${ico('play')}</span><span class="fp-dur">${l.min}:00</span>${done ? `<span class="fp-seen">${ico('check')}assistida</span>` : ''}
      </a><p class="fp-cap"><b>${esc(l.t)}</b> · aula ${l.n} de ${c.lessons.length}</p>`, cta(`#aula-${l.id}`, done ? 'Rever' : 'Assistir')); },

  quiz: it => { const q = it.q, c = SA.course(q.course), ans = F().ans[q.id];
    const pctOk = 40 + hash(q.id) % 45;
    return frame(it, `<p class="fp-t"><b>Pergunta rápida.</b> Responda aqui mesmo, sem sair do feed.</p>
      <div class="fp-quiz"><p class="fp-q">${esc(strip(q.q))}</p>
      <div class="fp-opts">${q.o.map((o,i) => `<button class="fp-opt ${ans !== undefined ? (i === q.a ? 'right' : i === ans ? 'wrong' : '') : ''}" data-act="fAns" data-id="${q.id}" data-i="${i}" ${ans !== undefined ? 'disabled' : ''}><span>${'ABCD'[i]}</span>${esc(strip(o))}</button>`).join('')}</div>
      <p class="fp-exp" ${ans === undefined ? 'hidden' : ''}>${ans === q.a ? '<b>Acertou.</b> ' : ans !== undefined ? '<b>Quase.</b> ' : ''}${esc(strip(q.e || ''))} <span class="muted">${pctOk}% acertaram.</span></p></div>`, cta(`#quiz-${c.id}`, 'Quiz completo')); },

  flash: it => { const k = it.k, on = F().flip[k.id];
    return frame(it, `<button class="fp-flash ${on ? 'on' : ''}" data-act="fFlip" data-id="${k.id}" aria-pressed="${!!on}">
      <small>${esc(k.c)}</small><b>${esc(k.t)}</b><span class="fp-def">${esc(k.d)}</span><em>${on ? 'Toque para esconder' : 'Você sabe o que é? Toque para ver'}</em></button>`, cta('#flashcards', 'Revisar mais')); },

  job: it => { const j = it.j, have = j.must.filter(SA.knows);
    return frame(it, `<p class="fp-t">Vaga nova de <b>${esc(j.role)}</b>. ${esc(j.desc)}</p>
      <a class="fp-job" href="#vaga-${j.id}">${SA.ring(it.m/100, 56)}<div><b>Você tem ${have.length} de ${j.must.length} requisitos obrigatórios</b>
        <div class="fp-reqs">${j.must.map(t => `<span class="${SA.knows(t) ? 'have' : ''}">${SA.logo(t, 'sm')}${esc(SA.tech(t)?.name || t)}</span>`).join('')}</div>
        <small>${esc(j.level)} · ${SA.brl ? `${SA.brl(j.sal[0])} a ${SA.brl(j.sal[1])}` : ''}</small></div></a>`, cta(`#vaga-${j.id}`, 'Ver vaga')); },

  guide: it => { const g = it.g;
    return frame(it, `<a class="fp-art" href="#guia-${g.id}">${SA.photo(it.img)}<div><b>${esc(g.t)}</b><span>${esc(g.sum)}</span><small>${g.min} min de leitura</small></div></a>`, cta(`#guia-${g.id}`, 'Ler')); },

  hack: it => { const h = it.h, st = SA.hackStatus(h);
    return frame(it, `<p class="fp-t">${esc(sentence(h.brief, 180))}</p>
      <a class="fp-art wide" href="#hack-${h.id}">${SA.photo('h-' + h.id)}<div><b>${esc(h.t)}</b><span>${esc(st.label)} · ${esc(h.team)} · ${h.xp} XP</span></div></a>`, cta(`#hack-${h.id}`, 'Participar')); },

  problem: it => { const pr = it.pr, ok = SA.S.solved[pr.id];
    return frame(it, `<p class="fp-t"><b>Desafio do dia.</b> ${esc(sentence(pr.st, 200))}</p>
      <div class="fp-prob"><span class="d-${pr.diff === 'Fácil' ? 'facil' : pr.diff === 'Médio' ? 'medio' : 'dificil'}">${esc(pr.diff)}</span>${pr.tags.map(t => `<span>${esc(t)}</span>`).join('')}<span>+${pr.xp} XP</span>${ok ? `<span class="have">${ico('check')}resolvido</span>` : ''}</div>`, cta(`#problema-${pr.id}`, ok ? 'Ver de novo' : 'Resolver')); },

  trend: it => { const top = it.top, max = top[0][1];
    return frame(it, `<p class="fp-t">O que mais aparece como requisito obrigatório nas vagas do radar esta semana.</p>
      <ol class="fp-trend">${top.map(([id,n]) => `<li><a href="#tech-${id}">${SA.logo(id, 'sm')}<span>${esc(SA.tech(id)?.name || id)}</span></a><i><b style="width:${n/max*100}%"></b></i><small>${n} vagas</small>${SA.knows(id) ? `<em>${ico('check')}</em>` : '<em></em>'}</li>`).join('')}</ol>`, cta('#mercado', 'Abrir radar')); },

  social: it => frame(it, `<p class="fp-t big">${esc(it.text)}</p>${it.att || ''}`),

  memory: it => frame(it, `<div class="fp-mem">${ico(it.icon)}<div><small>${esc(it.k)}</small><b>${esc(it.t)}</b><span>${esc(it.d)}</span></div></div>`, it.cta || ''),

  own: it => frame(it, `<p class="fp-t big">${esc(it.text)}</p>${it.tech ? `<a class="fp-tag" href="#tech-${it.tech}">${SA.logo(it.tech, 'sm')}${esc(SA.tech(it.tech)?.name || it.tech)}</a>` : ''}`),
};

/* ---------- geração do feed (determinística por dia) ---------- */
const build = () => {
  const c = ctx(), S = c.S, day = dayKey(), r = rng(hash('feed' + day + (S.profile.name || '')));
  const pick = (arr, k) => arr.length ? arr[(hash(day) + k) % arr.length] : null;
  const myLessons = c.courses.flatMap(id => SA.course(id).lessons);
  const fresh = myLessons.filter(l => !S.done[l.id]);
  const lessons = [...fresh, ...SA.LESSONS.filter(l => !c.courses.includes(l.course) && codeOf(l.body))];
  const quizzes = [...c.courses.flatMap(id => SA.course(id).quiz), ...SA.COURSES.filter(x => !c.courses.includes(x.id)).flatMap(x => x.quiz)].filter(q => q.o && q.o.length);
  const freq = {}; SA.JOBS.forEach(j => j.must.forEach(t => freq[t] = (freq[t] || 0) + 1));
  const top = Object.entries(freq).sort((a,b) => b[1] - a[1]).slice(0, 6);
  const hacks = SA.HACKS.filter(h => SA.hackStatus(h).k !== 'fim');
  const myCourse = SA.course(c.courses[1] || c.courses[0]);
  const techName = id => SA.tech(id)?.name || id;
  const tA = c.techs[0], tB = c.techs[1] || c.techs[0];

  const social = [
    ['bia', `Terminei o curso ${myCourse.title} hoje. O que mais ajudou foi fazer o projeto final sem olhar a solução. Demorou, mas agora eu entendo o que escrevi.`, 'course'],
    ['diego', `Passei na etapa técnica! Caiu ${techName(tA)} e uma pergunta sobre como eu organizaria o código de um projeto que cresce. Os flashcards de fundamentos salvaram.`],
    ['lara', `Dia 30 de sequência. Pouco todo dia vence muito de vez em quando. Hoje foram só 20 minutos e tudo bem.`],
    ['rafa', `Alguém topa formar time para um hackathon? Estou montando um agente com RAG e preciso de alguém de frontend para a demo.`, 'hack'],
    ['julio', `Dica que mudou meu currículo: troquei "responsável por" por resultado com número. A nota foi de 58 para 84 no analisador.`],
    ['nina', `Primeira vez que um deploy meu foi para produção numa sexta e nada quebrou. Pipeline com testes faz milagre.`],
    ['caio', `Resolvi "${pick(SA.PROBLEMS, 3).t}" na Arena. Errei 4 vezes antes, mas na quinta entendi o padrão. Vale a pena não pular para a resposta.`],
    ['marina', `Entrevista final amanhã. Treinei as perguntas comportamentais no simulador usando STAR. Torçam por mim!`],
    ['bia', `Quem mais está estudando ${techName(tB)}? Queria montar um grupo para revisar juntos uma vez por semana.`],
    ['diego', `Fiz meu primeiro pull request num projeto open source. Era só uma correção de documentação, mas foi aceito.`],
    ['lara', `Mudei de área depois de 6 anos em administração. Hoje assinei como analista de dados júnior. Dá para fazer.`],
    ['julio', `Antes de desenhar a tela, converse com quem vai usar. Três entrevistas de 15 minutos mudaram todo o fluxo do meu projeto.`],
  ];

  let k = 0; const at = () => { k++; return 6 + k * (14 + r() * 26); };
  const base = (kind, id, w, extra = {}) => ({kind, id, who:w, min:at(), likes:Math.floor(4 + r() * 140), coms:Math.floor(r() * 18), ...extra});
  const make = {
    clip: i => { const l = lessons[i % lessons.length]; return l && base('clip', 'l:' + l.id, who.course(SA.course(l.course), 'Aula curta'), {l}); },
    quiz: i => { const nq = c.courses.flatMap(id => SA.course(id).quiz).length || 1; const q = quizzes[(hash(day) % nq + i) % quizzes.length]; return q && base('quiz', 'q:' + q.id, who.course(SA.course(q.course), 'Pergunta rápida'), {q}); },
    flash: i => { const kk = pick(SA.CARDS, i * 7); return base('flash', 'f:' + kk.id, who.brand('Você sabia?'), {k:kk}); },
    job: i => { const x = c.jobs[i % c.jobs.length]; return base('job', 'j:' + x.j.id, who.co(x.j), {j:x.j, m:x.m}); },
    guide: i => { const g = pick(SA.GUIDES, i); return base('guide', 'g:' + g.id, who.brand('Guia de carreira'), {g, img:['carreira','estudo','welcome'][i % 3]}); },
    hack: i => { const h = hacks[i % (hacks.length || 1)]; return h && base('hack', 'h:' + h.id, who.brand('Hackathon'), {h}); },
    problem: i => { const pr = pick(SA.PROBLEMS, i * 5); return base('problem', 'p:' + pr.id, who.brand('Arena de código'), {pr}); },
    trend: () => base('trend', 't:' + day, who.brand('Radar do mercado'), {top}),
    social: i => { const [pid, text, att] = social[i % social.length], pp = person(pid);
      const attH = att === 'course' ? `<a class="fp-tag" href="#curso-${myCourse.id}">${SA.logo(myCourse.tech, 'sm')}${esc(myCourse.title)}</a>` : att === 'hack' && hacks[0] ? `<a class="fp-tag" href="#hack-${hacks[0].id}">${ico('trophy')}${esc(hacks[0].t)}</a>` : '';
      return base('social', 's:' + hash(text), who.person(pp), {text, att:attH, pid}); },
  };

  /* lembranças e marcos do próprio usuário */
  const mine = [];
  const streak = SA.streak();
  if (streak >= 3) mine.push(base('memory', 'm:streak' + streak, who.brand('Sua sequência'), {icon:'flame', k:'Marco', t:`${streak} dias seguidos estudando`, d:'Quem estuda um pouco todo dia aprende mais do que quem faz maratonas. Continue no seu ritmo.'}));
  const firstDone = Object.entries(S.done).sort((a,b) => a[1] - b[1])[0];
  if (firstDone) { const dd = Math.floor((Date.now() - firstDone[1]) / 864e5), l = SA.lesson(firstDone[0]);
    if (dd >= 7 && l) mine.push(base('memory', 'm:first', who.brand('Lembrança'), {icon:'star', k:`Há ${dd} dias`, t:`Você concluiu sua primeira aula: “${l.t}”`, d:`Desde então foram ${Object.keys(S.done).length} aulas. Olha o quanto você já andou.`})); }

  const pattern = ['clip','social','quiz','job','social','flash','guide','clip','social','problem','trend','social','hack','quiz','social','clip','job','social'];
  const items = []; const cnt = {};
  for (let pg = 0; pg < 4; pg++) pattern.forEach(kind => { const i = cnt[kind] = (cnt[kind] ?? -1) + 1; if (kind === 'trend' && i) return; const it = make[kind](i); if (it && !items.some(x => x.id === it.id)) items.push(it); });
  items.splice(3, 0, ...mine.slice(0, 1)); if (mine[1]) items.splice(12, 0, mine[1]);
  const own = F().posts.slice().reverse().map(x => ({kind:'own', id:x.id, who:who.me(x.tech ? `estudando ${techName(x.tech)}` : 'publicação'), me:true, own:true, text:x.text, tech:x.tech, min:0, likes:0, coms:0}));
  return {c, items, own};
};

function archivedItem(id, memo) {
  const [key,ref]=id.split(':');
  const base={id,min:1,likes:0,coms:0,archived:true};
  if (key==='l') { const l=SA.lesson(ref); if(l) return {...base,kind:'clip',l,who:who.course(SA.course(l.course),'Aula curta')}; }
  if (key==='q') { const q=SA.COURSES.flatMap(c=>c.quiz).find(q=>q.id===ref); if(q) return {...base,kind:'quiz',q,who:who.course(SA.course(q.course),'Pergunta rápida')}; }
  if (key==='f') { const k=SA.CARDS.find(k=>k.id===ref); if(k) return {...base,kind:'flash',k,who:who.brand('Flashcard')}; }
  if (key==='g') { const g=SA.GUIDES.find(g=>g.id===ref); if(g) return {...base,kind:'guide',g,img:'carreira',who:who.brand('Guia de carreira')}; }
  if (key==='h') { const h=SA.HACKS.find(h=>h.id===ref); if(h) return {...base,kind:'hack',h,who:who.brand('Hackathon')}; }
  if (key==='j') { const j=SA.JOBS.find(j=>j.id===ref); if(j) return {...base,kind:'job',j,m:SA.match(j),who:who.co(j)}; }
  if (key==='p') { const pr=SA.PROBLEMS.find(p=>p.id===ref); if(pr) return {...base,kind:'problem',pr,who:who.brand('Arena de código')}; }
  if (key==='s' && person(memo?.pid)) return {...base,kind:'social',text:memo.text,who:who.person(person(memo.pid)),pid:memo.pid};
  if (key==='m' && memo) return {...base,kind:'memory',k:memo.k,t:memo.t,d:memo.d,icon:'star',who:who.brand('Lembrança')};
  if (key==='t') {
    const freq={}; SA.JOBS.forEach(j=>j.must.forEach(t=>freq[t]=(freq[t]||0)+1));
    return {...base,kind:'trend',top:Object.entries(freq).sort((a,b)=>b[1]-a[1]).slice(0,6),who:who.brand('Radar do mercado')};
  }
  return null;
}

/* ---------- stories ---------- */
const stories = c => {
  const S = c.S, streak = SA.streak(), fn = firstName(), n = c.next;
  const flash = SA.CARDS[hash(dayKey()) % SA.CARDS.length];
  const hk = SA.HACKS.find(h => SA.hackStatus(h).k === 'aberto');
  const list = [
    {id:'me', label:'Seu dia', thumb:SA.avatar(S.profile, 56), slides:[
      {k:greet(), t:`${fn}, ${streak ? `${streak} dia${streak>1?'s':''} seguidos` : 'hoje é um bom dia para começar'}`, d:streak ? 'Sua sequência continua viva. Uma aula curta já mantém.' : 'Uma aula de 10 minutos já começa uma sequência.'},
      ...(n ? [{k:'Próxima aula', t:n.t, d:`${SA.course(n.course).title} · ${n.min} min`, href:`#aula-${n.id}`, cta:'Continuar', art:SA.logo(SA.course(n.course).tech, 'xl')}] : []),
      {k:'Seu nível', t:`${SA.levelOf(S.xp).name}`, d:`${S.xp} XP no total. Cada aula, quiz e problema soma.`, href:'#painel', cta:'Ver meu painel'}]},
    ...(n ? [{id:'next-' + n.id, label:SA.tech(SA.course(n.course).tech)?.name || 'Aula', thumb:SA.logo(SA.course(n.course).tech, 'lg'), slides:[{k:'Continue de onde parou', t:n.t, d:sentence(n.body, 160), href:`#aula-${n.id}`, cta:'Assistir agora', art:SA.logo(SA.course(n.course).tech, 'xl')}]}] : []),
    {id:'jobs', label:'Vagas', thumb:`<span class="st-ico">${ico('radar')}</span>`, slides:c.jobs.slice(0,3).map(({j,m}) => ({k:`${m}% compatível`, t:j.role, d:`${j.co} · ${j.city} · ${j.mode}`, href:`#vaga-${j.id}`, cta:'Ver vaga'}))},
    {id:'tip', label:'Dica', thumb:`<span class="st-ico">${ico('bulb')}</span>`, slides:[{k:'Termo do dia · ' + flash.c, t:flash.t, d:flash.d, href:'#flashcards', cta:'Mais flashcards'}]},
    ...(hk ? [{id:'hack-' + hk.id, label:'Hackathon', thumb:SA.photo('h-' + hk.id, 'st-photo'), slides:[{k:SA.hackStatus(hk).label, t:hk.t, d:sentence(hk.brief, 170), href:`#hack-${hk.id}`, cta:'Ver desafio', bg:'h-' + hk.id}]}] : []),
    ...PEOPLE.slice(0, 5).map((pp, i) => ({id:'p-' + pp.id, label:pp.name.split(' ')[0], thumb:SA.avatar(pp, 56), slides:[{k:pp.r, t:pp.name, d:['Estudando todo dia antes do trabalho.','Procurando time para o próximo hackathon.','Acabou de concluir um certificado.','Primeira entrevista técnica esta semana.','Revisando flashcards no ônibus.'][i], who:pp}]})),
  ];
  return list;
};
let ST = null;
const stRender = () => {
  const m = $('#modal'), s = ST.list[ST.i], sl = s.slides[ST.k];
  F().seen[s.id] = dayKey(); SA.save();
  m.innerHTML = `<div class="story" role="dialog" aria-modal="true" aria-label="${esc(s.label)}">
    <div class="st-bars">${s.slides.map((_, i) => `<i class="${i < ST.k ? 'done' : i === ST.k ? 'cur' : ''}"><b></b></i>`).join('')}</div>
    <header class="st-h">${sl.who ? SA.avatar(sl.who, 32) : `<span class="st-mini">${s.thumb}</span>`}<b>${esc(s.label)}</b><button class="st-x" data-act="closeModal" aria-label="Fechar">${ico('x')}</button></header>
    <div class="st-body ${sl.bg ? 'has-bg' : ''}">${sl.bg ? SA.photo(sl.bg, 'st-bg') : ''}
      ${sl.art ? `<div class="st-art">${sl.art}</div>` : ''}
      <small>${esc(sl.k)}</small><h2>${esc(sl.t)}</h2><p>${esc(sl.d)}</p>
      ${sl.href ? `<a class="btn" href="${sl.href}" data-act="closeModal">${esc(sl.cta)}</a>` : ''}</div>
    <button class="st-nav prev" data-act="stNav" data-d="-1" aria-label="Anterior"></button><button class="st-nav next" data-act="stNav" data-d="1" aria-label="Próximo"></button>
  </div>`;
  m.hidden = false;
  m.querySelector('.st-x')?.focus();
  m.querySelector('.st-bars .cur b')?.addEventListener('animationend', () => stGo(1));
  const tile = document.querySelector(`.st-tile[data-id="${CSS.escape(s.id)}"]`); tile?.classList.add('seen');
};
const stGo = d => { if (!ST || $('#modal').hidden) return; const s = ST.list[ST.i];
  ST.k += d;
  if (ST.k >= s.slides.length) { ST.i++; ST.k = 0; } else if (ST.k < 0) { ST.i = Math.max(0, ST.i - 1); ST.k = 0; }
  if (ST.i >= ST.list.length) { SA.closeModal(); ST = null; return; }
  stRender(); };
A.story = el => { ST = {list:stories(ctx()), i:0, k:0}; ST.i = Math.max(0, ST.list.findIndex(s => s.id === el.dataset.id)); stRender(); };
A.stNav = el => stGo(+el.dataset.d);
document.addEventListener('keydown', e => { if (!ST || $('#modal').hidden || !$('#modal .story')) return; if (e.key === 'ArrowRight') stGo(1); else if (e.key === 'ArrowLeft') stGo(-1); });

/* ---------- destaques (carrossel com banners) ---------- */
const promos = c => {
  const hk = SA.HACKS.find(h => SA.hackStatus(h).k === 'aberto'), pr = SA.PROBLEMS[hash(dayKey()) % SA.PROBLEMS.length];
  return [
    c.track && {img:SA.areaImg(c.track.area, c.area?.id || ''), k:'Sua trilha', t:c.track.name, d:`${Math.round(SA.trackProg(c.track.id)*100)}% concluído. ${c.next ? 'Próxima aula: ' + c.next.t + '.' : 'Trilha completa!'}`, href:c.next ? '#aula-' + c.next.id : '#trilha-' + c.track.id, cta:c.next ? 'Continuar' : 'Ver trilha'},
    hk && {img:'h-' + hk.id, k:'Hackathon · ' + SA.hackStatus(hk).label.replace('Aberto · ', ''), t:hk.t, d:sentence(hk.brief, 120), href:'#hack-' + hk.id, cta:'Participar'},
    {img:'b-mercado', k:'Radar do mercado', t:'O que as vagas estão pedindo agora', d:`${SA.JOBS.length} vagas analisadas, com o caminho para estudar cada requisito.`, href:'#mercado', cta:'Abrir radar'},
    {img:'b-arena', k:'Desafio do dia · ' + pr.diff, t:pr.t, d:sentence(pr.st, 110), href:'#problema-' + pr.id, cta:'Resolver'},
    {img:'b-entrevista', k:'Simulador de entrevista', t:'Treine antes da entrevista de verdade', d:'Perguntas técnicas e comportamentais, com roteiro STAR para responder.', href:'#entrevista', cta:'Treinar'},
  ].filter(Boolean);
};
let promoT = null;
const promoGo = i => { const box = $('#promo'); if (!box) { clearInterval(promoT); return; } const n = box.querySelectorAll('.pr-slide').length; i = (i + n) % n; box.dataset.i = i;
  box.querySelectorAll('.pr-slide').forEach((s, j) => { s.classList.toggle('on', j === i); s.setAttribute('aria-hidden', j !== i); s.querySelectorAll('a').forEach(a => a.tabIndex = j === i ? 0 : -1); });
  box.querySelectorAll('.pr-dots button').forEach((b, j) => b.setAttribute('aria-current', j === i)); };
A.promo = el => { promoGo(+el.dataset.i); clearInterval(promoT); };
A.promoStep = el => { promoGo(+$('#promo').dataset.i + +el.dataset.d); clearInterval(promoT); };

/* ---------- página ---------- */
const PAGE = 8;
P.inicio = main => {
  const S = SA.S;
  if (!S.profile.name) return P.painel(main);
  const {c, items, own} = build(), f = F(), tab = SA.ui.feedTab, L = SA.levelOf(S.xp), streak = SA.streak();
  const st = stories(c);
  // Uma troca de dia ou de trilha pode tirar um item do feed sem removê-lo dos salvos.
  const current = new Map([...own,...items].map(x=>[x.id,x]));
  SA.ui.feedItems = current;
  let list = tab === 'saved' ? Object.keys(f.saved).reverse().map(id=>current.get(id) || archivedItem(id,f.archive[id])).filter(Boolean)
    : tab === 'following' ? [...own, ...items.filter(x => x.pid && f.follow[x.pid])]
    : [...own, ...items];
  const freq = {}; SA.JOBS.forEach(j => j.must.forEach(t => freq[t] = (freq[t] || 0) + 1));
  const hot = Object.entries(freq).sort((a,b) => b[1] - a[1]).slice(0, 5);
  const sugg = PEOPLE.filter(pp => !f.follow[pp.id]).slice(0, 3);

  main.innerHTML = `
  ${SA.skin==='pro' ? SA.head('Comunidade','Explore aulas e desafios com perfis de demonstração. Suas publicações ficam neste navegador.') : ''}
  ${S.demo && SA.skin!=='pro' ? `<div class="banner">${ico('eye')}<p><b>Perfil de exemplo.</b> As publicações e as pessoas são exemplos. Você pode criar um perfil para começar do zero.</p><button class="btn" data-act="onboard">Usar com meu perfil</button></div>` : ''}
  <div class="feed-wrap">
    <div class="feed">
      <div class="stories" role="list">${st.map(s => `<button class="st-tile ${f.seen[s.id] === dayKey() ? 'seen' : ''}" data-act="story" data-id="${esc(s.id)}" role="listitem"><span class="st-ring">${s.thumb}</span><small>${esc(s.label)}</small></button>`).join('')}</div>

      ${(() => { const pm = promos(c); return `<section class="promo" id="promo" data-i="0" aria-roledescription="carrossel" aria-label="Destaques">
        ${pm.map((x, i) => `<a class="pr-slide ${i ? '' : 'on'}" href="${x.href}" aria-hidden="${!!i}" ${i ? 'tabindex="-1"' : ''}>${SA.photo(x.img, 'pr-img')}<div class="pr-in"><small>${esc(x.k)}</small><b>${esc(x.t)}</b><span>${esc(x.d)}</span><em class="btn">${esc(x.cta)}${ico('right')}</em></div></a>`).join('')}
        <button class="pr-arrow prev" data-act="promoStep" data-d="-1" aria-label="Anterior">${ico('left')}</button><button class="pr-arrow next" data-act="promoStep" data-d="1" aria-label="Próximo">${ico('right')}</button>
        <div class="pr-dots">${pm.map((_, i) => `<button data-act="promo" data-i="${i}" aria-label="Destaque ${i+1}" aria-current="${!i}"></button>`).join('')}</div>
      </section>`; })()}

      <form class="composer" id="composer">
        ${SA.avatar(S.profile, 40)}
        <div><textarea id="cp-text" rows="1" maxlength="500" placeholder="${greet()}, ${esc(firstName())}. O que você estudou hoje?" aria-label="Escreva uma publicação"></textarea>
        <div class="cp-row"><select id="cp-tech" aria-label="Sobre qual tecnologia"><option value="">Sobre…</option>${c.techs.concat(SA.TECHS.map(t => t.id).filter(id => !c.techs.includes(id)).slice(0, 12)).map(id => `<option value="${id}">${esc(SA.tech(id)?.name || id)}</option>`).join('')}</select><button class="btn" type="submit">Publicar</button></div></div>
      </form>

      <nav class="feed-tabs" role="tablist">${[['foryou','Para você'],['following','Seguindo'],['saved','Salvos']].map(([k,n]) => `<button role="tab" aria-selected="${tab===k}" class="${tab===k?'on':''}" data-act="fTab" data-t="${k}">${n}</button>`).join('')}</nav>

      <div id="feed-list">${list.length ? list.slice(0, PAGE).map(it => R[it.kind](it)).join('') : `<div class="feed-empty">${ico(tab === 'saved' ? 'bookmark' : 'users')}<p>${tab === 'saved' ? 'Nada salvo ainda. Toque no marcador de um post para guardar aqui.' : 'Você ainda não segue ninguém. Siga pessoas na coluna ao lado ou nos posts.'}</p></div>`}</div>
      <div id="feed-more" class="feed-more"></div>
    </div>

    <aside class="rail">
      <section class="rail-me">
        <a href="#perfil" class="rm-id">${SA.avatar(S.profile, 48)}<div><b>${esc(S.profile.name)}</b><small>${esc(S.profile.title || (c.track ? c.track.name : 'Estudante'))}</small></div></a>
        <dl><div><dt>Sequência</dt><dd>${ico('flame')}${streak} d</dd></div><div><dt>Nível</dt><dd>${L.lv}</dd></div><div><dt>XP</dt><dd>${S.xp}</dd></div></dl>
        ${SA.bar((S.xp - L.cur) / (L.next - L.cur) * 100)}<small class="muted">${L.next - S.xp} XP para ${esc(SA.LEVELS[Math.min(L.lv + 1, SA.LEVELS.length - 1)])}</small>
        <a class="link" href="#painel">Ver meu painel completo</a>
      </section>
      ${c.next ? `<a class="rail-next" href="#aula-${c.next.id}">${SA.logo(SA.course(c.next.course).tech, 'lg')}<div><small>Continue de onde parou</small><b>${esc(c.next.t)}</b></div>${ico('play')}</a>` : ''}
      <section class="rail-box"><h3>Em alta nas vagas</h3>
        <ol class="rail-hot">${hot.map(([id,n], i) => `<li><a href="#tech-${id}"><span class="n">${i+1}</span>${SA.logo(id, 'sm')}<span>${esc(SA.tech(id)?.name || id)}</span><small>${n} vagas</small></a></li>`).join('')}</ol></section>
      ${sugg.length ? `<section class="rail-box"><h3>Estudando com você</h3>
        <ul class="rail-ppl">${sugg.map(pp => `<li>${SA.avatar(pp, 36)}<div><b>${esc(pp.name)}</b><small>${esc(pp.r)}</small></div><button class="fp-follow" data-act="fFollow" data-id="${pp.id}">Seguir</button></li>`).join('')}</ul></section>` : ''}
      <p class="rail-note">Pessoas, publicações e vagas da comunidade são exemplos para demonstrar a plataforma.</p>
    </aside>
  </div>`;

  clearInterval(promoT);
  if (SA.skin!=='pro' && !matchMedia('(prefers-reduced-motion: reduce)').matches) promoT = setInterval(() => { const b = $('#promo'); if (!b) return clearInterval(promoT); if (!b.matches(':hover, :focus-within') && !document.hidden) promoGo(+b.dataset.i + 1); }, 6000);

  /* rolagem infinita, com fim tranquilo */
  let shown = Math.min(PAGE, list.length);
  const more = $('#feed-more');
  const paint = () => {
    if (shown >= list.length) { more.innerHTML = list.length ? `<div class="feed-end">${ico('check')}<b>Você está em dia.</b><span>Viu tudo de hoje. ${c.next ? `Que tal a próxima aula? <a href="#aula-${c.next.id}">${esc(c.next.t)}</a>` : ''}</span></div>` : ''; return; }
    more.innerHTML = `<button class="btn-ghost" data-act="fMore">Carregar mais</button>`;
  };
  A.fMore = () => { const add = list.slice(shown, shown + PAGE); shown += add.length; $('#feed-list').insertAdjacentHTML('beforeend', add.map(it => R[it.kind](it)).join('')); paint(); };
  paint();
  if ('IntersectionObserver' in window) { const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting) && shown < list.length && document.body.contains(more)) A.fMore(); else if (!document.body.contains(more)) io.disconnect(); }, {rootMargin:'600px'}); io.observe(more); }

  /* publicar */
  const ta = $('#cp-text');
  ta.addEventListener('input', () => { ta.style.height = 'auto'; ta.style.height = Math.min(220, ta.scrollHeight) + 'px'; });
  $('#composer').addEventListener('submit', e => { e.preventDefault(); const text = ta.value.trim(); if (!text) { ta.focus(); return; }
    F().posts.push({id:'u:' + Date.now().toString(36), ts:Date.now(), text, tech:$('#cp-tech').value}); SA.addXP(5, 'publicação'); SA.save(); SA.ui.feedTab = 'foryou'; SA.render(); });
  bindCom();
};
function comSubmit(e) {
  const fm = e.target.closest('.fp-com-f'); if (!fm) return; e.preventDefault();
  const inp = fm.querySelector('input'), t = inp.value.trim(); if (!t) return;
  const id = fm.dataset.id, f = F(); (f.com[id] = f.com[id] || []).push({t, ts:Date.now()}); SA.save();
  fm.previousElementSibling.insertAdjacentHTML('beforeend', `<li>${SA.avatar(SA.S.profile, 24)}<p><b>${esc(firstName() || 'Você')}</b> ${esc(t)}</p></li>`);
  const b = fm.closest('.fp').querySelector('[data-act="fCom"] span'); b.textContent = (+b.textContent || 0) + 1; inp.value = '';
}
const mainEl = () => $('#main');
let comBound = false;
const bindCom = () => { if (comBound || !mainEl()) return; mainEl().addEventListener('submit', comSubmit); comBound = true; };

/* ---------- ações ---------- */
A.fTab = el => { SA.ui.feedTab = el.dataset.t; SA.render(); };
A.fLike = el => { const f = F(), id = el.dataset.id; f.likes[id] = !f.likes[id]; if (!f.likes[id]) delete f.likes[id]; SA.save();
  el.classList.toggle('on', !!f.likes[id]); el.setAttribute('aria-pressed', !!f.likes[id]); el.querySelector('span').textContent = (+el.dataset.n + (f.likes[id] ? 1 : 0)) || ''; };
A.fSave = el => {
  const f = F(), id = el.dataset.id, item=SA.ui.feedItems.get(id);
  if (f.saved[id]) {
    delete f.saved[id]; delete f.archive[id];
  } else {
    f.saved[id]=true;
    if (item?.kind==='social') f.archive[id]={pid:item.pid,text:item.text};
    if (item?.kind==='memory') f.archive[id]={k:item.k,t:item.t,d:item.d};
  }
  SA.save();
  if (SA.ui.feedTab==='saved') SA.render(true);
  el.classList.toggle('on', !!f.saved[id]); el.setAttribute('aria-pressed', !!f.saved[id]); SA.toast(f.saved[id] ? 'Salvo. Está na aba Salvos.' : 'Removido dos salvos'); };
A.fCom = el => { const box = el.closest('.fp').querySelector('.fp-com'); box.hidden = !box.hidden; if (!box.hidden) box.querySelector('input').focus(); };
A.fFollow = el => { const f = F(), id = el.dataset.id; f.follow[id] = !f.follow[id]; if (!f.follow[id]) delete f.follow[id]; SA.save();
  $$(`.fp-follow[data-id="${id}"]`).forEach(b => { b.classList.toggle('on', !!f.follow[id]); b.textContent = f.follow[id] ? 'Seguindo' : 'Seguir'; });
  SA.toast(f.follow[id] ? `Seguindo ${person(id).name}` : `Deixou de seguir ${person(id).name}`); };
A.fDel = el => { const f = F(); for (const k of ['saved','archive','likes','com']) delete f[k][el.dataset.id]; f.posts = f.posts.filter(x => x.id !== el.dataset.id); SA.save(); el.closest('.fp').remove(); SA.toast('Publicação apagada'); };
A.fFlip = el => { const f = F(), id = el.dataset.id; f.flip[id] = !f.flip[id]; SA.save(); el.classList.toggle('on', !!f.flip[id]); el.setAttribute('aria-pressed', !!f.flip[id]); el.querySelector('em').textContent = f.flip[id] ? 'Toque para esconder' : 'Você sabe o que é? Toque para ver'; };
A.fAns = el => { const f = F(), id = el.dataset.id, i = +el.dataset.i; if (f.ans[id] !== undefined) return;
  const q = SA.COURSES.flatMap(c => c.quiz).find(x => x.id === id); if (!q) return;
  f.ans[id] = i; SA.save();
  const box = el.closest('.fp-quiz');
  box.querySelectorAll('.fp-opt').forEach((b, j) => { b.disabled = true; if (j === q.a) b.classList.add('right'); else if (j === i) b.classList.add('wrong'); });
  const ex = box.querySelector('.fp-exp'); ex.hidden = false; ex.insertAdjacentHTML('afterbegin', i === q.a ? '<b>Acertou.</b> ' : '<b>Quase.</b> ');
  if (i === q.a) SA.addXP(5, 'pergunta do feed'); };
})();
