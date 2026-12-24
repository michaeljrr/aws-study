/* One question card, used by the question bank and the mock exam. state = { q, order, pick:Set, done } */
(function () {
  const { h, PAGES, shuffle } = NC;
  const title = id => (PAGES.find(p => p.id === id) || {}).short || id, file = id => (PAGES.find(p => p.id === id) || {}).file;
  const DOM = {
    SAA: { 1: 'Secure architectures', 2: 'Resilient architectures', 3: 'High-performing architectures', 4: 'Cost-optimized architectures' },
    CLF: { 1: 'Cloud concepts', 2: 'Security and compliance', 3: 'Cloud technology and services', 4: 'Billing, pricing and support' },
  };
  const make = q => ({ q, order: shuffle(q.c.map((_, i) => i)), pick: new Set(), done: false, flag: false });
  const right = s => s.pick.size === s.q.a.length && s.q.a.every(i => s.pick.has(i));
  // onPick() is called after every change; the list is repainted from the state
  function choices(s, onPick) {
    const list = h('div', { class: 'q-choices' }), multi = s.q.a.length > 1;
    const paint = () => [...list.children].forEach((b, k) => {
      const i = s.order[k], p = s.pick.has(i);
      b.classList.toggle('picked', p && !s.done); b.classList.toggle('correct', s.done && s.q.a.includes(i)); b.classList.toggle('wrong', s.done && p && !s.q.a.includes(i));
      b.setAttribute('aria-pressed', p); b.disabled = s.done;
    });
    s.order.forEach((i, k) => list.append(h('button', { class: 'q-choice', onclick: () => {
      if (s.done) return;
      if (!multi) { s.pick.clear(); s.pick.add(i); } else if (s.pick.has(i)) s.pick.delete(i); else { if (s.pick.size >= s.q.a.length) s.pick.delete([...s.pick][0]); s.pick.add(i); }
      onPick(); paint();
    } }, h('span', { class: 'key' }, 'ABCDE'[k]), h('span', { html: s.q.c[i] }))));
    paint(); list.paint = paint; return list;
  }
  const letters = s => s.order.map((i, k) => s.q.a.includes(i) ? 'ABCDE'[k] : '').join('').split('').join(' and ');
  const explain = s => h('div', { class: 'solution', html: `<span class="label">Why</span>${s.q.e} <a href="${file(s.q.t)}">Read: ${title(s.q.t)}</a>` });
  window.NCQ = { make, right, choices, explain, letters, title, DOM, ALL: window.NC_QUESTIONS };
})();
