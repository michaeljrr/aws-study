/* AWS study site: shared runtime (nav, theme, search, TOC, page progress, code highlighting).
   Same engine and layout as the cloud-iot / network-sec revision sites; localStorage prefix "aws.". */
(function () {
  'use strict';

  const PAGES = [
    { id: 'home', file: 'index.html', title: 'Home', short: 'Home' },
    { id: 'videos', file: 'videos.html', title: '3D videos', short: 'Videos' },
    { id: 'method', file: 'method.html', title: 'How to answer AWS questions', short: 'Method', group: 'start' },
    { id: 'chooser', file: 'chooser.html', title: 'Which service, when?', short: 'Chooser', group: 'start' },
    { id: 'changes', file: 'changes.html', title: 'What changed (2025–2026)', short: 'Changes', group: 'start' },
    { id: 'cloud', file: 'cloud.html', title: 'Cloud basics & global infrastructure', short: 'Cloud basics', topic: 1 },
    { id: 'iam', file: 'iam.html', title: 'IAM, accounts & organisations', short: 'IAM', topic: 1 },
    { id: 'vpc', file: 'vpc.html', title: 'VPC networking', short: 'VPC', topic: 1 },
    { id: 'hybrid', file: 'hybrid.html', title: 'Connecting networks (hybrid)', short: 'Hybrid', topic: 1 },
    { id: 'edge', file: 'edge.html', title: 'DNS, CDN & edge', short: 'Edge', topic: 1 },
    { id: 'ec2', file: 'ec2.html', title: 'EC2', short: 'EC2', topic: 1 },
    { id: 'scaling', file: 'scaling.html', title: 'Load balancing & auto scaling', short: 'Scaling', topic: 1 },
    { id: 's3', file: 's3.html', title: 'S3 object storage', short: 'S3', topic: 1 },
    { id: 'disks', file: 'disks.html', title: 'EBS, EFS, FSx & hybrid storage', short: 'Disks & files', topic: 1 },
    { id: 'rds', file: 'rds.html', title: 'RDS & Aurora', short: 'RDS', topic: 1 },
    { id: 'nosql', file: 'nosql.html', title: 'DynamoDB, caches & other databases', short: 'NoSQL', topic: 1 },
    { id: 'serverless', file: 'serverless.html', title: 'Lambda, API Gateway & Step Functions', short: 'Serverless', topic: 1 },
    { id: 'containers', file: 'containers.html', title: 'Containers: ECS, EKS & Fargate', short: 'Containers', topic: 1 },
    { id: 'messaging', file: 'messaging.html', title: 'Queues, events & streams', short: 'Messaging', topic: 1 },
    { id: 'data', file: 'data.html', title: 'Analytics & data lakes', short: 'Analytics', topic: 1 },
    { id: 'ai', file: 'ai.html', title: 'AI & machine learning', short: 'AI / ML', topic: 1 },
    { id: 'security', file: 'security.html', title: 'Encryption & security services', short: 'Security', topic: 1 },
    { id: 'ops', file: 'ops.html', title: 'Monitoring, IaC & operations', short: 'Operations', topic: 1 },
    { id: 'resilience', file: 'resilience.html', title: 'Resilience & disaster recovery', short: 'Resilience', topic: 1 },
    { id: 'migration', file: 'migration.html', title: 'Migration & data transfer', short: 'Migration', topic: 1 },
    { id: 'cost', file: 'cost.html', title: 'Pricing, billing & support', short: 'Cost', topic: 1 },
    { id: 'designs', file: 'designs.html', title: 'Architecture walkthroughs', short: 'Designs', group: 'interview' },
    { id: 'interview', file: 'interview.html', title: 'Interview questions & answers', short: 'Interview Q&A', group: 'interview' },
    { id: 'edgecases', file: 'edgecases.html', title: 'Edge cases & traps', short: 'Edge cases', group: 'interview' },
    { id: 'exams', file: 'exams.html', title: 'Exam guides: CLF-C02 & SAA-C03', short: 'Exam guides', group: 'practice' },
    { id: 'quiz', file: 'quiz.html', title: 'Question bank', short: 'Questions', group: 'practice' },
    { id: 'mock', file: 'mock.html', title: 'Mock exam', short: 'Mock exam', group: 'practice' },
    { id: 'flashcards', file: 'flashcards.html', title: 'Flashcards', short: 'Flashcards', group: 'practice' },
    { id: 'cheatsheet', file: 'cheatsheet.html', title: 'Numbers & cheat sheet', short: 'Cheat sheet', group: 'practice' },
  ];
  const GROUPS = [
    { name: null, ids: ['home', 'videos'] },
    { name: 'Start here', ids: PAGES.filter(p => p.group === 'start').map(p => p.id) },
    { name: 'Topics (in learning order)', ids: PAGES.filter(p => p.topic).map(p => p.id) },
    { name: 'Interview', ids: PAGES.filter(p => p.group === 'interview').map(p => p.id) },
    { name: 'Practice', ids: PAGES.filter(p => p.group === 'practice').map(p => p.id) },
  ];
  const groupOf = id => { const g = GROUPS.find(g => g.ids.includes(id)); return g && g.name ? g.name.replace(/ \(.*/, '') : null; };

  // ---------- storage ----------
  const store = {
    get(key, fallback) {
      try { const v = localStorage.getItem('aws.' + key); return v === null ? fallback : JSON.parse(v); }
      catch (e) { return fallback; }
    },
    set(key, value) { try { localStorage.setItem('aws.' + key, JSON.stringify(value)); } catch (e) { /* ignore */ } },
  };
  // pages marked as done: { pageId: timestamp }
  const isDone = id => !!store.get('done', {})[id];
  function setDone(id, on) { const d = store.get('done', {}); if (on) d[id] = Date.now(); else delete d[id]; store.set('done', d); document.dispatchEvent(new CustomEvent('donechange')); }
  const TOPICS = PAGES.filter(p => p.topic);
  const doneCount = () => TOPICS.filter(p => isDone(p.id)).length;

  // ---------- theme ----------
  function applyTheme(t) {
    if (t === 'light' || t === 'dark') document.documentElement.setAttribute('data-theme', t);
    else document.documentElement.removeAttribute('data-theme');
  }
  applyTheme(store.get('theme', 'auto'));

  // ---------- DOM helpers ----------
  const $ = (sel, root) => (root || document).querySelector(sel);
  const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  function h(tag, attrs, ...children) {
    const el = document.createElement(tag);
    if (attrs) for (const [k, v] of Object.entries(attrs)) {
      if (v === null || v === undefined || v === false) continue;
      if (k === 'class') el.className = v;
      else if (k === 'html') el.innerHTML = v;
      else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v === true ? '' : v);
    }
    for (const c of children.flat()) if (c !== null && c !== undefined && c !== false) el.append(c.nodeType ? c : document.createTextNode(String(c)));
    return el;
  }
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const slugify = (t, i) => (t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'section') + (document.getElementById(t) ? '-' + i : '');
  const shuffle = arr => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  const ICON = {
    chev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.6" y2="16.6"/></svg>',
    sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
    auto: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor"/></svg>',
    up: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"/></svg>',
    ext: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>',
  };
  function themeLabel(t) { return t === 'dark' ? 'Dark' : t === 'light' ? 'Light' : 'Auto'; }
  function themeIcon(t) { return t === 'dark' ? ICON.moon : t === 'light' ? ICON.sun : ICON.auto; }

  // ---------- code highlighting (JSON, YAML, CLI): comments, strings, numbers ----------
  function highlight(code) {
    const re = /((?:^|\s)#[^\n]*)|("(?:\\.|[^"\\\n])*"|'[^'\n]*')|(\b\d+(?:\.\d+)?\b)/g, src = code.textContent;
    let out = '', last = 0, m;
    while ((m = re.exec(src))) { out += esc(src.slice(last, m.index)) + `<span class="tk-${m[1] ? 'c' : m[2] ? 's' : 'n'}">${esc(m[0])}</span>`; last = re.lastIndex; }
    code.innerHTML = out + esc(src.slice(last));
  }
  function decorateCode() {
    $$('pre > code').forEach(code => {
      const pre = code.parentElement;
      // strip one leading newline and the common indentation so code can be indented in the HTML source
      let txt = code.textContent.replace(/^\n/, '').replace(/\s+$/, '');
      const ind = Math.min(...txt.split('\n').filter(l => l.trim()).map(l => l.match(/^ */)[0].length));
      if (ind > 0 && Number.isFinite(ind)) txt = txt.split('\n').map(l => l.slice(ind)).join('\n');
      code.textContent = txt;
      highlight(code);
      if (!pre.querySelector('.copy-btn')) {
        const btn = h('button', { class: 'copy-btn', title: 'Copy code' }, 'Copy');
        btn.onclick = () => {
          const done = () => { btn.textContent = 'Copied'; setTimeout(() => (btn.textContent = 'Copy'), 1200); };
          if (navigator.clipboard) navigator.clipboard.writeText(code.textContent).then(done, () => {}); else done();
        };
        pre.classList.add('has-copy');
        pre.append(btn);
      }
    });
  }

  // ---------- page chrome ----------
  function buildChrome() {
    const pageId = document.body.dataset.page || 'home';
    const page = PAGES.find(p => p.id === pageId) || PAGES[0];
    const content = $('.content');
    decorateCode();

    const heads = content ? $$('h2, h3.toc-item', content) : [];
    heads.forEach((hd, i) => { if (!hd.id) hd.id = slugify(hd.textContent, i); });
    const headText = hd => hd.textContent.trim();

    // ----- sidebar -----
    const side = h('aside', { class: 'side-bar' });
    const menu = h('button', { class: 'menu-btn', 'aria-label': 'Menu', onclick: () => side.classList.toggle('open') }, '☰');
    side.append(h('div', { style: 'display:flex;align-items:center' },
      h('a', { class: 'site-title', href: 'index.html' }, h('span', { class: 'site-logo' }, 'AWS'), h('span', null, 'AWS Guide', h('small', null, 'Interviews · CLF · SAA'))), menu));
    const scroll = h('nav', { class: 'nav-scroll', 'aria-label': 'Site' });
    for (const g of GROUPS) {
      const grp = h('div', { class: 'nav-group' });
      if (g.name) grp.append(h('div', { class: 'nav-group-title' }, g.name));
      const ul = h('ul', { class: 'nav-list' });
      for (const id of g.ids) {
        const p = PAGES.find(x => x.id === id); if (!p) continue;
        const isCur = id === pageId;
        const li = h('li', { class: isCur ? 'open' : null });
        let count = null;
        if (p.topic) { count = h('span', { class: 'lec', 'data-done': id }); }
        li.append(h('a', { class: 'nav-link' + (isCur ? ' active' : ''), href: p.file, title: p.title }, h('span', null, p.title), count));
        const subs = isCur ? heads.filter(x => x.tagName === 'H2') : [];
        if (subs.length) {
          const exp = h('button', { class: 'nav-expander', 'aria-label': 'Toggle sections', html: ICON.chev });
          exp.onclick = e => { e.preventDefault(); li.classList.toggle('open'); };
          const sub = h('ul', { class: 'nav-sub' });
          subs.forEach(hd => sub.append(h('li', null, h('a', { href: '#' + hd.id, 'data-target': hd.id, onclick: () => side.classList.remove('open') }, headText(hd)))));
          li.prepend(exp); li.append(sub);
        }
        ul.append(li);
      }
      grp.append(ul); scroll.append(grp);
    }
    scroll.prepend(h('a', { class: 'nav-link hub-link', href: 'https://michaeljrr.github.io/study/' }, h('span', null, '← All study sites')));
    side.append(scroll);
    const foot = h('div', { class: 'side-foot' });
    side.append(foot);
    const paintDone = () => {
      foot.innerHTML = `Topics done <b>${doneCount()}</b> / ${TOPICS.length}`;
      $$('[data-done]', side).forEach(s => { const d = isDone(s.dataset.done); s.textContent = d ? '✓' : ''; s.classList.toggle('full', d); s.hidden = !d; });
    };
    paintDone(); document.addEventListener('donechange', paintDone);

    // ----- header -----
    const wrap = h('div', { class: 'main' });
    const header = h('header', { class: 'main-header' });
    const search = h('div', { class: 'search' });
    const input = h('input', { class: 'search-input', type: 'search', placeholder: 'Search services, limits, concepts', 'aria-label': 'Search the site', autocomplete: 'off' });
    const results = h('div', { class: 'search-results', role: 'listbox' });
    search.append(h('span', { class: 'search-icon', html: ICON.search }), input, h('span', { class: 'search-kbd' }, h('kbd', null, '/')), results);
    const cur = store.get('theme', 'auto');
    const theme = h('button', { class: 'icon-btn', title: 'Theme: auto → dark → light', html: `${themeIcon(cur)}<span>${themeLabel(cur)}</span>` });
    theme.onclick = () => {
      const c = store.get('theme', 'auto'), next = c === 'auto' ? 'dark' : c === 'dark' ? 'light' : 'auto';
      store.set('theme', next); applyTheme(next); theme.innerHTML = `${themeIcon(next)}<span>${themeLabel(next)}</span>`;
    };
    header.append(search, h('div', { class: 'header-right' },
      h('a', { class: 'header-link', href: 'chooser.html' }, 'Which service?'),
      h('a', { class: 'header-link', href: 'interview.html' }, 'Interview'),
      h('a', { class: 'header-link', href: 'quiz.html' }, 'Questions'), theme));
    const main = $('main');
    document.body.prepend(side, wrap);
    wrap.append(header);
    if (main) wrap.append(main);
    document.body.append(h('footer', { class: 'site-footer' },
      'Independent study notes, not affiliated with Amazon Web Services. Facts checked against AWS documentation on 24 December 2026; AWS changes often, so confirm limits and prices before relying on them. Progress is saved in this browser only.'));
    const top = h('button', { class: 'back-top', 'aria-label': 'Back to top', html: ICON.up, onclick: () => window.scrollTo({ top: 0 }) });
    document.body.append(top);

    // ----- breadcrumb -----
    const grpName = groupOf(pageId);
    if (content && grpName) {
      content.prepend(h('nav', { class: 'breadcrumb', 'aria-label': 'Breadcrumb' }, h('a', { href: 'index.html' }, 'Home'), h('span', null, '/'), grpName, h('span', null, '/'), page.title));
    }

    // ----- "mark as done" + practice links -----
    const slot = $('[data-progress]');
    if (slot && page.topic) {
      const b = h('button', { class: 'btn secondary done-btn' });
      const paint = () => { const d = isDone(pageId); b.textContent = d ? '✓ Done (click to undo)' : 'Mark topic as done'; b.classList.toggle('on', d); };
      b.onclick = () => { setDone(pageId, !isDone(pageId)); paint(); }; paint();
      slot.append(b, h('a', { class: 'pill link', href: 'quiz.html?topic=' + pageId }, 'Practice questions'), h('a', { class: 'pill link', href: 'flashcards.html?deck=' + pageId }, 'Flashcards'));
    }
    // ----- 3D video card (list of videos: assets/video/catalog.js) -----
    const VIDS = { designs: [['designs-web', 'web app, short links, images, flash sale'], ['designs-live', 'chat, live events, video, SaaS']], interview: [['method', 'how to answer AWS questions']] };
    if (content && (page.topic || page.group === 'start' || ['designs', 'interview', 'edgecases', 'exams'].includes(pageId))) {
      let after = slot || $('.lead', content);
      for (const [id, title] of VIDS[pageId] || [[pageId, page.title]]) {
        const a = h('a', { class: 'vp-teaser', href: 'watch.html?v=' + id }, h('img', { src: `assets/video/thumbs/${id}.jpg`, alt: '', width: 480, height: 270 }), h('span', null, h('b', null, '▶ Watch: ' + title), h('small', null, 'Animated 3D video with voice-over and subtitles')));
        if (after) after.after(a); after = a;
      }
    }
    if (content && (page.topic || page.group === 'start')) {
      const seq = PAGES.filter(p => p.topic || p.group === 'start');
      const i = seq.findIndex(p => p.id === pageId);
      const prev = seq[i - 1], next = seq[i + 1];
      content.append(h('nav', { class: 'pager' },
        prev ? h('a', { class: 'card', href: prev.file }, h('span', { class: 'sub' }, '← Previous'), h('b', null, prev.title)) : h('span'),
        next ? h('a', { class: 'card', href: next.file, style: 'text-align:right' }, h('span', { class: 'sub' }, 'Next →'), h('b', null, next.title)) : h('span')));
    }

    // ----- right-hand TOC with scroll-spy -----
    const toc = $('.toc');
    if (toc && heads.length) {
      toc.append(h('h4', null, 'On this page'));
      heads.forEach(hd => toc.append(h('a', { href: '#' + hd.id, 'data-target': hd.id, class: hd.tagName === 'H3' ? 'sub' : null }, headText(hd))));
    }
    const spyLinks = $$('[data-target]');
    let ticking = false;
    function spy() {
      ticking = false;
      top.classList.toggle('show', window.scrollY > 600);
      if (!heads.length) return;
      const y = window.scrollY + (parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 60) + 30;
      let curId = heads[0].id, curH2 = null;
      for (const hd of heads) { if (hd.getBoundingClientRect().top + window.scrollY <= y) { curId = hd.id; if (hd.tagName === 'H2') curH2 = hd.id; } else break; }
      spyLinks.forEach(a => { const t = a.dataset.target; a.classList.toggle('current', a.closest('.nav-sub') ? t === curH2 : t === curId); });
    }
    window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(spy); } }, { passive: true });
    spy();

    // ----- search: page titles, h2/h3 sections of every page, -----
    let index = null, sel = -1, shown = [];
    function textAfter(hd) {
      let t = '', n = hd.nextElementSibling;
      while (n && !/^H[123]$/.test(n.tagName) && t.length < 2500) { if (!n.matches('script, pre')) t += ' ' + n.textContent; n = n.nextElementSibling; }
      return t.replace(/\s+/g, ' ').trim();
    }
    async function buildIndex() {
      const items = PAGES.map(p => ({ page: p, title: p.title, href: p.file, text: p.short, isPage: true }));
      const add = (p, doc) => {
        $$('.content h2, .content h3.toc-item', doc).forEach((hd, i) => {
          const id = hd.id || slugify(hd.textContent, i);
          items.push({ page: p, title: hd.textContent.trim(), href: `${p.file}#${id}`, text: textAfter(hd) });
        });
      };
      if (/^https?:/.test(location.protocol)) {
        await Promise.all(PAGES.map(async p => {
          try {
            if (p.id === pageId) { add(p, document); return; }
            const html = await (await fetch(p.file)).text();
            const doc = new DOMParser().parseFromString(html, 'text/html');
            $$('.content h2, .content h3.toc-item', doc).forEach((hd, i) => { if (!hd.id) hd.id = (hd.textContent.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'section'); });
            add(p, doc);
          } catch (e) { /* offline: titles only */ }
        }));
      } else add(page, document);
      return items;
    }
    function hilite(s, words) {
      let out = esc(s);
      for (const w of words) if (w.length > 1) out = out.replace(new RegExp('(' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'ig'), '<mark>$1</mark>');
      return out;
    }
    function snippet(text, words) {
      const low = text.toLowerCase(); let at = -1;
      for (const w of words) { at = low.indexOf(w); if (at >= 0) break; }
      if (at < 0) return text.slice(0, 120);
      const st = Math.max(0, at - 40);
      return (st ? '…' : '') + text.slice(st, st + 140);
    }
    async function runSearch() {
      const q = input.value.trim().toLowerCase();
      if (!q) { search.classList.remove('active'); return; }
      if (!index) { results.innerHTML = '<div class="search-empty">Building index…</div>'; search.classList.add('active'); index = await buildIndex(); }
      const words = q.split(/\s+/).filter(Boolean);
      shown = index.map(it => {
        const t = it.title.toLowerCase(), b = (it.text || '').toLowerCase();
        if (!words.every(w => t.includes(w) || b.includes(w))) return null;
        const score = words.reduce((s, w) => s + (t.includes(w) ? 10 : 0) + (t.startsWith(w) ? 5 : 0) + (b.includes(w) ? 1 : 0), 0) + (it.isPage ? 3 : 0);
        return { it, score };
      }).filter(Boolean).sort((a, b) => b.score - a.score).slice(0, 14).map(x => x.it);
      sel = shown.length ? 0 : -1;
      results.innerHTML = shown.length ? shown.map((it, i) =>
        `<a class="search-result${i === sel ? ' sel' : ''}" href="${it.href}"><span class="sr-title">${hilite(it.title, words)}</span> <span class="sr-page">${it.isPage ? 'Page' : esc(it.page.title)}</span>${it.text && !it.isPage ? `<span class="sr-snip">${hilite(snippet(it.text, words), words)}</span>` : ''}</a>`).join('')
        : `<div class="search-empty">No results for “${esc(input.value.trim())}”.</div>`;
      search.classList.add('active');
    }
    input.addEventListener('input', runSearch);
    input.addEventListener('focus', () => { if (input.value.trim()) runSearch(); });
    input.addEventListener('keydown', e => {
      const links = $$('.search-result', results);
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault(); if (!links.length) return;
        sel = (sel + (e.key === 'ArrowDown' ? 1 : -1) + links.length) % links.length;
        links.forEach((l, i) => l.classList.toggle('sel', i === sel)); links[sel].scrollIntoView({ block: 'nearest' });
      } else if (e.key === 'Enter' && links[sel]) { e.preventDefault(); location.href = links[sel].getAttribute('href'); search.classList.remove('active'); input.blur(); }
      else if (e.key === 'Escape') { search.classList.remove('active'); input.blur(); }
    });
    results.addEventListener('click', () => { search.classList.remove('active'); input.blur(); side.classList.remove('open'); });
    document.addEventListener('click', e => { if (!search.contains(e.target)) search.classList.remove('active'); });
    document.addEventListener('keydown', e => {
      if (e.key === '/' && e.target && e.target.matches && !e.target.matches('input, textarea, select, [contenteditable]')) { e.preventDefault(); input.focus(); }
    });

    // jump to an anchor whose id was added by JS
    if (location.hash) { const t = document.getElementById(decodeURIComponent(location.hash.slice(1))); if (t) setTimeout(() => t.scrollIntoView(), 0); }
  }

  const fmt = (x, d = 2) => Number(Number(x).toFixed(d)).toLocaleString('en-US', { maximumFractionDigits: d });
  window.NC = { PAGES, TOPICS, store, isDone, doneCount, h, $, $$, esc, shuffle, fmt, highlightPy: highlight };
  buildChrome();
})();
