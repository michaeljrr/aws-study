export default {
  id: 'hybrid', title: 'Connecting networks', tag: 'From your office to AWS, by tunnel or by cable',
  board: [['vpn', 'lock', 'VPN'], ['pieces', 'gateway', 'Pieces of a VPN'], ['dx', 'plug', 'Direct Connect'], ['vif', 'log', 'Virtual interfaces'], ['ha', 'umbrella', 'Never one line'], ['hub', 'lb', 'Transit Gateway'], ['names', 'book', 'DNS both ways'], ['s3', 'bucket', 'Edge-case corner']],
  intro: [
    ['Most big companies are not born in the cloud. They have an office, a basement full of servers, and a deadline.', ''],
    ['So how do you join two worlds? Eight pieces, from the quick tunnel to the global network.', 'pulse vpn; @.6 pulse dx; @1.2 pulse hub'],
  ],
  chapters: [
    { t: 'The quick tunnel', piece: 'vpn', set: 'o house -5.2 0 Your office; n globe 0 0 Internet; c cloud 5.2 0 Your VPC', show: '*',
      beats: [
        ['The project starts on Monday. You need a connection now. ^ So you dig a tunnel through the public internet: a site-to-site VPN. ^ Everything in it is encrypted, and it is ready in minutes or hours.', '', 'good o>n>c #lock; big Site-to-Site VPN', 'good c>n>o #lock; note o ready today; mood o happy'],
        ['The weakness: you share the road with the whole world. ^ Sometimes it is fast, sometimes slow. ^ One normal tunnel carries up to 1.25 gigabits per second. The newer large tunnels do five.', 'flood n>c 8; flood n>o 8', 'mood o sad; slow o>n>c; big Speed depends on the internet', 'big 1.25 Gbps per tunnel, large: 5 Gbps'],
        ['Do not mix it up with Client VPN. ^ Site-to-site joins buildings. Client VPN joins the laptops of people.', '', 'big Site-to-Site: buildings · Client VPN: laptops'],
      ], won: 'Piece one. Quick, cheap, encrypted, and a bit moody.' },
    { t: 'The pieces of a VPN', piece: 'pieces', set: 'c gateway.orange -5 0 Customer gateway; a lock.blue 0 -2 Tunnel 1; b lock.pink 0 2.2 Tunnel 2; v gateway 5 0 Virtual private gateway', show: 'c v',
      beats: [
        ['Four words you should know. The customer gateway is your side, your router. ^ The virtual private gateway is the AWS side, for one VPC.', 'pulse c; big Your side', 'pulse v; big The AWS side'],
        ['Between them are always two tunnels, and they end in different zones. ^ Many people configure only one. Then AWS does maintenance, ^ and the office goes dark.', 'show a b; good c>a>v; good c>b>v', 'hide b; mood a dead', 'mood c sad; bad c>a>v; big Always configure both tunnels'],
        ['With both, and with BGP, the routers agree among themselves which way is alive. ^ No phone call at three in the morning.', 'show b; good c>b>v; big BGP = automatic failover', 'mood c happy; mood a ok'],
        ['Need more speed? Use several tunnels at the same time. That is called ECMP. ^ But it works only on a Transit Gateway, not on the virtual private gateway. ^ That is a favourite trap.', 'good c>a>v; good c>b>v; big ECMP: tunnels together', 'big ECMP needs a Transit Gateway', 'mood v wow'],
      ], won: 'Piece two. Two gateways, two tunnels, one BGP.' },
    { t: 'The private cable', piece: 'dx', set: 'o house -5.4 0 Your office; l building 0 0 Direct Connect location; c cloud 5.4 0 AWS; k clock 0 3.6 Weeks to months', show: 'o c',
      beats: [
        ['Twenty terabytes every night, and the speed must be steady? ^ Then you want your own road: Direct Connect. ^ A real, physical line, from 50 megabits up to 400 gigabits per second.', 'flood o>c 12; mood o sad', 'show l; link o-l,l-c green; big Direct Connect = a private line', 'good o>l>c; mood o happy; big 50 Mbps – 400 Gbps'],
        ['But somebody has to lay a cable. ^ That takes weeks, often months. ^ If the question says: quickly, or this week, then Direct Connect is the wrong answer.', '', 'show k', 'big "This week" → VPN, not DX'],
        ['And here is the surprise. Private does not mean encrypted! ^ Direct Connect has no encryption by default. ^ Run a VPN over the line, or use MACsec, on ports of ten gigabits or more.', 'big Private ≠ encrypted; mood o wow', 'glow l red', 'good o>l>c #lock; glow l green; big VPN over DX, or MACsec'],
      ], won: 'Piece three. Steady and strong, slow to get, and not encrypted by itself.' },
    { t: 'Three lanes on one cable', piece: 'vif', set: 'l log -4.6 0 One cable; p house.yellow 0.6 -2.4 Private: your VPC; u bucket 5 -0.4 Public: S3; t lb 0.6 2.6 Transit: the hub; g globe 5 3 DX gateway', show: 'l',
      beats: [
        ['One cable carries several lanes, called virtual interfaces. ^ A private one goes into your VPC. ^ A public one goes to the public addresses of AWS, such as S3. ^ And a transit one goes to a Transit Gateway.', '', 'show p; good l>p; big Private VIF', 'show u; good l>u; big Public VIF', 'show t; good l>t; big Transit VIF'],
        ['And with a Direct Connect gateway, one cable reaches your networks in many Regions. ^ You do not lay a second cable to reach Tokyo.', 'show g; good t>g; big Direct Connect gateway', 'mood g happy; big One line, many Regions'],
      ], won: 'Piece four. One cable, three lanes: private, public, transit.' },
    { t: 'Never only one line', piece: 'ha', sky: 'dusk', set: 'o house -5.2 0 Office; d plug 0 -1.8 Direct Connect; v lock 0 2.4 VPN backup; c cloud 5.2 0 AWS', show: 'o d c',
      beats: [
        ['An excavator digs a hole in the street. ^ Your beautiful private cable is cut.', 'good o>d>c', 'boom d; mood d dead; mood o sad; big One line = one excavator'],
        ['The cheap answer: a VPN as a backup. ^ Both are connected, and AWS prefers Direct Connect. ^ When the line dies, BGP moves the traffic to the tunnel. Slower, but alive.', 'show v; big Cheap backup: VPN', 'mood d ok; good o>d>c; note d preferred', 'mood d dead; good o>v>c; note d ; mood o happy'],
        ['The expensive answer: two locations, with two devices each. ^ That is the maximum resilience design. ^ And ask your provider: do both cables run under the same street?', 'mood d ok; big Maximum: 2 locations × 2 devices', 'crown d', 'mood o wow; big Same street = same excavator'],
      ], won: 'Piece five. Two ways, or it is not a design.' },
    { t: 'The hub', piece: 'hub', set: 't lb 0 0 Transit Gateway; a house.yellow -5 -2 VPC prod; b house.pink -5 2.4 VPC dev; c house.blue 5 -2 VPC shared; o building 5 2.4 Office', show: 'a b c o',
      beats: [
        ['Now you have many networks, and an office. ^ Bridges between each pair? That becomes a plate of spaghetti.', '', 'link a-b red; link a-c red; link a-o red; link b-c red; link b-o red; link c-o red; mood * sad'],
        ['The Transit Gateway is a hub. Everybody connects once. ^ And it is transitive: the office reaches every network through it.', 'unlink a-b, a-c, a-o, b-c, b-o, c-o; show t; link t-a,t-b,t-c,t-o purple; mood * happy', 'good o>t>a; @.8 good o>t>c'],
        ['It has its own route tables. So dev may see shared, ^ but never prod.', 'good b>t>c', 'bad b>t>a; big Separate route tables: dev ≠ prod'],
        ['It lives in one Region. To reach another Region, peer two hubs. ^ And two VPCs that talk a lot? Then simple peering is cheaper, since the hub costs per gigabyte.', 'big Regional: peer the hubs', 'big Two chatty VPCs → peering'],
      ], won: 'Piece six. One hub instead of a hundred bridges.' },
    { t: 'Names in both directions', piece: 'names', set: 'o server.orange -5.2 0 Office server; i door 0 -2 Inbound endpoint; u door.blue 0 2.4 Outbound endpoint; a server 5.2 0 AWS server', show: 'o a',
      beats: [
        ['The cable works, but nobody knows the names. ^ The office server asks: where is my database in AWS? ^ It needs an inbound endpoint. Inbound, because the question comes into AWS.', 'mood * sad', 'say o Where is db.internal?', 'show i; good o>i>a; big Inbound: questions INTO AWS'],
        ['And the other way round. A server in AWS looks for a printer in the office. ^ That is the outbound endpoint, with a forwarding rule. ^ Always think from the side of AWS, and you never mix them up.', 'say a Where is printer.office?', 'show u; good a>u>o; big Outbound: questions OUT of AWS', 'mood * happy'],
      ], won: 'Piece seven. Inbound and outbound, seen from AWS.' },
    { t: 'The edge-case corner', piece: 's3', set: 'o house -5.2 0 Office; v house.blue 0 -1.8 VPC; e plug 0 2.6 Interface endpoint; b bucket 5.2 0 S3', show: 'o v b',
      beats: [
        ['Your office wants to read S3 privately, over Direct Connect. The free gateway endpoint? ^ It does not work from outside the VPC. ^ You need the interface endpoint.', 'bad o>v; big Gateway endpoint: not from outside', 'mood o sad', 'show e; good o>e>b; big Interface endpoint for S3; mood o happy'],
        ['Next. The office connects to VPC A, and A is peered with B. Can the office reach B? ^ No. Peering is not transitive, also not for you.', 'big Office → VPC A → peering → VPC B ?', 'big No! Use a Transit Gateway'],
        ['Both lines are up. Which one is used? ^ The most specific route wins first. For the same route, Direct Connect beats the VPN.', 'big DX and VPN are both up?', 'big Longest prefix first, then DX'],
        ['And if you need a few milliseconds inside a factory? ^ No cable can make distance disappear. ^ Then AWS must come to you. That was Outposts.', 'show v; mood o wow', 'big Distance stays distance', 'big → Outposts'],
      ], won: 'Piece eight. Know the traps before they find you.' },
  ],
  finale: [
    ['So here is the plan that you give in an interview. We start today with a VPN, ^ with two tunnels and BGP.', 'glow vpn green; pulse vpn', 'send vpn>pieces; glow pieces green'],
    ['We order a Direct Connect line for the heavy traffic, ^ with its lanes to the VPC and to the hub. ^ When it arrives, the VPN stays as the backup.', 'send pieces>dx; glow dx green', 'send dx>vif; glow vif green', 'send vif>ha; glow ha green'],
    ['All networks meet at the Transit Gateway. ^ Names work in both directions, ^ and S3 is reached through a private door.', 'send ha>hub; glow hub green', 'send hub>names; glow names green', 'send names>s3; glow s3 green'],
    ['And then you say the sentence that shows experience. ^ We test it. We pull one cable on a quiet Tuesday, and look what happens.', '', 'big Test the failover; mood * happy; confetti'],
  ],
  outro: 'Now your old world and your new world are one network.',
};
