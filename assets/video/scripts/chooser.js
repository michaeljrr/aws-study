export default {
  id: 'chooser', title: 'Which service, when?', tag: 'Two questions, and the service finds you',
  board: [['compute', 'server', 'Compute'], ['storage', 'bucket', 'Storage'], ['db', 'db', 'Database'], ['msg', 'queue', 'Messages'], ['net', 'plug', 'Connections'], ['front', 'lb', 'Front door'], ['sec', 'dog', 'Security'], ['pairs', 'scale', 'Twins']],
  intro: [
    ['Lambda or Fargate? Queue or stream? People learn long tables for this. And then they forget them, in the lift to the interview.', ''],
    ['You do not need tables. You need the right two questions. We walk through eight crossings, and at each one, you turn left or right.', 'pulse compute; @.5 pulse db; @1 pulse msg; @1.5 pulse pairs'],
  ],
  chapters: [
    { t: 'Who does the work?', piece: 'compute', set: 'q user -5.8 0 Your job; l lambda 0.2 -2.4 Lambda; f ship 5 -2.4 ECS on Fargate; k ship.purple 5 1.5 EKS; e server 0.2 2.6 EC2', show: 'q',
      beats: [
        ['First question: is it a short job, that starts because something happens? ^ Then Lambda. ^ But if it is busy, all day and all night, a container is cheaper.', 'big Short, event-driven?', 'show l; good q>l', 'show f; good q>f; big Steady all day → container'],
        ['Does it run all the time? Then a container. ^ You use Kubernetes already? EKS. ^ If not: ECS, on Fargate.', 'big Always running?', 'show k; good q>k', 'glow f green'],
        ['And if you need the operating system, a graphics card, or a licence for a machine? ^ EC2. ^ Thousands of batch jobs? AWS Batch.', 'big OS, GPU, licence?', 'show e; good q>e', 'big Many batch jobs → AWS Batch'],
      ], won: 'Crossing one. Short: Lambda. Long: containers. Special: EC2.' },
    { t: 'Where does it lie?', piece: 'storage', set: 'q box -5.8 0 Your data; e disk -0.6 -2.4 EBS; i fire 4.6 -2.4 Instance store; f folder -0.6 1.5 EFS; x screen 4.6 1.5 FSx; s bucket 2 3.8 S3', show: 'q',
      beats: [
        ['Who opens the data? One server? ^ EBS, a disk. ^ Extremely fast, and it may be lost? Instance store.', 'big One server?', 'show e; good q>e', 'show i; good q>i'],
        ['Many servers, at the same time? ^ Linux: EFS. ^ Windows, or a supercomputer: FSx.', 'big Many servers?', 'show f; good q>f', 'show x; good q>x'],
        ['The whole world, over HTTP? ^ S3. ^ And how often is it read? Often: Standard. Unknown: Intelligent-Tiering. Hardly ever: Glacier.', 'big Over HTTP?', 'show s; good q>s', 'big Often · unknown · hardly ever'],
      ], won: 'Crossing two. One, many, or everybody.' },
    { t: 'Who remembers?', piece: 'db', set: 'q user -5.8 0 Your questions; r db -0.6 -2.4 RDS, Aurora; n db.orange 4.6 -2.4 DynamoDB; c cache -0.6 1.5 ElastiCache; a search 4.6 1.5 Athena; w db.red 2 3.8 Redshift', show: 'q', sky: 'mint',
      beats: [
        ['Tables with relations, joins, transactions? ^ RDS. More power, faster failover, more readers? Aurora.', 'big Relations?', 'show r; good q>r'],
        ['Always the same simple question: give me the thing with this key? ^ DynamoDB, at any size. ^ And faster than a millisecond: ElastiCache.', 'big Only by key?', 'show n; good q>n', 'show c; good q>c'],
        ['A question over a billion rows? ^ Sometimes: Athena. ^ All day long: Redshift.', 'big Billions of rows?', 'show a; good q>a', 'show w; good q>w'],
      ], won: 'Crossing three. Relations, keys, or reports.' },
    { t: 'How do they talk?', piece: 'msg', set: 'q mail -5.8 0 A message; s queue -0.6 -2.4 SQS; n horn 4.6 -2.4 SNS; e bus -0.6 1.5 EventBridge; k log 4.6 1.5 Kinesis; t steps 2 3.8 Step Functions', show: 'q',
      beats: [
        ['One worker must do a task? ^ SQS. In exact order? SQS FIFO.', 'big A task for one?', 'show s; good q>s'],
        ['Everybody must hear it? ^ SNS, with a queue for each listener. ^ Only some, by the content? Or it comes from AWS itself? EventBridge.', 'big News for all?', 'show n; good q>n', 'show e; good q>e'],
        ['Many events per second, in order, and read again? ^ Kinesis. ^ And a process with several steps, that must remember where it is? Step Functions.', 'big A river of events?', 'show k; good q>k', 'show t; good q>t'],
      ], won: 'Crossing four. Task, news, river, process.' },
    { t: 'How do they connect?', piece: 'net', set: 'q house -5.8 0 Your network; v lock -0.6 -2.4 VPN; d plug 4.6 -2.4 Direct Connect; p house.pink -0.6 1.5 Peering; t lb 4.6 1.5 Transit Gateway; l door 2 3.8 PrivateLink', show: 'q',
      beats: [
        ['From the office to AWS. Today, and cheap? ^ VPN. ^ Steady, and strong, and you can wait for weeks? Direct Connect.', 'big Office → AWS?', 'show v; good q>v', 'show d; good q>d'],
        ['From VPC to VPC. Two or three? ^ Peering. ^ Many? Transit Gateway.', 'big VPC → VPC?', 'show p; good q>p', 'show t; good q>t'],
        ['Only one single service, not the whole network? ^ PrivateLink. ^ And for S3 and DynamoDB, the free gateway endpoint.', 'big Only one service?', 'show l; good q>l', 'big S3, DynamoDB → gateway endpoint'],
      ], won: 'Crossing five. How far, how many, how much of it?' },
    { t: 'Who opens the door?', piece: 'front', set: 'q crowd -5.8 0 Visitors; a lb -0.6 -2.4 ALB; n bolt 4.6 -2.4 NLB; c cdn -0.6 1.5 CloudFront; g rocket 4.6 1.5 Global Accelerator; p gateway 2 3.8 API Gateway', show: 'q',
      beats: [
        ['HTTP, with paths and names? ^ Application load balancer. ^ TCP, UDP, or a fixed address? Network load balancer.', 'big HTTP rules?', 'show a; good q>a', 'show n; good q>n'],
        ['Users all over the world, and content that can be copied? ^ CloudFront. ^ Games, voice, two fixed addresses for the whole world? Global Accelerator.', 'big The whole world?', 'show c; good q>c', 'show g; good q>g'],
        ['And an API, with keys, limits, and Lambda behind it? ^ API Gateway.', 'big An API?', 'show p; good q>p'],
      ], won: 'Crossing six. Reads HTTP, or runs. Copies, or races.' },
    { t: 'Who is watching?', piece: 'sec', sky: 'dusk', set: 'q shield -5.8 0 Your worry; t camera -0.6 -2.4 CloudTrail; c photo 4.6 -2.4 Config; g dog -0.6 1.5 GuardDuty; i search 4.6 1.5 Inspector; m book 2 3.8 Macie', show: 'q',
      beats: [
        ['Who did it? ^ CloudTrail. ^ What did it look like before? Config.', 'big Who did it?', 'show t; good q>t', 'show c; good q>c; big What did it look like?'],
        ['Is somebody attacking me now? ^ GuardDuty. ^ Do I have holes? Inspector.', 'big An attack, now?', 'show g; good q>g', 'show i; good q>i; big Holes?'],
        ['Is there personal data in my buckets? ^ Macie. ^ And a password that changes by itself: Secrets Manager.', 'big Personal data?', 'show m; good q>m', 'big Rotating password → Secrets Manager'],
      ], won: 'Crossing seven. Who, what, now, holes, private.' },
    { t: 'The dangerous twins', piece: 'pairs', set: 'a shield -4.4 0 Security group; b wall 4.4 0 NACL', show: '',
      beats: [
        ['Some pairs are mixed up again and again. One line for each. ^ Security group: remembers, and only allows. NACL: forgets, and can say no.', '', 'show a b'],
        ['Multi-AZ: survive. ^ Read replica: read faster.', 'label a Multi-AZ; label b Read replica; note a survive', 'note b read faster'],
        ['Task role: your code. ^ Execution role: starting the container.', 'label a Task role; label b Execution role; note a your code', 'note b to start it'],
        ['Reserved concurrency: a fence. ^ Provisioned: always warm.', 'label a Reserved; label b Provisioned; note a a fence', 'note b always warm'],
        ['Savings Plan: a better price. ^ Capacity reservation: a guaranteed place.', 'label a Savings Plan; label b Capacity Reservation; note a price', 'note b a place'],
        ['DataSync: move it. ^ Storage Gateway: use it from both sides.', 'label a DataSync; label b Storage Gateway; note a move', 'note b use from both sides; mood * happy'],
      ], won: 'Crossing eight. The twins are not the same person.' },
  ],
  finale: [
    ['Look, how the crossings belong together. A visitor comes to the front door, ^ somebody does the work, ^ and remembers it.', 'glow front green; pulse front', 'send front>compute; glow compute green', 'send compute>db; glow db green; @.6 send compute>storage; @.6 glow storage green'],
    ['The parts talk, ^ they are connected, ^ and watched.', 'send compute>msg; glow msg green', 'glow net green; pulse net', 'glow sec green; pulse sec'],
    ['And did you notice something? The questions were always the same. ^ How many? How often? How fast? Who needs it? And how much work do I want? ^ If two services fit, take the one with less work, and say why.', '', 'big How many · how often · how fast · who?', 'big Both fit? Take the one with less work'],
    ['Try it yourself, on the page: which service, when. ^ Close your eyes, say the answer, and then click.', 'glow pairs green; pulse pairs', 'mood * happy; confetti'],
  ],
  outro: 'Never learn tables again. Just ask.',
};
