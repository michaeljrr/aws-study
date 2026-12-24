/* Timed mock exam: 65 questions in the real domain mix, flags, review, score by domain. Survives a page reload. */
(function () {
  const { $, h, store, shuffle } = NC, { ALL, make, right, choices, explain, letters, DOM } = NCQ, area = $('#mock');
  const CFG = { SAA: { name: 'Solutions Architect – Associate (SAA-C03)', min: 130, pass: 72, mix: { 1: 20, 2: 17, 3: 16, 4: 12 } }, CLF: { name: 'Cloud Practitioner (CLF-C02)', min: 90, pass: 70, mix: { 1: 16, 2: 19, 3: 22, 4: 8 } } };
  let ex = null, at = 0, timer = 0;
  const total = c => Object.values(c.mix).reduce((a, b) => a + b, 0);
  const save = () => store.set('mock', ex && !ex.over ? { exam: ex.exam, end: ex.end, at, s: ex.s.map(s => ({ id: s.q.id, o: s.order, p: [...s.pick], f: s.flag })) } : null);
  function start(exam, quick) {
    const mix = CFG[exam].mix, s = shuffle(Object.entries(mix).flatMap(([d, n]) => shuffle(ALL.filter(q => q.exam === exam && q.d === +d)).slice(0, quick ? Math.round(n * 20 / total(CFG[exam])) : n)).map(make));
    ex = { exam, s, end: Date.now() + CFG[exam].min * 60000 * s.length / total(CFG[exam]), over: false }; at = 0; save(); run();
  }
  function run() { clearInterval(timer); timer = setInterval(tick, 1000); render(); tick(); }
  function tick() { if (!ex || ex.over) return; const t = Math.max(0, Math.round((ex.end - Date.now()) / 1000)), e = $('#mk-time'); if (e) e.textContent = `${Math.floor(t / 60)}:${String(t % 60).padStart(2, '0')}`; if (!t) finish(); }
  function finish() {
    clearInterval(timer); ex.over = true; ex.s.forEach(s => s.done = true); save(); const ok = ex.s.filter(right).length;
    const log = store.get('mocklog', []); log.unshift({ t: Date.now(), exam: ex.exam, ok, n: ex.s.length }); store.set('mocklog', log.slice(0, 20)); render(); area.scrollIntoView({ block: 'start' });
  }
  function menu() {
    const log = store.get('mocklog', []); area.innerHTML = '';
    area.append(h('div', { class: 'cards' }, ...Object.entries(CFG).map(([k, c]) => h('div', { class: 'card' }, h('h3', null, c.name), h('p', null, `${total(c)} questions in ${c.min} minutes, in the mix of the real exam.`),
      h('button', { class: 'btn', onclick: () => start(k, false) }, 'Start full exam'), ' ', h('button', { class: 'btn secondary', onclick: () => start(k, true) }, 'Short: about 20 questions')))));
    if (log.length) area.append(h('h3', null, 'Your results'), h('div', { class: 'table-wrap' }, h('table', null, h('thead', null, h('tr', null, h('th', null, 'Date'), h('th', null, 'Exam'), h('th', null, 'Correct'))), h('tbody', null, ...log.map(r => h('tr', null, h('td', null, new Date(r.t).toLocaleString()), h('td', null, r.exam), h('td', null, `${r.ok} / ${r.n} (${Math.round(100 * r.ok / r.n)}%)`)))))));
  }
  function result() {
    const ok = ex.s.filter(right).length, pct = Math.round(100 * ok / ex.s.length), pass = pct >= CFG[ex.exam].pass;
    return h('div', { class: 'panel' }, h('h3', { style: 'margin-top:0' }, `${ok} of ${ex.s.length} correct (${pct}%)`),
      h('p', { html: `${pass ? 'A good result. ' : 'Not there yet. '}The real exam reports a scaled score (pass: ${CFG[ex.exam].pass}0 of 1,000), so a percentage is only a rough guide. Aim for <b>80% or more</b> here before you book.` }),
      h('div', { class: 'topic-bars' }, ...Object.entries(DOM[ex.exam]).map(([d, n]) => { const qs = ex.s.filter(s => s.q.d === +d), k = qs.filter(right).length, p = qs.length ? 100 * k / qs.length : 0; return h('div', { class: 'topic-bar', html: `<span class="name">${n}</span><div class="track"><div style="width:${Math.max(3, p)}%;background:var(--${p >= 80 ? 'good' : p >= 60 ? 'warn' : 'bad'})"></div></div><span class="num">${k} / ${qs.length}</span>` }); })),
      h('p', null, 'Look at every question below, also those that you guessed right. ', h('button', { class: 'btn', onclick: () => { ex = null; menu(); } }, 'New exam')));
  }
  function render() {
    area.innerHTML = ''; const s = ex.s[at], left = ex.s.filter(x => x.pick.size !== x.q.a.length).length;
    if (ex.over) area.append(result());
    else area.append(h('div', { class: 'stat-strip' }, h('span', null, h('b', { id: 'mk-time' }, ''), 'left'), h('span', null, h('b', null, left), 'not answered'), h('span', null, h('b', null, ex.s.filter(x => x.flag).length), 'marked for review')));
    const cls = (x, i) => [i === at ? 'cur' : '', x.flag ? 'flag' : '', ex.over ? (right(x) ? 'ok' : 'no') : x.pick.size === x.q.a.length ? 'ans' : ''].join(' ');
    const nav = h('div', { class: 'mock-nav' }, ...ex.s.map((x, i) => h('button', { class: cls(x, i), 'aria-label': 'Question ' + (i + 1), onclick: () => { at = i; save(); render(); } }, i + 1)));
    const list = choices(s, () => { save(); nav.children[at].className = cls(s, at); const b = area.querySelectorAll('.stat-strip b')[1]; if (b) b.textContent = ex.s.filter(x => x.pick.size !== x.q.a.length).length; });
    const body = h('div', { class: 'q-body' }, h('div', { class: 'q-text', html: s.q.q }), list);
    if (ex.over) body.append(h('div', { class: 'q-feedback ' + (right(s) ? 'good' : 'bad') }, h('span', null, right(s) ? 'Correct.' : `The right answer is ${letters(s)}.`)), explain(s));
    const go = d => () => { at = Math.max(0, Math.min(ex.s.length - 1, at + d)); save(); render(); };
    area.append(nav, h('div', { class: 'q-card' }, h('div', { class: 'q-head' }, h('span', { class: 'tag' }, `Question ${at + 1} of ${ex.s.length}`), ex.over ? h('span', { class: 'small muted' }, DOM[ex.exam][s.q.d]) : null), body,
      h('div', { class: 'q-foot' }, h('button', { class: 'btn secondary', disabled: !at, onclick: go(-1) }, '←'), !ex.over && h('button', { class: 'btn secondary', onclick: () => { s.flag = !s.flag; save(); render(); } }, s.flag ? 'Remove mark' : 'Mark for review'), h('span', { class: 'spacer' }),
        !ex.over && h('button', { class: 'btn ' + (at === ex.s.length - 1 ? '' : 'secondary'), onclick: () => { if (confirm(left ? `${left} questions are not answered. Finish anyway?` : 'Finish the exam?')) finish(); } }, 'Finish'), at < ex.s.length - 1 && h('button', { class: 'btn', onclick: go(1) }, 'Next →'))));
    tick();
  }
  const old = store.get('mock', null);
  if (old && old.end > Date.now() && old.s.every(x => ALL.some(q => q.id === x.id))) { ex = { exam: old.exam, end: old.end, over: false, s: old.s.map(x => ({ q: ALL.find(q => q.id === x.id), order: x.o, pick: new Set(x.p), flag: x.f, done: false })) }; at = old.at; run(); } else menu();
})();
