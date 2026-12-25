export default {
  id: 'ec2', title: 'EC2, virtual servers', tag: 'Rent a computer, and do not overpay',
  board: [['make', 'server', 'Five choices'], ['name', 'ticket', 'Instance names'], ['credits', 'bolt', 'CPU credits'], ['pay', 'piggy', 'Ways to pay'], ['spot', 'bell', 'Spot'], ['start', 'rocket', 'Booting fast'], ['stop', 'clock', 'Stop, hibernate'], ['place', 'chip', 'Placement'], ['fix', 'search', 'Troubleshooting']],
  intro: [
    ['EC2 is the oldest computer service in AWS. It is still everywhere, and it hides more ways to pay than a mobile phone contract.', ''],
    ['Nine pieces. We choose a server, start it, break it, fix it, and cut its bill.', 'pulse make; @.5 pulse pay; @1 pulse spot; @1.5 pulse fix'],
  ],
  chapters: [
    { t: 'Five choices, one server', piece: 'make', set: 'a photo -5.4 -1.8 AMI; b chip -2.7 -1.8 Instance type; c house 0 -1.8 Subnet; d shield 2.7 -1.8 Security group; e hat 5.4 -1.8 Role; s server 0 2.4 Your server', show: '',
      beats: [
        ['To start a server, you make five choices. ^ The AMI: a picture of the disk, with the operating system. ^ The instance type: how much CPU and memory.', '', 'show a', 'show b'],
        ['The subnet: where does it live? ^ The security group: who may talk to it? ^ And the role: what may the server do in AWS?', 'show c', 'show d', 'show e'],
        ['One minute later, it is alive. ^ And everything inside is your job: updates, users, programs. ^ That is the price of full control.', 'show s; send a>s; @.2 send b>s; @.4 send c>s; @.6 send d>s; @.8 send e>s', 'mood s happy; note s patches: you!', 'big Full control = your work'],
      ], won: 'Piece one. Image, size, place, wall, and hat.' },
    { t: 'Reading the name', piece: 'name', set: 'g grid 0 -1.2 2x4x2.3; a server.blue -5 2.6 M: main; b bolt -1.7 2.6 C: compute; c brain 1.7 2.6 R: RAM; d chip 5 2.6 P, G: GPUs', show: 'g',
      beats: [
        ['{m7g.2xlarge|M seven G, two X large}. It looks like a password. But it is a sentence! ^ The letter m is the family. Seven is the generation. ^ The g means Graviton, the processor built by AWS. And at the end, the size.', 'row g 0 .blue m, 7, g, 2xlarge', 'row g 1 family, generation', 'row g 1 family, generation, processor, size'],
        ['M is the main family, for normal apps. ^ C is for computing. R has a lot of RAM. ^ And P and G carry graphics cards, for AI.', 'show a', 'show b c', 'show d'],
        ['There are more. I and D have fast local disks. ^ T is tiny and cheap, but it has a secret. That is our next piece. ^ And for most work, a Graviton server gives you the most for your money.', 'big I, D: local disks', 'big T: tiny, with a secret', 'big g = Graviton: often the best price; glow g green'],
      ], won: 'Piece two. Family, generation, processor, size.' },
    { t: 'The secret of the T family', piece: 'credits', sky: 'dusk', set: 's server.yellow -4 0 T server; b bars 3 0 1 CPU credits', show: '*',
      beats: [
        ['Your small T server is fast in the test. You are happy. ^ On Monday, real users come, ^ and in the afternoon it becomes terribly slow. Nothing was changed. Why?', 'bars b 9; mood s happy', 'mood s ok; bars b 6', 'bars b 0.4; barcolor b 0 red; mood s sad'],
        ['A T server saves credits while it rests, ^ and spends them while it works. ^ When the credits are empty, it may only use a small part of the CPU.', 'bars b 8; barcolor b 0 green; mood s sleep', 'bars b 3; barcolor b 0 yellow; mood s wow', 'bars b 0.4; barcolor b 0 red; big Credits empty = slow'],
        ['Look at the metric CPU credit balance. ^ For steady work, take an M. ^ And in unlimited mode, the server stays fast, but you pay extra. That is the default for T3 and T4g.', 'big CPUCreditBalance', 'big Steady load → M family; mood s ok', 'big Unlimited: fast, but extra cost'],
      ], won: 'Piece three. T is a sprinter, not a marathon runner.' },
    { t: 'Six ways to pay', piece: 'pay', set: 'b bars -1.8 -0.4 4 Price for the same server; h building 4.6 -0.4 Dedicated Host; c ticket 4.6 3 Capacity Reservation', show: 'b',
      beats: [
        ['The same server, very different prices. ^ On-Demand: no promise, full price. ^ With a Compute Savings Plan, you promise dollars per hour for one or three years, and save up to sixty-six percent. It also counts for Fargate and Lambda.', 'names b Full, SP, EC2 SP, Spot', 'bars b 10 0.1 0.1 0.1; barcolor b 0 red', 'bars b 10 3.4 0.1 0.1; barcolor b 1 yellow; big Compute Savings Plan: −66%'],
        ['Promise even more, one family in one Region, and it becomes seventy-two percent. Reserved Instances are the older version of that. ^ And Spot is up to ninety percent cheaper, but with a catch. We will see.', 'bars b 10 3.4 2.8 0.1; barcolor b 2 orange; big EC2 Savings Plan or RI: −72%', 'bars b 10 3.4 2.8 1; barcolor b 3 green; big Spot: up to −90%'],
        ['Now a trap in nearly every exam. A discount is not a guarantee! ^ A Savings Plan does not promise that a server is free for you. ^ A Capacity Reservation does, but it has no discount. You can combine them.', 'big Discount ≠ capacity', 'mood b sad', 'show c; big Capacity Reservation: a guaranteed seat'],
        ['And if you bring a licence that counts processor sockets? ^ Then you need the whole physical machine: a Dedicated Host.', 'big Licence per socket or core?', 'show h; big → Dedicated Host'],
      ], won: 'Piece four. Steady: Savings Plan. Guaranteed: reservation. Licence: Dedicated Host.' },
    { t: 'Living on Spot', piece: 'spot', set: 'q queue -5 0 Jobs; a server.green 0 -2 Spot 1; b server.green 0 2.2 Spot 2; w bell 4.6 -2 Warning; d bucket 4.6 2.2 S3, progress', show: 'q a b',
      beats: [
        ['Spot servers are machines that nobody else needs right now. ^ Cheap! But when somebody wants them, AWS takes them back. ^ You get a warning, two minutes before.', 'good q>a; good q>b', 'mood a happy; mood b happy; big Spot = left-over capacity', 'show w; say w 2 minutes!; mood a wow'],
        ['What do you do in two minutes? ^ Save the progress, stop taking new work, say goodbye. ^ The job goes back to the queue, ^ and another server finishes it.', '', 'show d; good a>d save', 'mood a dead; boom a; send a>q job', 'good q>b; mood b happy'],
        ['So Spot loves work that can be interrupted. Batch jobs, tests, workers without memory. ^ Never put your only database there. ^ And use many types and zones, so they do not all disappear together.', 'big Batch, CI, stateless workers', 'big Never: the only database', 'big Many types, many zones'],
      ], won: 'Piece five. Up to ninety percent off, if you can stand two minutes notice.' },
    { t: 'Booting fast', piece: 'start', set: 'a photo.gray -5 -1.6 Plain AMI; u doc -1.6 -1.6 User data; s server 2 -1.6 Ready; k clock 5.2 -1.6 10 minutes; g photo.yellow -5 2.4 Golden AMI; t server.yellow 2 2.4 Ready', show: 'a',
      beats: [
        ['A new server is empty. User data is a script that runs once, at the first start, and installs everything. ^ That works. But it can take ten minutes, ^ and in ten minutes your visitors are gone.', 'show u s; send a>u>s', 'show k; mood s sleep', 'mood k sad'],
        ['So bake the cake before the guests arrive. ^ A golden AMI has everything inside, ^ and the server is ready quickly. EC2 Image Builder bakes and tests it for you.', '', 'show g; big Golden AMI', 'show t; good g>t; mood t happy; big EC2 Image Builder'],
        ['Write your choices in a launch template, not in a launch configuration. That is the old one. ^ And AMIs live in one Region. For another Region, copy them.', 'big Launch template (not configuration)', 'big AMIs are regional: copy them'],
        ['One more: the server can ask who it is, at a magic address, and gets the keys of its role. ^ Attackers know that, too. So require version two, IMDSv2, with a token.', 'big 169.254.169.254', 'big Require IMDSv2; glow t green'],
      ], won: 'Piece six. Bake it before, or install it later and wait.' },
    { t: 'Stop, hibernate, terminate', piece: 'stop', sky: 'night', set: 'g grid 0 -0.8 5x5x2.1', show: 'g',
      beats: [
        ['You press stop. What survives? Make a small table in your head. ^ A reboot keeps nearly everything, except the memory.', 'row g 0 .purple , RAM, EBS disk, Local disk, Public IP', 'row g 1 .blue Reboot, lost, kept, kept, kept; tint g 1,1 red; tint g 1,2 green; tint g 1,3 green; tint g 1,4 green'],
        ['A stop: the EBS disk is safe. ^ But the local disk, the instance store, is wiped. ^ And the public address changes, unless you have an Elastic IP.', 'row g 2 .blue Stop, lost, kept; tint g 2,1 red; tint g 2,2 green', 'cell g 2,3 .red lost', 'cell g 2,4 .orange changes'],
        ['Hibernate is like closing your laptop. ^ The memory is written to the disk, and later you continue where you were.', 'row g 3 .blue Hibernate, saved, kept, lost, changes; tint g 3,1 green; tint g 3,2 green; tint g 3,3 red; tint g 3,4 orange', 'pulse g; big Hibernate = close the laptop'],
        ['And terminate is the end. ^ The root disk is deleted as well, by default.', 'row g 4 .blue Terminate, lost, deleted, lost, released; tint g 4,1 red; tint g 4,2 red; tint g 4,3 red; tint g 4,4 red', 'big Terminate deletes the root disk; boom g'],
      ], won: 'Piece seven. EBS survives a stop. The local disk does not.' },
    { t: 'Close together, or far apart', piece: 'place', set: 'a server.blue -5.6 -1 ; b server.blue -4 -1 ; c server.blue -4.8 1 Cluster; d server.pink -1.4 -1 ; e server.pink 1.4 -1 ; f server.pink 0 1.6 Spread; g server.teal 4 -1 ; h server.teal 5.8 -1 ; i server.teal 4.9 1 Partition', show: '',
      beats: [
        ['Where do your servers stand in the hall? You may choose. ^ Cluster: all close together. The network is extremely fast, for simulations. ^ But if something breaks, it hits all of them.', '', 'show a b c; link a-b,b-c,a-c green; big Cluster: fastest network', 'mood a dead; mood b dead; mood c dead; boom c'],
        ['Spread: every server on its own hardware. ^ Very safe, but at most seven in each zone.', 'show d e f; big Spread: separate hardware', 'mood d dead; mood e happy; mood f happy; big Max. 7 per zone'],
        ['Partition: groups on separate racks. ^ This is for systems that copy their data themselves. Kafka, Cassandra, Hadoop.', 'show g h i', 'mood g happy; mood h happy; mood i happy; big Partition: Kafka, Cassandra, Hadoop'],
      ], won: 'Piece eight. Cluster for speed, spread for safety, partition for big data.' },
    { t: 'When it does not work', piece: 'fix', sky: 'storm', set: 's server -3.6 0 Your server; h chip -3.6 3.2 Physical host; n server.green 3.6 0 New host', show: 's',
      beats: [
        ['Error: insufficient instance capacity. Is that your quota? ^ No. AWS has no free machine of that type, in that zone. Try another zone or type. ^ The other error, instance limit exceeded, that one is your quota.', 'mood s sad; big InsufficientInstanceCapacity', 'big AWS is full → other zone or type', 'big InstanceLimitExceeded → your quota'],
        ['The system status check fails. The physical host under you is sick. ^ A reboot does not help. You stay on the same host. ^ Stop and start! Then you move to a healthy one.', 'show h; mood h dead', 'big Reboot = same host', 'show n; good s>n; big Stop + start = new host; mood n happy'],
        ['If the instance check fails, then the problem is inside. A full disk, for example. ^ And memory? You will not find it in CloudWatch, before you install the agent. AWS cannot look inside.', 'big Instance check = a problem inside', 'big Memory metric → CloudWatch agent; sky day; mood s happy'],
      ], won: 'Piece nine. Know who is sick: the host, the system, or your quota.' },
  ],
  finale: [
    ['Let us put the server together. Five choices, ^ and a name that you can read.', 'glow make green; pulse make', 'send make>name; glow name green'],
    ['You avoid the credit trap, ^ pay the right price, ^ and let Spot do the work that can wait.', 'send name>credits; glow credits green', 'send credits>pay; glow pay green', 'send pay>spot; glow spot green'],
    ['It boots from a golden image, ^ you know what survives a stop, ^ where it stands, and how to repair it.', 'send spot>start; glow start green', 'send start>stop; glow stop green', 'send stop>place; glow place green; @.8 send place>fix; @.8 glow fix green'],
    ['An interviewer asks: our EC2 bill is a hundred thousand dollars a month. Cut it. ^ Do it in this order. Turn off what nobody uses. Make the rest smaller. Move to Graviton. Use Spot. ^ And only then buy a Savings Plan. Otherwise you promise to pay for your waste, for three years.', '', 'big Off → smaller → Graviton → Spot', 'big …and only then a Savings Plan; mood * happy; confetti'],
  ],
  outro: 'One server is a good start. But one server is also one accident. Next, we take many.',
};
