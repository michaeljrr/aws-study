/* Question bank: filters, one card at a time, history and results per topic. */
(function () {
  const { $, h, store, PAGES, shuffle } = NC, { ALL, make, right, choices, explain, letters, title, DOM } = NCQ;
  const topics = [...new Set(ALL.map(q => q.t))].sort((a, b) => PAGES.findIndex(p => p.id === a) - PAGES.findIndex(p => p.id === b));
  let stats = store.get('qstats', {}); const par = new URLSearchParams(location.search).get('topic');
  let sel = new Set(topics.includes(par) ? [par] : topics), hist = [], at = -1; const ses = { n: 0, ok: 0 };
  $('#qz-exam').value = store.get('qexam', '');
  const pool = () => { const x = $('#qz-exam').value; return ALL.filter(q => sel.has(q.t) && (!x || q.exam === x)); };
  const score = q => { const s = stats[q.id]; return s ? (s.ok + 1) / (s.n + 2) : .5; };
  function pick() {
    const last = hist.length ? hist[hist.length - 1].q.id : null, p = pool(), all = p.length > 1 ? p.filter(q => q.id !== last) : p; if (!all.length) return null;
    const s = shuffle(all); return $('#qz-order').value === 'weak' ? s.sort((a, b) => score(a) - score(b))[Math.floor(Math.random() * Math.min(4, s.length))] : s[0];
  }
  function drawTopics() {
    const box = $('#topics'), x = $('#qz-exam').value; box.innerHTML = '';
    topics.forEach(t => box.append(h('button', { class: 'toggle' + (sel.has(t) ? ' on' : ''), 'aria-pressed': sel.has(t), onclick: () => { sel.has(t) ? sel.delete(t) : sel.add(t); drawTopics(); fresh(); } }, title(t), h('span', { class: 'n' }, ALL.filter(q => q.t === t && (!x || q.exam === x)).length))));
  }
  function drawStats() {
    $('#qz-session').innerHTML = `<span><b>${ses.n}</b>answered</span><span><b>${ses.n ? Math.round(100 * ses.ok / ses.n) + '%' : '—'}</b>correct</span><span><b>${pool().length}</b>questions match</span><span><b>${ALL.filter(q => stats[q.id] && stats[q.id].ok).length} / ${ALL.length}</b>answered correctly once</span>`;
    $('#qz-stats').innerHTML = topics.map(t => {
      const qs = ALL.filter(q => q.t === t && stats[q.id]), n = qs.reduce((a, q) => a + stats[q.id].n, 0), ok = qs.reduce((a, q) => a + stats[q.id].ok, 0), pct = n ? 100 * ok / n : 0, col = !n ? 'var(--border-strong)' : pct >= 80 ? 'var(--good)' : pct >= 60 ? 'var(--warn)' : 'var(--bad)';
      return `<div class="topic-bar"><span class="name">${title(t)}</span><div class="track"><div style="width:${n ? Math.max(4, pct) : 0}%;background:${col}"></div></div><span class="num">${n ? `${Math.round(pct)}% of ${n}` : 'not tried'}</span></div>`;
    }).join('');
  }
  function next() { const q = pick(); if (q) { hist.push(make(q)); if (hist.length > 60) hist.shift(); } at = q ? hist.length - 1 : -1; render(); drawStats(); }
  function fresh() { if (hist.length && !hist[hist.length - 1].done) hist.pop(); next(); }
  function finish(s) {
    if (s.done || s.pick.size !== s.q.a.length) return; s.done = true; const ok = right(s), r = stats[s.q.id] || { n: 0, ok: 0 };
    r.n++; ses.n++; if (ok) { r.ok++; ses.ok++; } stats[s.q.id] = r; store.set('qstats', stats); render(); drawStats();
  }
  function render() {
    const area = $('#qz-area'); area.innerHTML = ''; const s = hist[at];
    if (!s) { area.append(h('div', { class: 'card' }, 'No question matches. Choose at least one topic, or another exam.')); return; }
    const { q } = s, r = stats[q.id], list = choices(s, () => { if (q.a.length === 1) finish(s); else go.disabled = s.pick.size !== q.a.length; });
    const go = h('button', { class: 'btn', disabled: true, onclick: () => finish(s) }, 'Check'), body = h('div', { class: 'q-body' }, h('div', { class: 'q-text', html: q.q }), list);
    if (q.a.length > 1 && !s.done) body.append(go);
    if (s.done) { const ok = right(s); body.append(h('div', { class: 'q-feedback ' + (ok ? 'good' : 'bad') }, h('span', { class: 'ico' }, ok ? '✓' : '✗'), h('span', null, ok ? 'Correct.' : `Not quite. The right answer is ${letters(s)}.`)), explain(s)); }
    area.append(h('div', { class: 'q-card' },
      h('div', { class: 'q-head' }, h('span', { class: 'tag' }, q.exam), h('span', { class: 'tag kind' }, title(q.t)), h('span', { class: 'small muted' }, `Domain ${q.d}: ${DOM[q.exam][q.d]}`), h('span', { class: 'hist' }, r ? `${r.ok}/${r.n} correct so far` : 'New')),
      body, h('div', { class: 'q-foot' }, h('button', { class: 'btn secondary', disabled: at <= 0, onclick: () => { at--; render(); } }, '← Previous'), h('span', { class: 'spacer' }),
        h('button', { class: 'btn', onclick: () => { if (at < hist.length - 1) { at++; render(); } else if (s.done) next(); else fresh(); } }, s.done || at < hist.length - 1 ? 'Next question →' : 'Skip →'))));
    s.keys = list;
  }
  $('#qz-all').onclick = () => { sel = new Set(topics); drawTopics(); fresh(); }; $('#qz-none').onclick = () => { sel = new Set(); drawTopics(); fresh(); };
  $('#qz-order').onchange = fresh; $('#qz-exam').onchange = () => { store.set('qexam', $('#qz-exam').value); drawTopics(); fresh(); };
  $('#qz-reset').onclick = () => { if (confirm('Delete your question results in this browser?')) { stats = {}; store.set('qstats', {}); drawStats(); render(); } };
  document.addEventListener('keydown', e => {
    if (!e.target.matches || e.target.matches('input, textarea, select') || e.ctrlKey || e.metaKey || e.altKey) return; const s = hist[at]; if (!s) return; const k = 'abcde'.indexOf(e.key.toLowerCase());
    if (k >= 0 && !s.done && s.keys.children[k]) s.keys.children[k].click();
    else if (e.key === 'Enter' && !e.target.matches('button, a, summary')) { e.preventDefault(); if (!s.done) finish(s); else if (at < hist.length - 1) { at++; render(); } else next(); }
  });
  drawTopics(); next();
})();
