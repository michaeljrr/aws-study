/* Encryption, deployment, recovery, retries, migration and pricing animations. */
(function () {
const { def, V: { A, B, L, M, X, N, H, G, I, net } } = NCA;

def('kms-envelope', { title: 'Envelope encryption: a key for the key', key: { a: 'active', g: 'encrypted (safe to store)', b: 'plaintext key (memory only)' }, want: 'hello',
  run(f) {
    const enc = (s, k) => [...s].map(c => String.fromCharCode(c.charCodeAt(0) ^ k)).join(''), v = net(450, 170, [['app', 65, 85, 'S3 / app'], ['kms', 225, 45, 'KMS key'], ['st', 385, 85, 'Storage']], [['app', 'kms'], ['kms', 'app', { curve: 26 }], ['app', 'st']]);
    const master = 9, data = 5; let msg = 'hello';
    f(0, 'You want to encrypt a 5 GB file. KMS can encrypt at most <b>4 KB</b> directly, and its key <b>never leaves</b> KMS. So use two keys.', v({ app: 'a' }));
    const wrapped = data ^ master; f(0, 'Call <code>GenerateDataKey</code>. KMS returns a new <b>data key</b> twice: once in plaintext and once <b>encrypted with the KMS key</b>.', v({ kms: 'a' }, { 'app>kms': 'a', 'kms>app': 'a' }), L('received', ['data key', 'encrypted data key'], { c: { 0: 'b', 1: 'g' } }));
    const c = enc(msg, data); f(0, 'Encrypt the file <b>locally</b> with the plaintext data key. This is fast, because the file is never sent to KMS.', v({ app: 'a' }), L('in memory', ['data key'], { c: { 0: 'b' } }));
    f(0, 'Throw the plaintext key away. Store the encrypted file <b>together with the encrypted data key</b>. A thief who steals the disk gets nothing useful.', v({ st: 'g' }, { 'app>st': 'g' }), L('stored', ['encrypted file', 'encrypted data key'], { c: () => 'g' }));
    const k = wrapped ^ master; f(0, 'To read it, send the small encrypted key to KMS <code>Decrypt</code>. KMS checks <b>your permission</b>, writes the use to <b>CloudTrail</b>, and returns the plaintext data key.', v({ kms: 'a' }, { 'app>kms': 'a', 'kms>app': 'a' }), L('in memory', ['data key'], { c: { 0: 'b' } }));
    msg = enc(c, k); f(0, `Decrypt the file locally: "<b>${msg}</b>". S3, EBS and RDS do all of this for you when you choose SSE-KMS. It also explains a classic error: a user with S3 access but <b>no <code>kms:Decrypt</code></b> gets Access Denied.`, v({ app: 'g' })); return msg;
  } });

def('ops-canary', { title: 'Canary release with automatic rollback', key: { a: 'old version', g: 'new version, healthy', b: 'new version, failing' }, want: 'rolled back at 10%',
  run(f) {
    const errs = p => p < 10 ? 0.1 : 4.2; let res = ''; const bar = (p, c) => I([{ s: 0, e: 100 - p, c: 'a', l: `v1 ${100 - p}%` }, ...(p ? [{ s: 100 - p, e: 100, c, l: '' }] : [])], { max: 100 });
    f(0, 'You release v2. Instead of switching everyone at once, send it a <b>small share</b> of traffic and watch a CloudWatch alarm: errors must stay under 1%.', bar(0));
    for (const p of [5, 10, 100]) { const e = errs(p), ok = e < 1; f(0, `Send <b>${p}%</b> to v2 and wait. Error rate: <b>${e}%</b>. ${ok ? 'Below 1%, so continue.' : 'Above 1%: the alarm fires.'}`, bar(p, ok ? 'g' : 'b'), X({ 'v2 traffic': p + '%', errors: e + '%' }, 'errors')); if (!ok) { res = `rolled back at ${p}%`; break; } }
    f(0, 'CodeDeploy <b>rolls back automatically</b>: all traffic returns to v1. Only about 1 user in 10 was affected, and only for a few minutes.', bar(0), X({ 'v2 traffic': '0%' }));
    f(0, 'The same idea works in many places: Lambda <b>aliases</b>, API Gateway <b>stages</b>, ALB <b>weighted target groups</b>, ECS deployments, and Route 53 <b>weighted records</b> (slowest to undo, because of DNS caching).', bar(0)); return res;
  } });

def('dr-compare', { title: 'The Region fails at 12:00. What does each plan lose?', key: { b: 'data lost (RPO)', w: 'downtime (RTO)', g: 'back in service' }, want: 'backup > pilot > warm > active',
  run(f) {
    const S = [['backup', 'Backup &amp; restore', 8, 10, 'Only backups are copied to the other Region, here every 8 hours. You must create the servers and restore the data. Cheapest.'], ['pilot', 'Pilot light', 0.4, 4, 'The <b>database is live</b> and replicating in the other Region. The app servers are defined but <b>off</b>. Start them, then switch.'], ['warm', 'Warm standby', 0.4, 1.5, 'A <b>small but complete</b> copy is already running. Scale it up and switch traffic.'], ['active', 'Active/active', 0.2, 0.3, 'Both Regions serve users all the time. Traffic just stops going to the broken one. Fastest, most expensive, and data conflicts are your problem.']];
    f(0, '<b>RPO</b> = how much data you may lose, looking <b>back</b> from the failure. <b>RTO</b> = how long you may be down, looking <b>forward</b>. The failure is at hour 12.', I([{ s: 4, e: 12, c: 'b', l: 'RPO ←' }, { s: 12, e: 20, c: 'w', l: '→ RTO' }], { max: 24, mark: 12 }));
    for (const [, n, rpo, rto, t] of S) f(0, `<b>${n}.</b> ${t}`, I([{ s: 12 - rpo, e: 12, c: 'b', l: rpo > 2 ? 'lost' : ' ' }, { s: 12, e: 12 + rto, c: 'w', l: rto > 2 ? 'down' : ' ' }, { s: 12 + rto, e: 24, c: 'g', l: 'running' }], { max: 24, mark: 12 }));
    const order = [...S].sort((a, b) => b[2] + b[3] - a[2] - a[3]).map(x => x[0]).join(' > ');
    f(0, 'Choose the <b>cheapest plan that meets both numbers</b>. "RTO of hours, keep cost low": backup or pilot light. "Minutes": warm standby. "Near zero": active/active. (Bar lengths are examples, not guarantees.)', L('cost: low → high', S.map(x => x[1].replace('&amp;', '&')))); return order;
  } });

def('retry-jitter', { title: 'Retries: exponential backoff and jitter', key: { b: 'rejected', g: 'served', a: 'waiting' }, want: 'plain 7 rounds, jitter 5 rounds',
  run(f) {
    const CAP = 4; let seed = 11; const rnd = n => { seed = (seed * 48271) % 2147483647; return seed % n; };
    const sim = j => { let c = Array(12).fill(0).map(() => ({ t: 0, n: 0, ok: 0 })), h = []; for (let t = 0; t < 200 && c.some(x => !x.ok); t++) { const now = c.filter(x => !x.ok && x.t === t); if (!now.length) { h.push(0); continue; } h.push(now.length); now.forEach((x, i) => { if (i < CAP) x.ok = 1; else { x.n++; const w = 2 ** x.n; x.t = t + (j ? 1 + rnd(w + 2) : w); } }); } return h; };
    const a = sim(false), b = sim(true), pad = x => { const m = Math.max(a.length, b.length); return [...x, ...Array(m - x.length).fill(0)]; };
    f(0, 'A server can handle <b>4 requests per second</b>. After a short outage, 12 clients all send a request in the same second.', B([12], { l: 'requests in each second', max: 12, c: { 0: 'b' } }));
    f(0, 'If they all retry immediately, the server never recovers. This is a <b>retry storm</b>. So wait longer each time: 1 s, 2 s, 4 s, 8 s. That is <b>exponential backoff</b>.', B([12, 8, 8, 8], { l: 'immediate retries', max: 12, c: () => 'b' }));
    f(0, `Backoff alone: the clients all wait the <b>same</b> time, so they come back together in waves. It takes ${a.length} seconds.`, B(pad(a), { l: 'backoff only', max: 12, c: Object.fromEntries(pad(a).map((x, i) => [i, x > CAP ? 'b' : x ? 'g' : 0])) }));
    f(0, `Add <b>jitter</b> (a random amount) to each wait. The clients spread out, and everyone is served after ${b.length} seconds.`, B(pad(b), { l: 'backoff + jitter', max: 12, c: Object.fromEntries(pad(b).map((x, i) => [i, x > CAP ? 'b' : x ? 'g' : 0])) }));
    f(0, 'The AWS SDKs already do this. In an interview, say all three words: <b>timeouts, retries with backoff and jitter, and idempotency</b>. Also limit the number of retries.', B(pad(b), { l: 'backoff + jitter', max: 12, c: Object.fromEntries(pad(b).map((x, i) => [i, x > CAP ? 'b' : x ? 'g' : 0])) })); return `plain ${a.length} rounds, jitter ${b.length} rounds`;
  } });

def('dms-cdc', { title: 'Moving a live database with almost no downtime', key: { a: 'copying', g: 'in sync', w: 'new change' }, want: 'in sync, 2 min pause',
  run(f) {
    const src = ['r1', 'r2', 'r3', 'r4'], dst = [], log = []; const s = (l1 = {}, l2 = {}) => [L('old database', src, { c: l1 }), L('AWS database', dst, { c: l2 })];
    f(0, 'A shop\'s database must move to AWS. It cannot be offline for the 10 hours that a full copy takes.', ...s());
    f(0, 'If the engines differ (Oracle → Aurora PostgreSQL), convert the <b>schema</b> first with <b>DMS Schema Conversion</b> (or the older SCT tool). For the same engine, skip this step.', ...s(), X({ schema: 'converted' }));
    dst.push('r1', 'r2'); f(0, '<b>Full load</b>: AWS DMS copies the existing rows while the shop stays open.', ...s({ 0: 'a', 1: 'a' }, { 0: 'a', 1: 'a' }));
    src.push('r5'); log.push('r5'); f(0, 'A customer orders during the copy. DMS writes the change down by reading the database\'s <b>transaction log</b>: change data capture (<b>CDC</b>).', ...s({ 4: 'w' }), L('changes waiting', log, { c: { 0: 'w' } }));
    dst.push('r3', 'r4'); f(0, 'The full load finishes.', ...s({}, { 2: 'a', 3: 'a' }), L('changes waiting', log, { c: { 0: 'w' } }));
    while (log.length) dst.push(log.shift()); f(0, 'DMS applies the waiting changes and then <b>keeps following</b> the old database. Both are now in sync, and stay that way for as long as you like while you test.', ...s({}, () => 'g'), L('changes waiting', log));
    const same = src.join() === dst.join(); f(0, '<b>Cutover</b>: stop writes for about 2 minutes, wait until the lag is zero, point the app at the new database, start again. Keep the old one for a while in case you need to go back.', ...s({}, () => 'g'), X({ 'in sync': same ? 'yes' : 'no', downtime: '~2 min' })); return (same ? 'in sync' : 'different') + ', 2 min pause';
  } });

def('cost-sp', { title: 'How a Savings Plan is applied, hour by hour', key: { g: 'covered by the plan', b: 'paid, but unused', w: 'On-Demand' }, want: 'plan 40.00, on-demand 46.00',
  run(f) {
    const use = [6, 6, 14, 10, 8, 2], C = 10, disc = 0.6; let plan = 0, od = 0; const rows = [];
    f(0, 'You commit to spend <b>$6 an hour</b> for a year. In return your usage gets 40% off. So $6 covers usage that would cost <b>$10</b> On-Demand.', B(use, { l: 'On-Demand value of your usage, $ per hour', max: 14 }), X({ commitment: '$6/h', covers: '$10/h of usage' }));
    use.forEach((u, h) => { const over = Math.max(0, u - C); plan += C * disc + over; od += u; rows.push(u > C ? 'w' : u < C ? 'b' : 'g');
      f(0, u > C ? `Hour ${h + 1}: usage is worth $${u}. The plan covers $10 of it; the other <b>$${over}</b> is billed at the On-Demand price.` : u === C ? `Hour ${h + 1}: usage is worth exactly $10. Perfect: fully covered and nothing wasted.` : `Hour ${h + 1}: usage is worth only $${u}, but you <b>still pay the full $6</b>. Unused commitment does not carry over to the next hour.`, B(use, { l: 'On-Demand value of your usage, $ per hour', max: 14, c: Object.fromEntries(rows.map((c, i) => [i, c])) }), X({ 'with plan': '$' + plan.toFixed(2), 'On-Demand only': '$' + od.toFixed(2) })); });
    f(0, `${plan > od ? 'Here the plan was <b>too big</b>' : 'Here the plan saved money'}: $${plan.toFixed(2)} against $${od.toFixed(2)}. Commit to your <b>lowest steady level</b>, not to the average or the peak, and leave the rest to On-Demand and Spot.`, B(use, { l: 'On-Demand value of your usage, $ per hour', max: 14, c: Object.fromEntries(rows.map((c, i) => [i, c])) })); return `plan ${plan.toFixed(2)}, on-demand ${od.toFixed(2)}`;
  } });

def('az-outage', { title: 'One zone fails: why you need spare capacity', key: { a: 'normal', b: 'overloaded or lost', g: 'fine' }, want: '150%,100%',
  run(f) {
    const NEED = 6, out = [], cell = (n, dead) => G([['AZ-a', 'AZ-b', 'AZ-c'].map((_, i) => i === dead ? 'down' : n + ' servers')], { cl: ['AZ-a', 'AZ-b', 'AZ-c'], cw: 100, c: (r, c) => c === dead ? 'b' : 'a' });
    f(0, 'Your app needs <b>6 servers</b> at peak. How many should run, over 3 zones?', cell(2, -1), X({ needed: NEED, running: 6 }));
    for (const n of [2, 3]) { f(0, n === 2 ? 'Plan 1: exactly 6, with 2 in each zone. Cheapest.' : 'Plan 2: 9 servers, 3 in each zone.', cell(n, -1), X({ needed: NEED, running: n * 3 })); const left = n * 2, load = Math.round(NEED / left * 100); out.push(load + '%');
      f(0, `Zone A fails. ${left} servers are left to do the work of 6: <b>${load}% load</b>. ${load > 100 ? 'They overload and fail too. Auto Scaling needs minutes to help, and everyone else in the Region is launching servers at the same moment.' : 'The app keeps working without launching anything. This is called <b>static stability</b>.'}`, cell(n, 0), X({ needed: NEED, running: left, load: load + '%' }, 'load')); }
    f(0, 'With 2 zones you would need 6 in <b>each</b> (12 in total) for the same safety. Three zones need only 9. This is a common exam question: "must always have 6 running, even if a zone fails, at the lowest cost".', X({ '2 zones': '12 servers', '3 zones': '9 servers' }, '3 zones')); return out.join();
  } });
})();
