/* Load balancing, scaling, S3, EBS, RDS, DynamoDB and cache animations. */
(function () {
const { def, V: { A, B, L, M, X, N, H, G, I, net } } = NCA;
const range = n => [...Array(n).keys()];

def('asg-health', { title: 'A server dies: load balancer and Auto Scaling work together', key: { a: 'taking traffic', b: 'unhealthy', w: 'starting', d: 'removed' }, want: '3 healthy',
  run(f) {
    const v = net(440, 220, [['lb', 60, 110, 'ALB'], ['a', 270, 45, 'i-1'], ['b', 270, 110, 'i-2'], ['c', 270, 175, 'i-3'], ['d', 385, 110, 'i-4']], [['lb', 'a'], ['lb', 'b'], ['lb', 'c'], ['lb', 'd', { curve: 34 }]], [[215, 12, 215, 200, 'Auto Scaling group (desired 3)']]);
    const st = { a: 'ok', b: 'ok', c: 'ok', d: 'none' }, col = { ok: 'a', bad: 'b', gone: 'd', new: 'w', none: 'd' };
    const draw = () => v(Object.fromEntries(Object.entries(st).map(([k, s]) => [k, col[s]])), Object.fromEntries(Object.entries(st).filter(x => x[1] === 'ok').map(x => ['lb>' + x[0], 'a'])), {}, { d: st.d === 'none' ? '  ' : 'i-4' });
    const healthy = () => Object.values(st).filter(x => x === 'ok').length;
    f(0, 'Three servers in different Availability Zones. The load balancer checks <code>/health</code> on each one every few seconds.', draw());
    st.b = 'bad'; f(0, 'The app on i-2 hangs. The virtual machine is still running, so the basic <b>EC2 status check</b> passes, but <code>/health</code> stops answering.', draw(), X({ 'EC2 check': 'ok', 'ELB check': 'failed' }, 'ELB check'));
    f(0, `The load balancer stops sending traffic to i-2. Users notice little. But only <b>${healthy()}</b> servers are doing the work of 3.`, draw(), X({ desired: 3, healthy: healthy() }, 'healthy'));
    st.b = 'gone'; f(0, 'The Auto Scaling group uses <b>ELB health checks</b> (you must turn this on), so it sees the failure and terminates i-2.', draw());
    st.d = 'new'; f(0, 'It has 2 but wants 3, so it launches i-4 from the <b>launch template</b>, in the zone that has the fewest. The <b>health check grace period</b> stops it from being killed while it boots.', draw(), X({ desired: 3, healthy: healthy(), starting: 1 }));
    st.d = 'ok'; f(0, 'i-4 passes its health check and joins. Nobody was woken up. The key requirement is that servers are <b>stateless</b>: sessions live in ElastiCache or DynamoDB, not on the server.', draw(), X({ desired: 3, healthy: healthy() }, 'healthy')); return healthy() + ' healthy';
  } });

def('asg-target', { title: 'Target tracking: keep average CPU at 50%', key: { a: 'servers', w: 'too busy', g: 'on target' }, want: '2,4,8,8,3',
  run(f) {
    let n = 2; const out = [], T = 50, max = 10, min = 2;
    f(0, 'You set one number: <b>average CPU = 50%</b>. The group works out how many servers that needs. Minimum 2, maximum 10.', B([2], { l: 'servers', max, c: { 0: 'a' }, i: false }), X({ target: '50%', servers: 2 }));
    for (const [t, load] of [['09:00', 100], ['09:10', 200], ['09:20', 400], ['09:30', 380], ['10:30', 150]]) {
      const cpu = Math.min(100, load / n), want = Math.max(min, Math.min(max, Math.ceil(n * (load / n) / T))), up = want > n, prev = n; n = want; out.push(n);
      f(0, `${t}: total work = ${load}. With ${prev} servers that is <b>${Math.round(load / prev)}% each</b>. Needed: ⌈${prev} × ${Math.round(load / prev)} / 50⌉ = <b>${want}</b>. ${up ? `Add ${want - prev}.` : want < prev ? `Remove ${prev - want}, slowly, so a brief dip does not cause flapping.` : 'No change.'}`, B([...out], { l: 'servers over time', max, c: { [out.length - 1]: up ? 'w' : 'g' } }), X({ time: t, 'CPU before': Math.round(cpu) + '%', servers: n }, 'servers'));
    }
    f(0, 'New servers take a few minutes to start. For a peak you can see coming, add <b>scheduled</b> or <b>predictive</b> scaling so capacity is ready first. For workers on a queue, track <b>messages per instance</b>, not CPU.', B(out, { l: 'servers over time', max, c: () => 'a' })); return out.join();
  } });

def('ec2-spot', { title: 'Spot: a two-minute warning', key: { a: 'working', w: 'warned', b: 'taken back', g: 'done' }, want: 'all 6 done',
  run(f) {
    const jobs = range(6).map(i => ({ i: i + 1, s: 'todo' })), col = { todo: 0, run: 'a', back: 'w', done: 'g' }; const q = (l = 'jobs in the queue') => L(l, jobs.map(j => 'job ' + j.i), { c: Object.fromEntries(jobs.map((j, i) => [i, col[j.s]])) });
    f(0, 'Six video jobs, done by <b>Spot Instances</b>: spare EC2 capacity at up to 90% off. The catch is that AWS can take them back.', q());
    jobs[0].s = jobs[1].s = 'run'; f(0, 'Two Spot workers each take a job from an SQS queue.', q(), X({ 'spot-1': 'job 1', 'spot-2': 'job 2' }));
    jobs[0].s = 'done'; jobs[2].s = 'run'; f(0, 'Job 1 is finished, so spot-1 takes job 3.', q(), X({ 'spot-1': 'job 3', 'spot-2': 'job 2' }));
    f(0, 'EC2 needs the capacity back and sends a <b>two-minute interruption notice</b> to spot-2 (through instance metadata and EventBridge).', q(), X({ 'spot-1': 'job 3', 'spot-2': '2 min left' }, 'spot-2'));
    jobs[1].s = 'back'; f(0, 'spot-2 saves its progress to S3 and stops. Its message was never deleted, so job 2 <b>becomes visible in the queue again</b>.', q(), X({ 'spot-1': 'job 3', 'spot-2': 'gone' }, 'spot-2'));
    jobs.forEach(j => { if (j.s !== 'done') j.s = 'done'; }); const n = jobs.filter(j => j.s === 'done').length;
    f(0, `A replacement from another instance type or zone picks it up. All ${n} jobs finish at a fraction of the price. Ask for <b>many instance types across several zones</b> to be interrupted less often.`, q()); return `all ${n} done`;
  } });

def('s3-lifecycle', { title: 'A log file gets old and cheap', key: { a: 'current class', d: 'other classes', b: 'deleted' }, want: 'Standard,Standard-IA,Flexible Retrieval,Deep Archive,deleted',
  run(f) {
    const C = [['Standard', 0.023], ['Standard-IA', 0.0125], ['Flexible Retrieval', 0.0036], ['Deep Archive', 0.00099]], rule = d => d >= 2555 ? -1 : d >= 365 ? 3 : d >= 90 ? 2 : d >= 30 ? 1 : 0, out = [];
    const why = ['The file is new and people read it often.', 'After a month it is rarely read. IA costs about half as much to store, but you pay per GB to read it back, and for at least 30 days.', 'After 90 days it is only kept in case someone asks. Getting it back takes <b>minutes to hours</b>.', 'After a year it is only for the auditors. This is the cheapest class: about $1 per TB a month, <b>12 to 48 hours</b> to restore, 180-day minimum.'];
    f(0, 'One <b>lifecycle rule</b> on the bucket: move to Standard-IA at 30 days, Glacier Flexible Retrieval at 90, Deep Archive at 365, delete after 7 years.', L('classes', C.map(c => c[0])));
    for (const d of [0, 30, 90, 365, 2555]) { const k = rule(d); out.push(k < 0 ? 'deleted' : C[k][0]);
      f(0, `<b>Day ${d}.</b> ${k < 0 ? 'Seven years are over. The rule expires the object, and you stop paying.' : why[k]}`, L('classes', C.map(c => c[0]), { c: Object.fromEntries(C.map((_, i) => [i, k < 0 ? 'b' : i === k ? 'a' : 'd'])) }), X({ day: d, '1 TB a month': k < 0 ? '$0' : '$' + (C[k][1] * 1024).toFixed(2) })); }
    f(0, 'Since July 2026 you can move to the IA classes from <b>day 0</b>; the old "wait 30 days" rule is gone. If you cannot predict access, use <b>Intelligent-Tiering</b>, which moves objects for you with no retrieval fee.', L('classes', C.map(c => c[0]))); return out.join();
  } });

def('s3-version', { title: 'Versioning: a delete that is not a delete', key: { a: 'latest', g: 'recovered', b: 'delete marker', d: 'older version' }, want: 'v2',
  run(f) {
    const s = []; const cur = () => { const t = s[s.length - 1]; return t === undefined || t === 'marker' ? '404' : t; };
    const draw = (c = {}) => L('versions of report.pdf', s.map(x => x === 'marker' ? 'delete marker' : x), { c: Object.fromEntries(s.map((x, i) => [i, c[i] || (i < s.length - 1 ? 'd' : x === 'marker' ? 'b' : 'a')])) });
    s.push('v1'); f(0, 'Versioning is on. You upload <code>report.pdf</code>.', draw(), X({ GET: cur() }));
    s.push('v2'); f(0, 'You upload it again. Nothing is overwritten: v2 becomes the latest and v1 is kept. <b>You pay to store both.</b>', draw(), X({ GET: cur() }));
    s.push('marker'); f(0, 'Someone deletes the file. S3 only puts a <b>delete marker</b> on top. A normal GET now returns 404, as if it were gone.', draw(), X({ GET: cur() }, 'GET'));
    s.pop(); f(0, 'To undelete, <b>delete the marker</b>. v2 is the latest again. Nothing was lost.', draw({ 1: 'g' }), X({ GET: cur() }, 'GET'));
    f(0, 'Deleting <b>a specific version ID</b> is permanent. Protect against that with <b>MFA delete</b> or <b>Object Lock</b>, and add a lifecycle rule to expire old versions, or the bill keeps growing.', draw()); return cur();
  } });

def('ebs-snap', { title: 'Snapshots only store what changed', key: { a: 'changed block', g: 'stored in this snapshot', d: 'refers to an older one' }, want: '9 blocks stored, not 18',
  run(f) {
    let vol = ['A', 'B', 'C', 'D', 'E', 'F'], prev = null, stored = 0; const snaps = [];
    f(0, 'A volume with 6 blocks of data. We take a snapshot every night.', A(vol, { l: 'EBS volume' }));
    for (const ch of [{}, { 1: 'B2' }, { 1: 'B3', 4: 'E2' }]) {
      if (Object.keys(ch).length) { vol = vol.map((x, i) => ch[i] || x); f(0, `During the day ${Object.keys(ch).length} block${Object.keys(ch).length > 1 ? 's change' : ' changes'}.`, A(vol, { l: 'EBS volume', c: i => ch[i] ? 'a' : 0 })); }
      const d = vol.map((x, i) => !prev || prev[i] !== x); stored += d.filter(Boolean).length; prev = [...vol]; snaps.push(d.filter(Boolean).length);
      f(0, snaps.length === 1 ? 'The first snapshot copies <b>all</b> the data to S3 (in storage AWS manages; you will not see a bucket).' : `Snapshot ${snaps.length} stores only the changed blocks and points to older snapshots for the rest.`, A(vol, { l: 'snapshot ' + snaps.length, c: i => d[i] ? 'g' : 'd' }), X({ 'blocks stored so far': stored }));
    }
    f(0, `Three full copies would be 18 blocks; you pay for <b>${stored}</b>. You can delete any snapshot safely: AWS keeps the blocks that others still need. To move a volume to another zone or Region, snapshot it, copy it, and restore there.`, L('blocks in each snapshot', snaps)); return `${stored} blocks stored, not ${vol.length * 3}`;
  } });

def('rds-failover', { title: 'RDS Multi-AZ: the primary database fails', key: { a: 'primary', d: 'standby', b: 'failed', g: 'written' }, want: '0 lost',
  run(f) {
    const v = net(440, 190, [['app', 60, 95, 'App'], ['dns', 190, 95, 'mydb.rds…'], ['p', 355, 50, 'DB in AZ-a'], ['s', 355, 140, 'DB in AZ-b']], [['app', 'dns'], ['dns', 'p'], ['dns', 's'], ['p', 's']]); const P = [], S = []; let on = 'p'; const wr = x => { P.push(x); S.push(x); };
    f(0, 'Multi-AZ instance deployment: a primary in one zone and a <b>standby</b> in another. The app connects to one DNS name.', v({ p: 'a', s: 'd' }, { 'dns>p': 'a' }));
    wr('order 1'); f(0, 'The app writes order 1. The primary copies it to the standby <b>before</b> saying "done". That is <b>synchronous</b> replication.', v({ p: 'g', s: 'g' }, { 'dns>p': 'a', 'p>s': 'g' }), L('primary', P), L('standby', S));
    wr('order 2'); f(0, 'The same for order 2. The standby <b>cannot be used for reads</b> here. It only waits.', v({ p: 'g', s: 'd' }, { 'dns>p': 'a', 'p>s': 'g' }), L('primary', P), L('standby', S));
    f(0, 'Zone A loses power. RDS notices within seconds.', v({ p: 'b', s: 'd' }, { 'dns>p': 'b' }));
    on = 's'; f(0, 'RDS promotes the standby and changes the <b>DNS name</b> to point to it. This usually takes 60 to 120 seconds. The app must reconnect, so it needs <b>retries</b> and must not cache DNS forever.', v({ p: 'b', s: 'a' }, { 'dns>s': 'a' }));
    const lost = P.length - S.length; f(0, `Both orders are there: <b>${lost} lost</b>. Need a faster failover, or readable standbys? A <b>Multi-AZ DB cluster</b> has 2 readable standbys and usually fails over in under 35 seconds. Aurora is similar.`, v({ s: 'a', p: 'd' }, { 'dns>s': 'a' }), L('data', S)); return `${lost} lost`;
  } });

def('rds-lag', { title: 'Read replicas are a little behind', key: { a: 'latest', w: 'stale' }, want: 'stale,fresh',
  run(f) {
    let p = 100, r = 100; const out = [], v = net(420, 150, [['app', 55, 75, 'App'], ['p', 220, 40, 'Primary'], ['r', 220, 115, 'Replica'], ['rep', 365, 115, 'Reports']], [['app', 'p'], ['p', 'r'], ['app', 'r'], ['rep', 'r']]);
    f(0, 'Reports slow the database down, so you add a <b>read replica</b> and send reads there. Copying is <b>asynchronous</b>.', v({ p: 'a' }, { 'rep>r': 'a' }), X({ 'balance on primary': p, 'on replica': r }));
    p = 150; f(0, 'A customer deposits 50. The primary confirms at once; the replica gets it slightly later.', v({ p: 'a', r: 'w' }, { 'app>p': 'a' }), X({ 'balance on primary': p, 'on replica': r }, 'on replica'));
    out.push(r === p ? 'fresh' : 'stale'); f(0, 'The app immediately reads the balance <b>from the replica</b> and shows 100. The customer thinks the money is lost. This is <b>replication lag</b>.', v({ r: 'w' }, { 'app>r': 'w' }), X({ 'customer sees': r }, 'customer sees'));
    r = p; out.push(r === p ? 'fresh' : 'stale'); f(0, 'A moment later the replica has caught up. It was only ever behind, never wrong.', v({ p: 'a', r: 'a' }, { 'p>r': 'a' }), X({ 'balance on primary': p, 'on replica': r }));
    f(0, 'Rule: after a write, <b>read your own data from the primary</b>. Use replicas for reports, search and lists. Replicas are for <b>performance</b>; Multi-AZ is for <b>availability</b>.', v({ p: 'a', r: 'a' }, { 'app>p': 'a', 'rep>r': 'a' })); return out.join();
  } });

def('aurora-quorum', { title: 'Aurora storage: 6 copies, 4 to write, 3 to read', key: { g: 'copy available', b: 'copy lost' }, want: 'rw,rw,r,none',
  run(f) {
    const out = []; const g = lost => G([0, 1, 2].map(z => ['copy 1', 'copy 2'].map((x) => x)), { rl: ['AZ-a', 'AZ-b', 'AZ-c'], cw: 90, c: (r, c) => lost.includes(r * 2 + c) ? 'b' : 'g' });
    f(0, 'Aurora keeps every piece of data <b>6 times: 2 copies in each of 3 zones</b>. A write needs 4 copies to confirm. Recovery reads need 3.', g([]), X({ 'write needs': 4, 'read needs': 3 }));
    for (const [lost, t] of [[[], 'Everything is healthy.'], [[0, 1], 'A whole Availability Zone goes down.'], [[0, 1, 2], 'A zone <b>and</b> one more disk fail.'], [[0, 1, 2, 3], 'Two whole zones fail.']]) { const n = 6 - lost.length, w = n >= 4, r = n >= 3; out.push(w ? 'rw' : r ? 'r' : 'none');
      f(0, `${t} ${n} copies left: writes <b>${w ? 'work' : 'stop'}</b>, reads <b>${r ? 'work' : 'stop'}</b>.${!w && r ? ' No data is lost, and Aurora repairs itself from the remaining copies.' : ''}`, g(lost), X({ 'copies left': n, writes: w ? 'yes' : 'no', reads: r ? 'yes' : 'no' })); }
    f(0, 'So Aurora survives losing <b>a zone without losing writes</b>, and <b>a zone plus one more copy without losing data</b>. Storage is shared, so adding a reader copies nothing, and failover usually takes under 30 seconds.', g([])); return out.join();
  } });

def('ddb-partition', { title: 'DynamoDB: a good key and a hot key', key: { a: 'normal load', b: 'throttled', g: 'evenly spread' }, want: 'throttled,ok',
  run(f) {
    const LIM = 1000, hash = s => { let x = 7; for (const c of s) x = (x * 31 + c.charCodeAt(0)) >>> 0; return (x ^ (x >>> 3)) % 4; }, out = [];
    f(0, 'DynamoDB puts each item on a partition by <b>hashing its partition key</b>. One partition can take about 1,000 writes and 3,000 reads a second.', B([0, 0, 0, 0], { l: 'writes per second on each partition', max: 4000, i: ['P0', 'P1', 'P2', 'P3'] }));
    let load = [0, 0, 0, 0]; const p = hash('2026-12-24'); load[p] = 4000;
    out.push(Math.max(...load) > LIM ? 'throttled' : 'ok');
    f(0, 'Bad key: the <b>date</b>. All 4,000 writes a second today have the same key, so they hash to the <b>same partition</b>.', B(load, { l: 'writes per second on each partition', max: 4000, c: { [p]: 'b' } }), X({ key: '2026-12-24', limit: LIM, load: 4000 }, 'load'));
    f(0, 'That partition is <b>throttled</b> while the others are idle. Buying more capacity does not help, because the limit is per partition. Adaptive capacity cannot split a single key either.', B(load, { l: 'writes per second on each partition', max: 4000, c: { [p]: 'b' } }));
    load = [0, 0, 0, 0]; for (let i = 0; i < 4000; i++) load[hash('order-' + i)]++;
    const ok = Math.max(...load) < LIM * 1.15; out.push(ok ? 'ok' : 'throttled');
    f(0, 'Good key: the <b>order ID</b>. Thousands of different values spread evenly, about 1,000 each, and DynamoDB splits partitions further as needed.', B(load, { l: 'writes per second on each partition', max: 4000, c: () => 'g' }), X({ key: 'order-1, order-2, …' }));
    f(0, 'If you really must write to one key, use <b>write sharding</b>: add a random suffix (<code>2026-12-24#7</code>) and read all the suffixes back. For one key that is <b>read</b> a lot, put <b>DAX</b> or another cache in front.', B(load, { l: 'writes per second on each partition', max: 4000, c: () => 'g' })); return out.join();
  } });

def('cache-aside', { title: 'Cache-aside: the pattern to name in interviews', key: { a: 'request', w: 'miss', g: 'hit', b: 'stale' }, want: 'miss,hit,stale,miss',
  run(f) {
    const v = net(420, 160, [['app', 70, 80, 'App'], ['c', 320, 40, 'ElastiCache'], ['db', 320, 125, 'RDS']], [['app', 'c'], ['app', 'db']]); const cache = {}, db = { price: 10 }, out = [];
    const get = () => { if ('price' in cache) { const s = cache.price === db.price ? 'hit' : 'stale'; out.push(s); return s; } cache.price = db.price; out.push('miss'); return 'miss'; };
    const st = () => [M('cache', cache), M('database', db)];
    f(0, 'The app looks in the <b>cache first</b>, and in the database only if it must.', v({ app: 'a' }, { 'app>c': 'a' }), ...st());
    get(); f(0, 'First read: the cache is empty. <b>Miss.</b> Read the database, then <b>store the result</b> in the cache with a TTL.', v({ c: 'w', db: 'a' }, { 'app>c': 'w', 'app>db': 'a' }), ...st());
    get(); f(0, 'Second read: <b>hit</b>. Under a millisecond, and no load on the database.', v({ c: 'g' }, { 'app>c': 'g' }), ...st());
    db.price = 12; get(); f(0, 'The price changes to 12 in the database only. Readers still get 10 from the cache: <b>stale data</b>, until the TTL runs out.', v({ c: 'b' }, { 'app>c': 'b' }), ...st());
    delete cache.price; f(0, 'The fix: when you write, also <b>delete the cache key</b> (or update it: "write-through").', v({ db: 'a', c: 'a' }, { 'app>db': 'a', 'app>c': 'a' }), ...st());
    get(); f(0, 'The next read misses and loads 12. Follow-up they like to ask: what if a popular key expires and 10,000 requests miss at once? That is a <b>cache stampede</b>. Use a lock, or add random time to each TTL.', v({ c: 'w', db: 'a' }, { 'app>db': 'a' }), ...st()); return out.join();
  } });
})();
