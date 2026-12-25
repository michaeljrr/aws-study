export default {
  id: 'big-picture', title: 'The whole of AWS in one story', tag: 'One small shop grows up, and needs every piece', thumb: 'end',
  board: [['region', 'island', 'Regions'], ['iam', 'hat', 'IAM'], ['vpc', 'house', 'VPC'], ['compute', 'server', 'Compute'], ['store', 'bucket', 'Storage'], ['db', 'db', 'Databases'], ['scale', 'lb', 'Scaling'], ['edge', 'cdn', 'Edge'], ['msg', 'bus', 'Messages'], ['data', 'screen', 'Data and AI'], ['safe', 'dog', 'Security, ops'], ['cost', 'piggy', 'Cost']],
  intro: [
    ['AWS has more than two hundred services. Looking at the list is like standing in front of a mountain, in slippers.', ''],
    ['So forget the list. We follow one small shop, that sells cookies. It grows, it breaks, and each time, it needs one new piece.', 'pulse region; @.4 pulse compute; @.8 pulse db; @1.2 pulse msg; @1.6 pulse cost'],
    ['Twelve pieces. And at the end, you see the whole mountain from above.', 'pulse iam; @.5 pulse edge; @1 pulse safe'],
  ],
  chapters: [
    { t: 'Where does the shop stand?', piece: 'region', set: 'm user -5 0 Mia; r island 0 -0.6 Region; a building.blue 3.4 -1.8 Zone A; b building.pink 5.6 1.2 Zone B', show: 'm', sky: 'mint',
      beats: [
        ['Mia bakes cookies, and wants to sell them online. She does not buy a computer. She rents one. ^ First question: where? She chooses a Region, close to her customers.', 'note m cookies!', 'show r; good m>r'],
        ['A Region has several Availability Zones. Separate buildings, with their own power. ^ Mia learns the first rule: always use two. One building can burn.', 'show a b; link a-b green', 'mood a dead; boom a; mood b happy; big Always two zones'],
      ], won: 'Region and zones. The ground on which everything stands.' },
    { t: 'Who may come in?', piece: 'iam', set: 'm user -5 -1.4 Mia; t worker -5 2.4 Her app; h hat 0 0 Role; d door 4.6 0 AWS', show: 'm t d',
      beats: [
        ['Before she builds anything: who may do what? That is IAM. ^ And its first answer is always no.', 'bad m>d; bad t>d', 'big IAM: the default is NO'],
        ['People log in with MFA. Programs get no password. ^ They put on a role, like a hat. The keys inside change every hour. ^ Nothing to steal.', 'good m>d', 'show h; good h>t', 'good t>d; mood * happy'],
      ], won: 'IAM. It checks every single call.' },
    { t: 'Her own streets', piece: 'vpc', set: 'w globe -5.6 0 Internet; i door -2.4 0 Internet gateway; p lb 1 -1.8 Public subnet; a server 1 2.4 Private subnet; d db 5 2.4 Isolated subnet', show: 'w',
      beats: [
        ['Now she needs a private piece of land: a VPC. ^ With a public street, for things that customers touch. ^ A private one for the app, and an isolated one for the database.', '', 'show i p; good w>i>p', 'show a d; good p>a>d'],
        ['Each thing accepts only its neighbour. ^ Nobody from the internet can touch the database.', 'glow a green; glow d green', 'bad w>i>d; big Public · private · isolated'],
      ], won: 'VPC. Your streets, your walls.' },
    { t: 'Something has to work', piece: 'compute', set: 'e server -4.8 0 EC2; f ship 0 0 Containers; l lambda 4.8 0 Lambda', show: '',
      beats: [
        ['Who does the work? There are three kinds of helpers. ^ EC2: a whole computer. You can change everything, and you have to care for everything. ^ Containers, on Fargate: you bring the box, AWS brings the ship.', '', 'show e; note e full control', 'show f; note f bring your box'],
        ['And Lambda: only a small function. It wakes up, works, and sleeps again. ^ Mia takes a container for the shop, ^ and Lambda for the small things.', 'show l; note l only when needed', 'crown f', 'mood * happy'],
      ], won: 'Compute. A server, a box, or a function.' },
    { t: 'Where do things lie?', piece: 'store', set: 'b bucket -4.8 0 S3; d disk 0 0 EBS; f folder 4.8 0 EFS', show: '',
      beats: [
        ['The cookie photos need a home. ^ S3 is a bucket for files. Endless, cheap, and it nearly never loses anything. ^ EBS is a disk for one server. EFS is a folder for many.', '', 'show b; note b photos, backups', 'show d f; note d one server; note f many servers'],
        ['Photos go into S3. ^ And old invoices? They slowly get colder, and cheaper, until they sleep in Glacier.', 'good f>b #photo', 'mood b sleep; big Hot → cold → frozen'],
      ], won: 'Storage. A bucket, a disk, a folder.' },
    { t: 'Who remembers the orders?', piece: 'db', set: 'a server -5 0 Shop; r db -0.4 -1.8 RDS, Aurora; s db.blue 3 -1.8 Standby; n db.orange -0.4 2.4 DynamoDB; c cache 4.4 2.4 Cache', show: 'a',
      beats: [
        ['Orders have relations. Customer, cookie, address. That is a relational database: RDS, or Aurora. ^ With a twin in the second zone, that takes over, if something happens.', 'show r; good a>r', 'show s; good r>s; big Multi-AZ'],
        ['The shopping carts are simple: one key, one value, but millions of them. DynamoDB. ^ And the most popular cookie, that everybody looks at? It lies in a cache, in memory.', 'show n; good a>n', 'show c; good a>c; mood c happy'],
      ], won: 'Databases. Relations, keys, and a quick memory.' },
    { t: 'Suddenly famous', piece: 'scale', sky: 'dusk', set: 'u crowd -5.6 0 Everybody!; l lb -1.8 0 Load balancer; a server 2 -2 Server; b server.pink 5 -2 Server; c server.teal 2 2.4 Server; d server.yellow 5 2.4 Server', show: 'u l a',
      beats: [
        ['A film star posts a picture of Mia’s cookies. ^ Ten thousand people come. The one server cries.', '', 'flood u>l 20; flood l>a 20; mood a sad'],
        ['The load balancer gives the work to many. ^ And auto scaling hires new helpers, by itself. ^ At night, when all are asleep, it sends them home, and Mia pays less.', 'show b; good l>a; good l>b', 'show c d; good l>c; good l>d; mood a happy; big Auto Scaling', 'sky night; hide b c d; mood u sleep'],
      ], won: 'Scaling. Many small ones, and always the right number.' },
    { t: 'Orders from Japan', piece: 'edge', set: 'u user -5.4 0 Customer, Tokyo; r book -5.4 3.4 Route 53; e cdn -1 0 CloudFront; w wall 2 -2.4 WAF; s island 5 0 Mia’s Region', show: 'u s',
      beats: [
        ['Now somebody in Tokyo wants cookies. And the photos load so slowly. ^ Route 53 knows the way. ^ And CloudFront keeps copies, very close to the customer. A few milliseconds.', 'slow u>s; mood u sad', 'show r; send u>r', 'show e; good s>e #photo; good e>u #photo; mood u happy'],
        ['At the same door stands WAF, and throws out the bad guests.', 'show w; pulse w; big CloudFront + WAF'],
      ], won: 'The edge. Close to everybody, closed to some.' },
    { t: 'Do not wait for each other', piece: 'msg', set: 's shop -5.4 0 Shop; q queue -1.4 0 SQS; h horn 1.6 -2.2 SNS; a worker 6 -2.2 Baking; b truck 3.8 0.6 Shipping; c mail 6 3 Email', show: 's',
      beats: [
        ['On Christmas, everything breaks. The email service is slow, and because of that, the shop stands still. ^ The parts were holding hands. ^ Now Mia puts messages between them.', 'show c; slow s>c; mood s sad', 'mood s dead; boom s', 'mood s ok; show q; good s>q'],
        ['An order is paid! SNS shouts it once. ^ Baking, shipping and email hear it, each in its own time. ^ If one is broken, the others go on.', 'show h; good q>h', 'show a b; good h>a; good h>b; good h>c', 'mood c sleep; mood s happy; big Loose coupling'],
      ], won: 'Messages. The parts talk, but they do not hold hands.' },
    { t: 'What do they like?', piece: 'data', set: 'b bucket -5 0 All clicks in S3; a search -1.6 -1.8 Athena; d screen 2 -1.8 Dashboard; m user 5.4 0 Mia; i brain -0.4 2.4 Bedrock', show: 'b m',
      beats: [
        ['Which cookie sells best on rainy days? ^ All clicks go to S3. Athena asks the files, with SQL. ^ And a dashboard shows the answer. Cinnamon!', 'say m Hmm…', 'show a; good b>a', 'say m ; show d; good a>d>m; note d cinnamon!; mood m happy'],
        ['And customers ask questions, day and night. ^ A model in Bedrock answers them, with Mia’s own recipe book as the source.', 'show i', 'good b>i #book; good i>m; big Bedrock + your documents'],
      ], won: 'Data and AI. From clicks to answers.' },
    { t: 'Somebody is watching', piece: 'safe', sky: 'night', set: 's shop 0 -0.6 Cookie shop; k key -5 -1.6 KMS; g dog 5 -1.6 GuardDuty; t camera -5 2.4 CloudTrail; w bell 5 2.4 CloudWatch; v safe 0 3 Backups', show: 's',
      beats: [
        ['Mia is successful now. That also interests the wrong people. ^ KMS locks her data. CloudTrail writes down who did what. ^ GuardDuty barks, when something is strange.', 'mood s wow', 'show k t; good k>s; good t>s', 'show g; say g Woof!'],
        ['CloudWatch tells her how the shop feels, before the customers do. ^ And the backups lie in a safe, in another account. She has even tested them.', 'say g ; show w; good s>w', 'show v; good s>v; mood s happy'],
        ['Everything is written down as code. ^ So if the whole Region disappears, she can build it again somewhere else.', 'big Infrastructure as code', 'big Another Region, same recipe; sky day'],
      ], won: 'Security and operations. Lock it, watch it, repeat it.' },
    { t: 'The bill', piece: 'cost', set: 'm user -4.8 0 Mia; b bars 1 -0.4 3 Bill; p piggy 5.4 0 Savings', show: 'm b',
      beats: [
        ['At the end of the month, the bill comes. Ouch. ^ She turns off what nobody uses, makes big servers smaller, and lets Spot do the batch jobs.', 'names b Oct, Nov, Dec; bars b 9 0.2 0.2; barcolor b 0 red; mood m wow', 'bars b 9 5 0.2; barcolor b 1 yellow'],
        ['And only for the part that always runs, she buys a Savings Plan. ^ The piggy smiles.', 'bars b 9 5 3; barcolor b 2 green', 'show p; good b>p #coin; mood * happy'],
      ], won: 'Cost. Pay for what you need, and only for that.' },
  ],
  finale: [
    ['And now, step back. Look at the whole mountain. ^ Every service that you will ever meet belongs to one of these twelve pieces.', '', 'glow region green; glow iam green; glow vpc green; glow compute green; glow store green; glow db green; glow scale green; glow edge green; glow msg green; glow data green; glow safe green; glow cost green'],
    ['Follow one order. The customer comes over the edge, ^ into the streets of the VPC, ^ to a load balancer, and a small container.', 'send edge>vpc order!', 'send vpc>scale', 'send scale>compute'],
    ['It wears a role, ^ reads a photo, writes an order, ^ and leaves a message. ^ And the clicks become knowledge.', 'send iam>compute #hat', 'send compute>store; @.6 send compute>db', 'send compute>msg', 'send msg>data'],
    ['The guards watch, ^ the piggy counts, ^ and under all of it lies a Region, with two zones.', 'pulse safe', 'pulse cost', 'pulse region'],
    ['You see? It was never two hundred services. It was one story, with twelve questions. ^ Where? Who? How do they connect? Who works, who stores, who remembers? What if there are many, far away, or something breaks? ^ Ask these questions, and the services come to you.', '', 'big Not 200 services. 12 questions.', 'big ; mood * happy; confetti'],
  ],
  outro: 'And each question has its own video. Pick a tile, and let us go inside.',
};
