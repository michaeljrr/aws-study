/* Lambda, Step Functions, containers, SQS, SNS, Kinesis and Athena animations. */
(function () {
const { def, V: { A, B, L, M, X, N, H, G, I, net } } = NCA;

def('lambda-cold', { title: 'Lambda: cold starts, warm starts and concurrency', key: { w: 'cold start', g: 'warm', a: 'busy' }, want: '3 environments, 3 cold, 2 warm',
  run(f) {
    const env = [], st = { cold: 0, warm: 0 }; const reqs = [[0, 200], [300, 200], [600, 400], [650, 400], [700, 400]];
    f(0, 'A function runs inside an <b>execution environment</b>. Each environment handles <b>one request at a time</b>. There are none yet.', L('environments', []));
    reqs.forEach(([t, d], i) => { let e = env.findIndex(x => x.free <= t), cold = e < 0; if (cold) { env.push({ free: 0 }); e = env.length - 1; } st[cold ? 'cold' : 'warm']++; env[e].free = t + d + (cold ? 0 : 0);
      f(0, cold ? `t = ${t} ms, request ${i + 1}: ${env.length === 1 ? 'no environment exists' : 'every environment is busy'}, so Lambda creates one: download the code, start the runtime, run your init code. That is a <b>cold start</b>, roughly 100 ms to 1 s.` : `t = ${t} ms, request ${i + 1}: environment ${e + 1} is idle, so it is <b>reused</b>. Warm start: no extra wait. Anything created outside the handler (such as a database connection) is still there.`, L('environments', env.map((x, k) => 'env ' + (k + 1)), { c: Object.fromEntries(env.map((x, k) => [k, k === e ? (cold ? 'w' : 'g') : x.free > t ? 'a' : 0])) }), X({ 'at the same time': env.filter(x => x.free > t).length, cold: st.cold, warm: st.warm })); });
    f(0, `So <b>concurrency = requests per second × duration</b>. 100 requests/s × 0.5 s = 50 environments. The default account limit is 1,000 per Region; beyond that, requests are <b>throttled</b> (error 429).`, X({ environments: env.length, cold: st.cold, warm: st.warm }));
    f(0, 'To avoid cold starts: <b>provisioned concurrency</b> (keep N warm, costs money) or <b>SnapStart</b> (resume from a snapshot). <b>Reserved concurrency</b> is something else: it guarantees and also <b>caps</b> one function\'s share.', L('environments', env.map((x, k) => 'env ' + (k + 1)), { c: () => 'g' })); return `${env.length} environments, ${st.cold} cold, ${st.warm} warm`;
  } });

def('sfn-saga', { title: 'Saga: undoing half a booking with Step Functions', key: { a: 'running', g: 'done', b: 'failed', w: 'undone' }, want: 'flight cancelled, hotel cancelled',
  run(f) {
    const v = net(470, 170, [['h', 65, 45, 'Hotel'], ['fl', 200, 45, 'Flight'], ['p', 335, 45, 'Payment'], ['ok', 430, 45, 'OK'], ['uf', 200, 130, 'Cancel flight'], ['uh', 65, 130, 'Cancel hotel']], [['h', 'fl'], ['fl', 'p'], ['p', 'ok'], ['p', 'uf'], ['uf', 'uh']]);
    const steps = [['h', 'uh', 'hotel', true], ['fl', 'uf', 'flight', true], ['p', null, 'payment', false]], done = [], col = {}, ec = {}, out = [];
    f(0, 'Book a hotel, a flight and take payment. These are three separate services, so one database transaction cannot cover them.', v());
    for (const [id, undo, n, ok] of steps) { col[id] = ok ? 'g' : 'b'; f(0, ok ? `The ${n} step succeeds and is <b>committed</b>. Step Functions records it.` : 'The payment is declined, even after <b>Retry</b> with backoff. A <b>Catch</b> rule sends the workflow down the compensation path.', v({ ...col }, { ...ec })); if (ok) { done.push([undo, n]); ec[id + '>' + { h: 'fl', fl: 'p' }[id]] = 'g'; } }
    let from = 'p'; for (const [u, n] of done.reverse()) { col[u] = 'w'; ec[from + '>' + u] = 'w'; from = u; out.push(n + ' cancelled'); f(0, `Undo in <b>reverse order</b>: cancel the ${n}.`, v({ ...col }, { ...ec })); }
    f(0, 'Nothing is left half-booked. This is the <b>saga pattern</b>: each step has a compensating action. Steps can be retried, so make each one <b>idempotent</b> (safe to run twice).', v(col, ec)); return out.join(', ');
  } });

def('ecs-rolling', { title: 'A rolling deployment, with no downtime', key: { d: 'old version', g: 'new version', w: 'starting' }, want: 'never below 4',
  run(f) {
    let t = Array(4).fill('v1'), low = 99; const draw = l => L(l || 'tasks', t, { c: Object.fromEntries(t.map((x, i) => [i, x === 'v1' ? 'd' : x === 'v2' ? 'g' : 'w'])) }), run = () => t.filter(x => x !== 'v2…').length, chk = () => { low = Math.min(low, run()); return X({ running: run(), total: t.length }); };
    f(0, 'A service runs 4 tasks of v1. Settings: <b>minimum healthy 100%</b>, <b>maximum 150%</b>. So there are never fewer than 4 working tasks, and never more than 6 in total.', draw(), chk());
    while (t.includes('v1')) {
      const add = Math.min(6 - t.length, t.filter(x => x === 'v1').length); for (let i = 0; i < add; i++) t.push('v2…'); f(0, `Start ${add} new tasks. The old ones keep serving while these start.`, draw(), chk());
      t = t.map(x => x === 'v2…' ? 'v2' : x); f(0, 'The new tasks pass the load balancer\'s health check and begin to take traffic.', draw(), chk());
      for (let i = 0; i < add; i++) t.splice(t.indexOf('v1'), 1); f(0, `Now stop ${add} old tasks. The load balancer first lets their open requests finish (<b>connection draining</b>).`, draw(), chk());
    }
    f(0, 'Done. If the new tasks had kept failing, the <b>deployment circuit breaker</b> would have rolled back. During the change both versions run together, so <b>database changes must work with both</b>. For an instant switch back, use <b>blue/green</b>.', draw(), chk()); return low >= 4 ? 'never below 4' : 'dropped to ' + low;
  } });

def('sqs-visibility', { title: 'SQS: what if a worker crashes?', key: { a: 'visible', w: 'being processed (hidden)', b: 'in the dead-letter queue', g: 'deleted' }, want: 'A done, B in DLQ',
  run(f) {
    const m = { A: { n: 0, s: 'vis' }, B: { n: 0, s: 'vis' } }, MAX = 3, col = { vis: 'a', hid: 'w', dlq: 'b', del: 'g' };
    const draw = () => [L('messages', Object.keys(m).map(k => `${k} (received ${m[k].n}×)`), { c: Object.fromEntries(Object.values(m).map((x, i) => [i, col[x.s]])) })];
    f(0, 'Two messages wait in a queue. The <b>visibility timeout</b> is 30 seconds and <code>maxReceiveCount</code> is 3.', ...draw());
    m.A.n++; m.A.s = 'hid'; f(0, 'A worker receives A. SQS does <b>not</b> delete it. It only <b>hides</b> it from other workers for 30 seconds.', ...draw());
    m.A.s = 'del'; f(0, 'The worker finishes and calls <code>DeleteMessage</code>. Now it is really gone.', ...draw());
    while (m.B.n < MAX) { m.B.n++; m.B.s = 'hid'; f(0, m.B.n === 1 ? 'A worker receives B, which contains broken data, and <b>crashes</b>. It never calls delete.' : `Another worker receives B and crashes too. Attempt ${m.B.n} of ${MAX}.`, ...draw()); if (m.B.n < MAX) { m.B.s = 'vis'; f(0, '30 seconds pass with no delete, so B <b>becomes visible again</b>. No work is lost, but the same message can be processed twice.', ...draw()); } }
    m.B.s = 'dlq'; f(0, 'B has been received 3 times. SQS moves it to the <b>dead-letter queue</b>, so it stops blocking the workers. Set an alarm on that queue, fix the bug, then <b>redrive</b> the message.', ...draw());
    f(0, 'Two rules: make the timeout <b>longer than the work takes</b> (for Lambda, AWS says 6× the function timeout), and make the work <b>idempotent</b>, because standard queues deliver <b>at least once</b>.', ...draw()); return `A ${m.A.s === 'del' ? 'done' : 'open'}, B ${m.B.s === 'dlq' ? 'in DLQ' : 'open'}`;
  } });

def('sns-fanout', { title: 'Fan-out: one event, many independent consumers', key: { a: 'published', g: 'processed', b: 'down', w: 'waiting in queue' }, want: 'all 3 processed',
  run(f) {
    const v = net(480, 210, [['o', 45, 105, 'Orders'], ['t', 145, 105, 'SNS'], ['q1', 260, 35, 'SQS'], ['q2', 260, 105, 'SQS'], ['q3', 260, 175, 'SQS'], ['c1', 405, 35, 'Shipping'], ['c2', 405, 105, 'Email'], ['c3', 405, 175, 'Analytics']], [['o', 't'], ['t', 'q1'], ['t', 'q2'], ['t', 'q3'], ['q1', 'c1'], ['q2', 'c2'], ['q3', 'c3']]); const q = { 1: 0, 2: 0, 3: 0 }, up = { 1: 1, 2: 0, 3: 1 }, got = new Set();
    f(0, 'An order is placed. Shipping, email and analytics all need to know. If Orders called each of them directly, one slow service would break checkout.', v());
    f(0, 'Instead Orders publishes <b>one message</b> to an SNS topic and is finished. It does not know who is listening.', v({ o: 'a', t: 'a' }, { 'o>t': 'a' }));
    [1, 2, 3].forEach(i => q[i]++); f(0, 'SNS pushes a <b>copy to every queue</b>. (A <b>filter policy</b> can limit which messages each one gets.)', v({ t: 'a', q1: 'w', q2: 'w', q3: 'w' }, { 't>q1': 'a', 't>q2': 'a', 't>q3': 'a' }));
    [1, 2, 3].forEach(i => { if (up[i]) { q[i]--; got.add(i); } }); f(0, 'Shipping and analytics process theirs. The email service is <b>down</b>, but its copy waits safely in its own queue for up to 14 days.', v({ c1: 'g', c2: 'b', c3: 'g', q2: 'w' }, { 'q1>c1': 'g', 'q3>c3': 'g' }), X({ 'waiting for email': q[2] }));
    up[2] = 1; q[2]--; got.add(2); f(0, 'Email comes back and catches up. Nobody else was affected. That is <b>loose coupling</b>.', v({ c1: 'g', c2: 'g', c3: 'g' }, { 'q2>c2': 'g' }), X({ 'waiting for email': q[2] }));
    f(0, 'Why the queues? SNS alone keeps <b>nothing</b>: a consumer that stays down too long misses the message. And with one shared queue, each message would go to only <b>one</b> of the three.', v({ q1: 'a', q2: 'a', q3: 'a' })); return `all ${got.size} processed`;
  } });

def('kinesis-shards', { title: 'Kinesis: ordered per key, readable more than once', key: { a: 'new record', g: 'read', s: 'replayed' }, want: 'u1:1,3,5',
  run(f) {
    const sh = [[], []], ev = [['u1', 1], ['u2', 2], ['u1', 3], ['u2', 4], ['u1', 5]], h = k => k === 'u1' ? 0 : 1; const draw = (c = {}) => sh.map((s, i) => L(`shard ${i + 1}`, s.map(x => `${x[0]}#${x[1]}`), { c: c[i] || {} }));
    f(0, 'A stream has <b>shards</b>. Each shard takes 1 MB/s (or 1,000 records/s) in and gives 2 MB/s out. The <b>partition key</b> decides the shard.', ...draw());
    for (const e of ev) { const s = h(e[0]); sh[s].push(e); f(0, `Click ${e[1]} from user ${e[0]}: hash the key, always the same shard. So <b>one user's clicks stay in order</b>.`, ...draw({ [s]: { [sh[s].length - 1]: 'a' } })); }
    f(0, 'The fraud service reads all records. Reading does <b>not</b> remove them: each consumer keeps its own position.', ...draw({ 0: () => 'g', 1: () => 'g' }));
    f(0, 'Analytics starts a day later and <b>replays</b> everything from the beginning. SQS cannot do that: there, a processed message is gone. Records stay 24 hours by default, up to 365 days.', ...draw({ 0: () => 's', 1: () => 's' }));
    f(0, 'If one key gets most of the traffic you have a <b>hot shard</b>, just like DynamoDB. Pick a key with many values. If you do not want to think about shards, use <b>on-demand mode</b>.', ...draw()); return 'u1:' + sh[0].map(x => x[1]).join();
  } });

def('athena-scan', { title: 'Why Parquet and partitions make Athena cheap', key: { b: 'scanned', g: 'scanned (needed)', d: 'skipped' }, want: '1000,250,25',
  run(f) {
    const cols = ['time', 'user', 'page', 'cost'], days = ['mon', 'tue', 'wed', 'thu'], out = []; const g = fn => G(days.map(() => cols), { rl: days, cw: 70, c: fn });
    f(0, 'You have 1,000 GB of logs in S3: 4 days, 4 columns. The question: <b>total cost on Tuesday</b>. Athena charges about $5 per TB <b>scanned</b>.', g(() => 0));
    const cost = gb => '$' + (gb / 1000 * 5).toFixed(3);
    out.push(1000); f(0, '<b>CSV, no partitions.</b> Every file must be read completely, every time.', g(() => 'b'), X({ scanned: '1000 GB', price: cost(1000) }, 'price'));
    out.push(1000 / 4); f(0, '<b>Partition by day</b> (<code>s3://logs/day=tue/…</code>). The WHERE clause lets Athena skip the other folders.', g(r => r === 1 ? 'b' : 'd'), X({ scanned: '250 GB', price: cost(250) }, 'price'));
    out.push(1000 / 4 / 10); f(0, '<b>Also convert to Parquet</b>, a column format. Only the <code>cost</code> column is read, and it is compressed: about a tenth here.', g((r, c) => r === 1 && c === 3 ? 'g' : 'd'), X({ scanned: '25 GB', price: cost(25) }, 'price'));
    f(0, `From ${out[0]} GB to ${out[2]} GB: <b>${out[0] / out[2]}× cheaper</b>, and faster. Do the conversion with a <b>Glue</b> job or Data Firehose. Also avoid millions of tiny files; aim for about 128 MB or more each.`, g((r, c) => r === 1 && c === 3 ? 'g' : 'd')); return out.join();
  } });
})();
