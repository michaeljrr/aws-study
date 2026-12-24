/* Small calculators on the topic pages: CIDR, DynamoDB capacity, availability, Lambda concurrency. */
(function () {
  const { $, fmt } = NC;
  const wire = (box, ids, fn) => { if (!$(box)) return; const run = () => { try { $(box + '-out').innerHTML = fn(...ids.map(i => { const e = $('#' + i); return e.type === 'checkbox' ? e.checked : e.value; })); } catch (e) { $(box + '-out').innerHTML = `<span class="muted">${NC.esc(e.message)}</span>`; } }; ids.forEach(i => $('#' + i).addEventListener('input', run)); run(); };
  const num = (v, n) => { const x = Number(v); if (v === '' || !Number.isFinite(x) || x < 0) throw Error(`Enter a positive number for ${n}.`); return x; };
  const row = a => '<div class="table-wrap"><table><tbody>' + a.map(([k, v]) => `<tr><td>${k}</td><td><b>${v}</b></td></tr>`).join('') + '</tbody></table></div>';

  wire('#cidr', ['cidr-in'], s => {
    const m = s.trim().match(/^(\d+)\.(\d+)\.(\d+)\.(\d+)\/(\d+)$/); if (!m || m.slice(1, 5).some(x => +x > 255) || +m[5] > 32) throw Error('Write it like 10.0.0.0/24.');
    const p = +m[5], size = 2 ** (32 - p), ip = m.slice(1, 5).reduce((a, x) => a * 256 + +x, 0), net = Math.floor(ip / size) * size;
    const d = n => [24, 16, 8, 0].map(k => Math.floor(n / 2 ** k) % 256).join('.'), r = [['Addresses', fmt(size)]];
    if (p >= 16 && p <= 28) r.push(['You can use in an AWS subnet', `${fmt(size)} − 5 = ${fmt(size - 5)}`], ['Kept by AWS', `${d(net)} (network), ${d(net + 1)} (router), ${d(net + 2)} (DNS), ${d(net + 3)} (future), ${d(net + size - 1)} (last)`]);
    else r.push(['AWS subnet', 'Not allowed: a VPC or subnet must be between /16 and /28']);
    r.push(['Range', `${d(net)} – ${d(net + size - 1)}`]); if (net !== ip) r.push(['Note', `${d(ip)} is inside this block; the block itself starts at ${d(net)}`]); return row(r);
  });
  wire('#ddb', ['ddb-size', 'ddb-r', 'ddb-w', 'ddb-t'], (size, r, w, t) => {
    size = num(size, 'the item size'); r = num(r, 'reads'); w = num(w, 'writes'); if (size > 400) throw Error('An item can be at most 400 KB.');
    const ru = Math.max(1, Math.ceil(size / 4)), wu = Math.max(1, Math.ceil(size)), k = { e: .5, s: 1, t: 2 }[t];
    return row([['One read', `⌈${size} / 4⌉ = ${ru} unit${ru > 1 ? 's' : ''} × ${k}`], ['Read capacity', `${fmt(r)} × ${ru} × ${k} = ${fmt(Math.ceil(r * ru * k))} RCU`], ['One write', `⌈${size} / 1⌉ = ${wu} unit${wu > 1 ? 's' : ''}${t === 't' ? ' × 2' : ''}`], ['Write capacity', `${fmt(w * wu * (t === 't' ? 2 : 1))} WCU`]]);
  });
  wire('#avail', ['av-a', 'av-n', 'av-s'], (a, n, s) => {
    a = num(a, 'availability') / 100; n = num(n, 'copies'); s = num(s, 'services'); if (a > 1) throw Error('Availability is at most 100%.');
    const down = x => { const m = (1 - x) * 525600; return m >= 1440 ? fmt(m / 1440, 1) + ' days a year' : m >= 60 ? fmt(m / 60, 1) + ' hours a year' : m >= 1 ? fmt(m, 1) + ' minutes a year' : fmt(m * 60, 1) + ' seconds a year'; }, pc = x => Number((x * 100).toFixed(7)) + '%';
    const par = 1 - (1 - a) ** n, ser = par ** s;
    return row([['One copy', `${pc(a)} → down ${down(a)}`], [`${n} copies, one is enough`, `1 − (1 − ${a})^${n} = ${pc(par)} → ${down(par)}`], [`${s} such services in a row, all needed`, `${pc(par)}^${s} = ${pc(ser)} → ${down(ser)}`]]);
  });
  wire('#conc', ['co-r', 'co-d'], (r, d) => { r = num(r, 'requests'); d = num(d, 'duration'); const c = Math.ceil(r * d / 1000); return row([['Concurrency', `${fmt(r)}/s × ${fmt(d / 1000, 3)} s = ${fmt(c)}`], ['Default limit of 1,000', c > 1000 ? 'Too low: ask for more, make the function faster, or put a queue in front' : `Enough (${fmt(c / 10, 1)}% used)`]]); });
})();
