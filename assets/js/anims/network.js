/* IAM, VPC, hybrid, DNS and CDN animations. Every run() applies the real rule and records each step. */
(function () {
const { def, V: { A, L, M, X, N, H, G, net } } = NCA;
const ip = s => s.split('.').reduce((a, b) => a * 256 + +b, 0);
const inCidr = (a, c) => { const [n, b] = c.split('/'), size = 2 ** (32 - b); return Math.floor(ip(a) / size) === Math.floor(ip(n) / size); };

def('iam-eval', { title: 'How IAM decides: is this request allowed?', key: { a: 'being checked', g: 'allows', b: 'denies', d: 'does not match' }, want: 'deny,allow,deny',
  run(f) {
    const P = [
      { n: 'SCP', e: 'Allow', act: ['*'] }, { n: 'Identity: S3 full', e: 'Allow', act: ['s3:'] }, { n: 'Bucket: no delete', e: 'Deny', act: ['s3:Delete'] }];
    const hit = (p, a) => p.act.some(x => x === '*' || a.startsWith(x)); const out = [];
    const rows = c => L('Policies that apply', P.map(p => `${p.e} ${p.act.join()}${p.act[0] === '*' ? '' : '*'} (${p.n})`), { c });
    f(0, 'A user has an <b>S3 full access</b> policy. The bucket policy <b>denies deletes</b>. The organisation\'s SCP allows everything. Watch three requests.', rows({}));
    for (const a of ['s3:DeleteObject', 's3:GetObject', 'ec2:RunInstances']) {
      const c = {}; P.forEach((p, i) => { if (!hit(p, a)) c[i] = 'd'; });
      f(0, `Request: <b>${a}</b>. First collect every policy that matches this action. The others are ignored.`, X({ request: a }), rows(c));
      const d = P.findIndex(p => p.e === 'Deny' && hit(p, a));
      if (d >= 0) { out.push('deny'); f(0, `Step 1: is there an <b>explicit Deny</b>? Yes, in the ${P[d].n.split(':')[0].toLowerCase()} policy. An explicit deny always wins, so stop here: <b>denied</b>.`, X({ request: a, result: 'DENIED' }, 'result'), rows({ ...c, [d]: 'b' })); continue; }
      f(0, 'Step 1: is there an <b>explicit Deny</b>? No. Step 2: do the guardrails (SCP) allow it? Yes. An SCP only sets the limit; it <b>never grants</b> anything by itself.', X({ request: a }), rows({ ...c, 0: 'a' }));
      const g = P.findIndex((p, i) => i && p.e === 'Allow' && hit(p, a)); out.push(g >= 0 ? 'allow' : 'deny');
      f(0, g >= 0 ? 'Step 3: does an identity or resource policy <b>allow</b> it? Yes. <b>Allowed</b>.' : 'Step 3: does an identity or resource policy <b>allow</b> it? None does. Nothing said no, but nothing said yes: this is an <b>implicit deny</b>.', X({ request: a, result: g >= 0 ? 'ALLOWED' : 'DENIED' }, 'result'), rows(g >= 0 ? { ...c, [g]: 'g' } : c));
    }
    f(0, 'Remember the order: <b>explicit Deny → guardrails (SCP, RCP, boundary) → Allow → otherwise denied</b>.', L('Results', ['DeleteObject: denied', 'GetObject: allowed', 'RunInstances: denied'], { c: { 0: 'b', 1: 'g', 2: 'b' } })); return out.join();
  } });

def('iam-assume', { title: 'Cross-account access with a role', key: { a: 'active', g: 'success' }, want: 'object',
  run(f) {
    const v = net(470, 210, [['u', 70, 70, 'App'], ['sts', 235, 70, 'STS'], ['r', 395, 70, 'Role'], ['s3', 395, 160, 'Bucket']], [['u', 'sts'], ['sts', 'r'], ['u', 's3']], [[8, 14, 130, 180, 'Account A'], [320, 14, 142, 180, 'Account B']]);
    const role = { trust: 'Account A', allow: 's3:GetObject' }, now = 0; let creds = null;
    f(0, 'An app in account A needs a file in account B. The wrong way is to create an IAM user in B and copy its access keys. The right way is a <b>role</b>.', v());
    f(0, 'Account B creates a role with two policies: a <b>trust policy</b> (who may assume me: account A) and a <b>permissions policy</b> (what I can do: read the bucket).', v({ r: 'a' }, {}, { r: 'trusts A' }), X({ trust: role.trust, permissions: role.allow }));
    f(0, 'The app calls <code>sts:AssumeRole</code>. Its <b>own</b> policy in account A must also allow that call. Both sides have to agree.', v({ u: 'a', sts: 'a' }, { 'u>sts': 'a' }));
    if (role.trust === 'Account A') creds = { expires: now + 60 };
    f(0, 'STS checks the trust policy and returns <b>temporary credentials</b>: access key, secret key and session token. By default they expire after 1 hour.', v({ sts: 'g', r: 'g' }, { 'sts>r': 'g' }), X({ token: 'ASIA…', 'expires in': creds.expires + ' min' }));
    f(0, 'The app uses those credentials to read the object. While using the role it has <b>only the role\'s permissions</b>, not its original ones.', v({ u: 'g', s3: 'g' }, { 'u>s3': 'g' }));
    f(0, 'Nothing long-lived was shared, so there is nothing to leak or rotate. If a <b>third-party company</b> assumes the role, also require an <b>external ID</b>.', v({ u: 'g', sts: 'g', r: 'g', s3: 'g' })); return creds && role.allow.includes('GetObject') ? 'object' : 'none';
  } });

def('vpc-route', { title: 'Route tables: the most specific route wins', key: { a: 'packet', g: 'chosen route', w: 'also matches', d: 'no match' }, want: 'local,pcx,nat',
  run(f) {
    const T = [['10.0.0.0/16', 'local'], ['10.1.0.0/16', 'pcx'], ['0.0.0.0/0', 'nat']], out = [];
    const rows = c => G(T, { cl: ['Destination', 'Target'], cw: 150, c: (r) => c[r] });
    f(0, 'This is the route table of a private subnet. <code>local</code> is the VPC itself, <code>pcx</code> is a peered VPC, <code>nat</code> leads to the internet.', rows({}));
    for (const d of ['10.0.5.20', '10.1.9.4', '142.250.4.100']) {
      const m = T.map((r, i) => inCidr(d, r[0]) ? i : -1).filter(i => i >= 0), best = m.reduce((a, b) => +T[b][0].split('/')[1] > +T[a][0].split('/')[1] ? b : a), c = {};
      T.forEach((_, i) => c[i] = m.includes(i) ? 'w' : 'd');
      f(0, `A packet goes to <b>${d}</b>. Which rows contain that address? ${m.length} match${m.length > 1 ? '' : 'es'}.`, X({ destination: d }, 'destination'), rows(c));
      c[best] = 'g'; out.push(T[best][1]);
      f(0, m.length > 1 ? `Several rows match, so the <b>longest prefix</b> (/${T[best][0].split('/')[1]}) wins: send it to <b>${T[best][1]}</b>. The order of the rows does not matter.` : `Only the default route matches, so it goes to <b>${T[best][1]}</b>.`, X({ destination: d, target: T[best][1] }, 'target'), rows(c));
    }
    f(0, 'A subnet is only "public" because its route table sends <code>0.0.0.0/0</code> to an <b>internet gateway</b>. Nothing else about the subnet is different.', rows({ 2: 'a' })); return out.join();
  } });

def('vpc-nat', { title: 'A private server downloads an update', key: { a: 'packet', g: 'reply', b: 'blocked' }, want: 'reply ok, inbound blocked',
  run(f) {
    const v = net(480, 200, [['ec2', 70, 105, '10.0.2.9'], ['nat', 215, 105, 'NAT gw'], ['igw', 335, 105, 'IGW'], ['web', 435, 105, 'Web']], [['ec2', 'nat'], ['nat', 'igw'], ['igw', 'web'], ['web', 'igw', { curve: 26 }], ['igw', 'nat', { curve: 26 }], ['nat', 'ec2', { curve: 26 }]], [[6, 14, 375, 176, 'VPC'], [14, 46, 118, 120, 'Private subnet'], [152, 46, 126, 120, 'Public subnet']]);
    const table = {}, EIP = '52.1.1.1';
    f(0, 'The server has only a private address, <b>10.0.2.9</b>. The internet cannot route to that. It needs a way out that does not also let strangers in.', v({ ec2: 'a' }));
    f(0, 'The private subnet\'s route table says <code>0.0.0.0/0 → NAT gateway</code>, so the packet goes there.', v({ ec2: 'a', nat: 'a' }, { 'ec2>nat': 'a' }), X({ from: '10.0.2.9:5000', to: 'web:443' }));
    table[EIP + ':1024'] = '10.0.2.9:5000';
    f(0, 'The NAT gateway remembers who asked and replaces the source with its own address. (Strictly, the internet gateway swaps in the public <b>Elastic IP</b> at the edge.)', v({ nat: 'a' }), M('NAT table', table, { c: { [EIP + ':1024']: 'a' } }));
    f(0, 'The public subnet\'s route table says <code>0.0.0.0/0 → internet gateway</code>. The website sees only the public address.', v({ igw: 'a', web: 'a' }, { 'nat>igw': 'a', 'igw>web': 'a' }), X({ from: EIP + ':1024', to: 'web:443' }));
    const back = table[EIP + ':1024'];
    f(0, `The reply comes back to ${EIP}:1024. The NAT table says that port belongs to <b>${back}</b>, so it is delivered.`, v({ ec2: 'g', nat: 'g' }, { 'web>igw': 'g', 'igw>nat': 'g', 'nat>ec2': 'g' }), M('NAT table', table, { c: { [EIP + ':1024']: 'g' } }));
    const stranger = table[EIP + ':2222'];
    f(0, 'A stranger now tries to open a <b>new</b> connection to port 2222. There is no entry in the table, so the NAT gateway drops it. Outbound only.', v({ web: 'b', nat: 'b' }, { 'web>igw': 'b', 'igw>nat': 'b' }), M('NAT table', table));
    f(0, 'A NAT gateway costs money per hour <b>and per GB</b>. For S3 and DynamoDB, a free <b>gateway endpoint</b> avoids it completely.', v({ ec2: 'g', nat: 'g', igw: 'g', web: 'g' })); return (back ? 'reply ok' : 'lost') + ', ' + (stranger ? 'inbound open' : 'inbound blocked');
  } });

def('vpc-sgnacl', { title: 'Security group vs network ACL: the forgotten reply', key: { a: 'checking', g: 'passes', b: 'blocked' }, want: 'blocked,ok',
  run(f) {
    const v = net(470, 170, [['c', 45, 90, 'Client'], ['n', 185, 90, 'NACL'], ['s', 300, 90, 'SG'], ['e', 410, 90, 'EC2']], [['c', 'n'], ['n', 's'], ['s', 'e'], ['e', 's', { curve: 24 }], ['s', 'n', { curve: 24 }], ['n', 'c', { curve: 24 }]], [[120, 24, 342, 130, 'Subnet']]);
    const port = 50123, sgIn = [443]; const out = [];
    const nOK = (rules, p) => rules.some(([a, b]) => p >= a && p <= b);
    for (const [name, nout] of [['only 443', [[443, 443]]], ['1024-65535', [[1024, 65535]]]]) {
      const x = X({ 'NACL in': '443', 'NACL out': name, 'SG in': '443', 'SG out': 'none' });
      f(0, out.length ? 'Fix the NACL: allow outbound <b>ephemeral ports 1024-65535</b>, and try again.' : 'A client connects to your web server on port 443. Its own side uses a random high port, here <b>50123</b>. Will it work?', v(), x);
      f(0, 'The request reaches the subnet. The NACL has an inbound rule for 443: pass.', v({ n: 'g' }, { 'c>n': 'g' }), x);
      const st = new Set(); if (sgIn.includes(443)) st.add(port);
      f(0, 'The security group also allows 443 in. It is <b>stateful</b>: it remembers this connection.', v({ n: 'g', s: 'g', e: 'g' }, { 'c>n': 'g', 'n>s': 'g', 's>e': 'g' }), x);
      f(0, 'The reply goes to port 50123. The security group has <b>no outbound rule</b> for it, but it remembers the connection, so the reply passes automatically.', v({ e: 'g', s: 'g' }, { 'e>s': 'g' }), x);
      const ok = st.has(port) && nOK(nout, port); out.push(ok ? 'ok' : 'blocked');
      f(0, ok ? 'Port 50123 is inside the allowed outbound range. The client gets its page.' : 'The NACL is <b>stateless</b>. It checks the reply as if it were new traffic. Outbound 50123 is not allowed: <b>blocked</b>. The client just sees a timeout.', v({ e: 'g', s: 'g', n: ok ? 'g' : 'b', c: ok ? 'g' : undefined }, { 'e>s': 'g', 's>n': 'g', 'n>c': ok ? 'g' : 'b' }), x);
    }
    f(0, 'Security group: stateful, on the instance, <b>allow rules only</b>. NACL: stateless, on the subnet, <b>allow and deny</b>, lowest rule number first.', v({ n: 'a', s: 'a' })); return out.join();
  } });

def('vpc-peer', { title: 'VPC peering does not pass traffic along', key: { a: 'trying', g: 'works', b: 'fails' }, want: 'yes,yes,no,yes',
  run(f) {
    const pos = [['A', 70, 60], ['B', 210, 60], ['C', 350, 60]], peers = new Set(['A-B', 'B-C']), can = (x, y) => peers.has(x + '-' + y) || peers.has(y + '-' + x), out = [];
    const v = net(420, 110, pos.map(([a, x, y]) => [a, x, y, 'VPC ' + a]), [['A', 'B', { dir: 0 }], ['B', 'C', { dir: 0 }]]);
    f(0, 'VPC A is peered with B, and B is peered with C. Route tables are set up on both sides.', v());
    for (const [x, y] of [['A', 'B'], ['B', 'C'], ['A', 'C']]) { const ok = can(x, y); out.push(ok ? 'yes' : 'no');
      f(0, ok ? `${x} → ${y}: there is a direct peering connection, so it works.` : 'A → C: there is no direct connection. B will <b>not</b> forward the traffic. Peering is <b>not transitive</b>.', v({ [x]: ok ? 'g' : 'b', [y]: ok ? 'g' : 'b' }, ok ? { [x + '>' + y]: 'g' } : {})); }
    const need = n => n * (n - 1) / 2;
    f(0, `To connect everyone with peering you need n(n−1)/2 connections: 3 VPCs need ${need(3)}, 10 VPCs need <b>${need(10)}</b>, 50 VPCs need <b>${need(50)}</b>.`, X({ '3 VPCs': need(3), '10 VPCs': need(10), '50 VPCs': need(50) }));
    const hub = new Set(['A', 'B', 'C']); out.push(hub.has('A') && hub.has('C') ? 'yes' : 'no');
    f(0, 'A <b>Transit Gateway</b> is a hub: each VPC attaches once, and the hub routes between all of them (and to VPN and Direct Connect). Now A reaches C.', net(420, 170, [...pos.map(([a, x, y]) => [a, x, y - 20, 'VPC ' + a]), ['T', 210, 130, 'Transit Gateway']], [['A', 'T', { dir: 0 }], ['B', 'T', { dir: 0 }], ['C', 'T', { dir: 0 }]])({ A: 'g', T: 'g', C: 'g' }, { 'A>T': 'g', 'C>T': 'g' })); return out.join();
  } });

def('hy-failover', { title: 'Direct Connect with a VPN as backup', key: { a: 'carrying traffic', g: 'healthy', b: 'down', d: 'standby' }, want: 'DX,VPN,DX',
  run(f) {
    const v = net(460, 190, [['dc', 60, 95, 'Office'], ['dx', 230, 45, 'Direct Connect'], ['vpn', 230, 145, 'Site-to-Site VPN'], ['aws', 405, 95, 'AWS']], [['dc', 'dx'], ['dx', 'aws'], ['dc', 'vpn'], ['vpn', 'aws']]);
    const links = { DX: { up: true, pref: 1 }, VPN: { up: true, pref: 2 } }, out = [];
    const pick = () => Object.entries(links).filter(x => x[1].up).sort((a, b) => a[1].pref - b[1].pref)[0][0];
    const draw = p => v({ dx: !links.DX.up ? 'b' : p === 'DX' ? 'a' : 'g', vpn: p === 'VPN' ? 'a' : 'd' }, p === 'DX' ? { 'dc>dx': 'a', 'dx>aws': 'a' } : { 'dc>vpn': 'a', 'vpn>aws': 'a' });
    out.push(pick()); f(0, 'Two paths: a private <b>Direct Connect</b> line and an encrypted <b>VPN</b> over the internet. BGP advertises the same routes on both. AWS prefers Direct Connect.', draw(out[0]));
    links.DX.up = false; f(0, 'A digger cuts the fibre. BGP stops hearing from the Direct Connect side, and its routes are withdrawn.', v({ dx: 'b', vpn: 'd' }));
    out.push(pick()); f(0, 'Traffic moves to the <b>VPN</b> automatically. It is slower (up to 1.25 Gbps per standard tunnel, 5 Gbps for a large one) and latency varies, but the business keeps running.', draw(out[1]));
    links.DX.up = true; out.push(pick()); f(0, 'The line is repaired and traffic returns to it. The VPN costs only a few cents an hour while it waits, so this is the <b>cheap resilient design</b>. A second Direct Connect at another location is the expensive one.', draw(out[2])); return out.join();
  } });

def('dns-lookup', { title: 'What happens when someone opens app.example.com', key: { a: 'asking', g: 'answered' }, want: '2 lookups',
  run(f) {
    const v = net(480, 200, [['u', 50, 100, 'Browser'], ['r', 180, 100, 'Resolver'], ['root', 330, 30, 'Root'], ['tld', 330, 100, '.com'], ['r53', 330, 170, 'Route 53'], ['alb', 435, 100, 'ALB']], [['u', 'r'], ['r', 'root'], ['r', 'tld'], ['r', 'r53']]); let cache = {}, looks = 0; const q = () => { if (cache['app']) return true; looks++; cache.app = 'x'; return false; };
    f(0, 'The browser knows a name but needs an IP address. It asks the <b>resolver</b>, usually run by the internet provider.', v({ u: 'a', r: 'a' }, { 'u>r': 'a' })); q();
    f(0, 'The resolver asks a <b>root</b> server: who handles <code>.com</code>?', v({ r: 'a', root: 'a' }, { 'r>root': 'a' }));
    f(0, 'It asks the <b>.com</b> servers: who handles <code>example.com</code>? They reply with four Route 53 <b>name servers</b> (the NS record).', v({ r: 'a', tld: 'a' }, { 'r>tld': 'a' }));
    f(0, 'It asks <b>Route 53</b>, which looks in the hosted zone, applies the <b>routing policy</b>, checks health, and answers with the load balancer\'s addresses.', v({ r: 'a', r53: 'g' }, { 'r>r53': 'g' }), X({ record: 'app.example.com', type: 'A (alias)', target: 'ALB', TTL: '60 s' }));
    f(0, 'The resolver <b>remembers the answer for the TTL</b>. The next visitor using this resolver gets it straight away.', v({ u: 'g', r: 'g' }, { 'u>r': 'g' }), X({ 'cached for': '60 s', hit: q() ? 'yes' : 'no' }));
    cache = {}; q(); f(0, 'After 60 seconds the entry expires and the resolver asks again. So before a planned move, <b>lower the TTL</b> first, or some users keep going to the old address.', v({ r: 'a', r53: 'a' }, { 'r>r53': 'a' }), X({ 'Route 53 was asked': looks + ' times' })); return looks + ' lookups';
  } });

def('dns-failover', { title: 'Failover routing with a health check', key: { a: 'answering users', g: 'healthy', b: 'failing', d: 'standby' }, want: 'primary,primary,primary,secondary,primary',
  run(f) {
    const v = net(440, 190, [['u', 45, 95, 'Users'], ['r', 170, 95, 'Route 53'], ['p', 350, 45, 'Singapore'], ['s', 350, 145, 'Tokyo']], [['r', 'p'], ['r', 's'], ['u', 'r']]);
    const probes = [1, 0, 0, 0, 1], out = []; let fails = 0, healthy = true;
    f(0, 'The <b>primary</b> is in Singapore and the <b>secondary</b> in Tokyo. Health checkers around the world probe the primary every 30 s (or 10 s). Three failures in a row mark it unhealthy.', v({ p: 'g', s: 'd' }));
    probes.forEach((ok, i) => { if (ok) { fails = 0; healthy = true; } else if (++fails >= 3) healthy = false; const t = healthy ? 'primary' : 'secondary'; out.push(t);
      f(0, ok ? (i ? 'The primary answers again, so Route 53 sends users back to it.' : 'Probe 1 succeeds. Route 53 answers with Singapore.') : healthy ? `Probe ${i + 1} fails (${fails} of 3). Not enough evidence yet, so users still get Singapore, and see errors.` : `Probe ${i + 1} fails: 3 in a row. The primary is <b>unhealthy</b>, so Route 53 now answers with <b>Tokyo</b>.`, v({ p: ok ? (healthy ? 'a' : 'g') : 'b', s: healthy ? 'd' : 'a' }, { ['r>' + (healthy ? 'p' : 's')]: 'a' }), X({ 'failures in a row': fails, 'answer': healthy ? 'Singapore' : 'Tokyo' })); });
    f(0, 'Total outage for a user ≈ detection (3 × 30 s) <b>+ DNS TTL</b>. If DNS caching is a problem, use <b>Global Accelerator</b>: its IP addresses never change, so there is no cache to wait for.', X({ detection: '90 s', TTL: '+ 60 s', total: 90 + 60 + ' s' })); return out.join();
  } });

def('cdn-cache', { title: 'CloudFront: the first visitor pays, the rest are fast', key: { a: 'request', g: 'cache hit', w: 'cache miss' }, want: '3 hits, 2 misses',
  run(f) {
    const v = net(480, 190, [['u1', 50, 45, 'Tokyo 1'], ['u2', 50, 145, 'Paris 1'], ['e1', 220, 45, 'Edge Tokyo'], ['e2', 220, 145, 'Edge Paris'], ['s3', 415, 95, 'S3 origin']], [['u1', 'e1'], ['u2', 'e2'], ['e1', 's3'], ['e2', 's3']]);
    const cache = { e1: {}, e2: {} }; let h = 0, m = 0;
    f(0, 'A photo is stored in S3 in Virginia. CloudFront has edge locations near users. Each edge starts empty.', v());
    for (const [u, e, name, n] of [['u1', 'e1', 'Tokyo', 1], ['u1', 'e1', 'Tokyo', 2], ['u2', 'e2', 'Paris', 1], ['u2', 'e2', 'Paris', 2], ['u1', 'e1', 'Tokyo', 3]]) {
      const hit = cache[e]['cat.jpg']; hit ? h++ : m++; cache[e]['cat.jpg'] = 1;
      f(0, hit ? `${name}, visitor ${n}: the edge has it. <b>Hit</b>, about 10 ms, and S3 is not contacted.` : `${name}, visitor ${n}: this edge has never seen <code>cat.jpg</code>. <b>Miss</b>: fetch it from S3 (about 200 ms), keep a copy, and return it.`, v({ [u]: 'a', [e]: hit ? 'g' : 'w', s3: hit ? undefined : 'w' }, { [u + '>' + e]: hit ? 'g' : 'w', ...(hit ? {} : { [e + '>s3']: 'w' }) }), X({ hits: h, misses: m })); }
    f(0, `${h} of ${h + m} requests never touched the origin. The copy stays until its <b>TTL</b> ends. To change a file sooner, use a <b>new file name</b> (cat-v2.jpg). Invalidations also work, but cost money beyond 1,000 paths a month.`, X({ hits: h, misses: m, 'hit ratio': h / (h + m) * 100 + '%' })); return `${h} hits, ${m} misses`;
  } });
})();
