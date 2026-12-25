export default {
  id: 'migration', title: 'Migration and data transfer', tag: 'Moving house, with three hundred apps in the van',
  board: [['rs', 'ticket', 'The 7 Rs'], ['tools', 'truck', 'Which tool?'], ['server', 'server', 'Servers: MGN'], ['db', 'db', 'Databases: DMS'], ['files', 'folder', 'Files: DataSync'], ['time', 'clock', 'Line or lorry?'], ['plan', 'flag', 'In waves'], ['trap', 'bug', 'Traps']],
  intro: [
    ['Moving house is stressful. Now imagine your house has three hundred rooms, and people keep living in it while you move.', ''],
    ['That is a cloud migration. Eight pieces, and nobody loses the box with the important papers.', 'pulse rs; @.6 pulse db; @1.2 pulse time'],
  ],
  chapters: [
    { t: 'Seven ways to move', piece: 'rs', set: 'g grid 0 -0.8 7x2x4.4', show: 'g',
      beats: [
        ['For each app you choose one of seven words, and all begin with R. ^ Retire: nobody uses it? Switch it off. Often, that is ten to twenty percent! ^ Retain: leave it where it is, for now.', '', 'row g 0 .red Retire, switch it off', 'row g 1 .gray Retain, leave it for now'],
        ['Rehost: take it as it is. Lift and shift. ^ Relocate: move the whole platform, for example VMware. ^ Replatform: small improvements on the way. Your MySQL becomes RDS.', 'row g 2 .blue Rehost, lift and shift', 'row g 3 .teal Relocate, the whole platform', 'row g 4 .green Replatform, MySQL → RDS'],
        ['Repurchase: throw it away, and buy a service instead. ^ Refactor: build it new, for the cloud. The most work, and the most to win.', 'row g 5 .orange Repurchase, buy a SaaS product', 'row g 6 .purple Refactor, build it new'],
        ['In the exam: quickly, with no changes? ^ Rehost. ^ Small changes for less work? Replatform.', 'big "Quickly, no changes"', 'pulse g; big → Rehost', 'big "Less admin, few changes" → Replatform'],
      ], won: 'Piece one. Seven Rs. And the best one is retire.' },
    { t: 'The right van', piece: 'tools', set: 'a server -6 -2.2 Servers; b db -3.4 0.2 Databases; c folder -6 2.8 Files; m truck.blue -0.6 -2.2 MGN; d truck.purple 2.2 0.4 DMS; f truck.yellow -0.6 2.8 DataSync; w cloud 6 0.4 AWS', show: 'w',
      beats: [
        ['There is a tool for each kind of thing. ^ Whole servers go with MGN. ^ Databases go with DMS. ^ And files go with DataSync.', '', 'show a m; good a>m>w', 'show b d; good b>d>w', 'show c f; good c>f>w'],
        ['Your partners send files over SFTP, and will never change? ^ Transfer Family gives them the same SFTP, and behind it is S3.', 'big Partners with SFTP?', 'big → Transfer Family'],
        ['And if the data should be used from both sides? ^ Then you do not move at all. That was the Storage Gateway, a bridge.', '', 'big Use from both sides → Storage Gateway'],
      ], won: 'Piece two. Servers MGN, databases DMS, files DataSync.' },
    { t: 'Moving a server', piece: 'server', set: 'o server -5 0 Old server; m truck.blue 0 0 MGN; n server.green 5 0 EC2; t clock 0 3.2 Short pause', show: 'o', sky: 'mint',
      beats: [
        ['MGN copies the disks of your server, while it keeps working. ^ Every change follows, block by block.', 'show m; good o>m', 'send o>m; @.5 send o>m; @1 send o>m; mood o happy'],
        ['You start a test copy in AWS, and look if everything is fine. ^ Nobody notices.', 'show n; good m>n', 'mood n happy; big Test first, no risk'],
        ['Then comes the evening. You stop the old one, wait for the last changes, and start the new one. ^ A pause of minutes, not days.', 'mood o sleep; good m>n', 'show t; big Cutover: minutes'],
      ], won: 'Piece three. Copy, test, switch.' },
    { t: 'Moving a living database', piece: 'db', set: 'u user -6 0 Shop; o db.orange -2.6 0 Oracle; s book 1 -2.4 Schema conversion; d truck.purple 1 1.6 DMS; n db.green 5 0 Aurora PostgreSQL', show: 'u o',
      beats: [
        ['The database is the heart, and it never stops beating. ^ And you want to change from Oracle to PostgreSQL. ^ First, the schema conversion translates the tables and the code inside.', 'good u>o', 'show n', 'show s; good o>s>n; big 1. Convert the schema'],
        ['Then DMS copies all the rows. That is the full load. It takes hours. ^ But in these hours, people keep buying! ^ So DMS also carries over each change. That is CDC, change data capture.', 'show d; flood o>d 12; flood d>n 12; big 2. Full load', 'good u>o; @.5 good u>o; @1 good u>o', 'send o>d>n; @.6 send o>d>n; big 3. CDC: every change follows'],
        ['At some point, both are the same. ^ You stop the shop for two minutes, point it to the new one, ^ and open again.', 'mood n happy; big In sync', 'mood u sleep; big 2 minutes', 'mood u happy; mood o sleep; big Switched!'],
        ['Same engine on both sides? ^ Then you do not need the conversion.', 'big MySQL → MySQL', 'big No schema conversion needed'],
      ], won: 'Piece four. Convert, load, follow, switch.' },
    { t: 'Moving files', piece: 'files', set: 'f folder -5 0 Office files; a bot -1.4 0 DataSync agent; e folder.teal 4 -2.2 EFS, FSx; s bucket 4 2.2 S3', show: 'f',
      beats: [
        ['DataSync moves files over the network, and it is much faster than a copy command. ^ It checks every file, so nothing arrives broken. ^ And the next night, it takes only what has changed.', 'show a; good f>a', 'show s; good a>s; big It checks the data', 'show e; good a>e; big On a schedule, only changes'],
        ['It is good for the big first move, and also for a copy every night. ^ Up to ten gigabits per second for each agent.', 'mood a happy', 'big Up to 10 Gbps per agent'],
      ], won: 'Piece five. Fast, checked, only the changes.' },
    { t: 'The line or the lorry?', piece: 'time', set: 'b bucket.gray -5.4 0 100 TB; l plug -1 -2 1 Gbps line; t truck.red -1 2.4 Disks in a lorry; c cloud 5 0 AWS; k clock 5 3.6 12 days', show: 'b c',
      beats: [
        ['A hundred terabytes, and a line of one gigabit per second. How long? ^ Do the maths. In real life, that line moves about ten terabytes a day. ^ So, ten to twelve days.', '', 'show l; big 1 Gbps ≈ 10 TB per day', 'show k; slow b>l>c; big 100 TB ≈ 12 days'],
        ['With a line of a hundred megabits, it would be four months. ^ Then a lorry with disks is faster than the internet!', 'label k 4 months; mood b sad; big 100 Mbps: 4 months', 'show t; good b>t>c; label k 1 week; mood b happy'],
        ['The exam still calls this lorry Snowball. ^ In real life, new customers cannot order it any more. ^ Today, you bring your disks to a Data Transfer Terminal, or you ask a partner.', 'big Exam: Snowball', 'big Real life: closed to new customers', 'big Data Transfer Terminal, or a partner'],
        ['Rule of thumb: more than a week over the line? ^ Think about the lorry.', 'big Longer than a week?', 'big → go offline'],
      ], won: 'Piece six. Calculate first. Sometimes the lorry wins.' },
    { t: 'In waves', piece: 'plan', set: 'l house -5.4 0 Landing zone; a server -1.8 0 One small app; w crowd 2 0 Wave 1; x crowd 5.4 0 Wave 2', show: '',
      beats: [
        ['Three hundred apps. Where do you begin? ^ Not with moving. First, find out what you have, and who depends on whom.', '', 'big 1. Assess: list + dependencies'],
        ['Then build the new house before the furniture arrives. ^ Accounts, networks, security. That is the landing zone.', 'big 2. Mobilize', 'show l; big Landing zone first; mood l happy'],
        ['Then one small app. But a real one! ^ You will learn more from it, than from three months of meetings.', 'show a; good a>l', 'mood a happy; big One small, REAL app'],
        ['And then in waves. ^ Each wave has a tested way back. ^ The hard part is not the copying. It is the people, and the dependencies.', 'show w x; good w>l; @.8 good x>l; big 3. Waves', 'big Every wave: a tested way back', 'mood * happy'],
      ], won: 'Piece seven. House first, one small app, then waves.' },
    { t: 'Small print', piece: 'trap', sky: 'dusk', set: 'i pin -4.8 0 Fixed IPs; l doc 0 0 Old licences; v box 4.8 0 VMware', show: '',
      beats: [
        ['An old app has fixed IP addresses in its code. ^ Of course it does. You can bring your own addresses. But better, replace them with names.', 'show i; mood i sleep', 'big Bring your own IP, better: DNS'],
        ['Old licences count sockets and cores. ^ Then you need Dedicated Hosts.', 'show l; mood l angry', 'big Per-core licence → Dedicated Host'],
        ['Hundreds of VMware machines, and no time to change anything? ^ Amazon EVS runs VMware inside your VPC. ^ And for mainframes and .NET, AWS Transform helps with AI agents.', 'show v', 'mood v happy; big VMware → Amazon EVS', 'big Mainframe, .NET → AWS Transform'],
      ], won: 'Piece eight. Read the small print before the van arrives.' },
  ],
  finale: [
    ['Moving day. Every app has its R, ^ and some of them you have simply thrown away.', 'glow rs green; pulse rs', 'boom rs; confetti'],
    ['Each thing finds its van. ^ Servers, ^ databases, ^ and files.', 'send rs>tools; glow tools green', 'send tools>server; glow server green', 'send tools>db; glow db green', 'send tools>files; glow files green'],
    ['You have calculated the time, ^ you go in waves, ^ and you have read the small print.', 'glow time green; pulse time', 'send time>plan; glow plan green', 'glow trap green; pulse trap'],
    ['Sixty terabytes, one week, a line of one gigabit, and half of it is busy. Can you do it? ^ Five terabytes a day. That is twelve days. Too slow. So, offline. ^ And DataSync, for everything that changes in the meantime. ^ This little calculation, spoken aloud, is worth more than ten service names.', '', 'big 60 TB ÷ 5 TB a day = 12 days', 'big Offline + DataSync for the rest', 'mood * happy'],
  ],
  outro: 'Welcome to your new home. Now let us look at the rent.',
};
