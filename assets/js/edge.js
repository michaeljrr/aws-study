/* Filter for the edge-case tables */
(function () {
  const { $, $$, h } = NC, secs = $$('.ec'), inp = $('#ec-in'), sel = $('#ec-t');
  secs.forEach(s => sel.append(h('option', { value: s.dataset.t }, $('h2', s).textContent)));
  function run() {
    const w = inp.value.toLowerCase().split(/\s+/).filter(Boolean); let n = 0;
    secs.forEach(s => { let k = 0; $$('tbody tr', s).forEach(r => { const t = r.textContent.toLowerCase(), ok = (!sel.value || sel.value === s.dataset.t) && w.every(x => t.includes(x)); r.hidden = !ok; if (ok) k++; }); s.hidden = !k; n += k; });
    $('#ec-n').textContent = `${n} situations`;
  }
  inp.oninput = sel.onchange = run; run();
})();
