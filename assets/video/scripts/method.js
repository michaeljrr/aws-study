export default {
  id: 'method', title: 'How to answer AWS questions', tag: 'You need a method, not two hundred services',
  board: [['word', 'search', 'The key word'], ['remove', 'trash', 'Strike out'], ['ask', 'user', '1. Ask'], ['count', 'scale', '2. Calculate'], ['draw', 'laptop', '3. Draw simply'], ['deep', 'gear', '4. Go deep'], ['judge', 'star', '5. Judge'], ['say', 'medal', 'The sentence'], ['bad', 'ghost', 'Mistakes']],
  intro: [
    ['Two people sit in the same interview. One knows a hundred services, and fails. The other one knows forty, and gets the job. Why?', ''],
    ['The second one had a method. Here it is, in nine pieces. The first two are for exams, the rest is for interviews.', 'pulse word; @.5 pulse ask; @1 pulse say'],
  ],
  chapters: [
    { t: 'Find the one word', piece: 'word', set: 'q doc -4.6 0 Question; s search -0.4 0 Key word; g grid 4 -0.4 6x1x4.4', show: 'q',
      beats: [
        ['An exam question is long. But one word in it decides everything. Find this word first.', 'show s; good q>s'],
        ['Least operational overhead? Something managed, something serverless. ^ Most cost-effective? The cheapest that still does the job. ^ Decouple? A queue.', 'show g; row g 0 .blue Least overhead → serverless', 'row g 1 .green Cost → cheapest that works', 'row g 2 .orange Decouple → SQS'],
        ['Real time: Kinesis. Near real time: Firehose. ^ Quickly: a VPN, not Direct Connect. ^ And: without changing the application? The compatible service.', 'row g 3 .purple Near real time → Firehose', 'row g 4 .teal Quickly → VPN', 'row g 5 .pink No app changes → compatible'],
      ], won: 'Piece one. One word decides.' },
    { t: 'Strike out the wrong ones', piece: 'remove', set: 'g grid -1 -0.4 4x1x6 ; t trash 5 0.4 Out', show: 'g',
      beats: [
        ['You do not have to find the right answer. You have to remove three wrong ones. ^ First, what cannot work at all. Reading from a Multi-AZ standby, for example.', 'row g 0 A: read from the standby; row g 1 B: a script on EC2; row g 2 C: read replica; row g 3 D: bigger instance', 'show t; tint g 0,0 red; send g>t A'],
        ['Then, what is too much work. ^ Write a script on EC2, that… no. Almost always wrong.', '', 'tint g 1,0 red; send g>t B'],
        ['Two are left. Read the last sentence of the question again. Cost, speed, or least work? ^ Now it is easy. ^ And never leave a question empty. Wrong answers cost nothing.', 'tint g 2,0 yellow; tint g 3,0 yellow', 'tint g 3,0 red; tint g 2,0 green', 'big Never leave one empty; confetti'],
      ], won: 'Piece two. Impossible out, complicated out, then compare.' },
    { t: 'Step 1: ask', piece: 'ask', sky: 'mint', set: 'i user.purple -4.8 0 Interviewer; y user 4.8 0 You; g grid 0 -1 4x1x4', show: 'i y',
      beats: [
        ['Interview. Design me a photo app, they say. ^ The weak candidate starts to draw. ^ You smile, and ask.', 'say i Design a photo app!', 'big Do not draw yet', 'say i ; big ; say y May I ask something?; mood y happy'],
        ['How many users? More reading, or more writing? ^ How long may it be down, and how much data may be lost? ^ What about money, and what exists already?', 'say y ; show g; row g 0 .blue How many? Read or write?', 'row g 1 .orange RTO? RPO?', 'row g 2 .green Budget? Team?; row g 3 .purple Existing systems?'],
        ['Five minutes. It feels long. But it shows that you have done this before.', 'mood i happy; big 5 minutes of questions'],
      ], won: 'Piece three. Ask first. It looks senior, because it is.' },
    { t: 'Step 2: calculate', piece: 'count', set: 'u crowd -4.8 0 10 million users; b bars 2.8 0 3 Requests per second', show: 'u',
      beats: [
        ['Now a small calculation. Remember one number: a day has about a hundred thousand seconds.', 'big 1 day ≈ 100,000 seconds'],
        ['Ten million users, with ten requests a day. That is a hundred million requests. ^ Divided by a hundred thousand: one thousand per second. ^ In the evening, five times more.', 'big 10 M × 10 = 100 M a day', 'show b; names b quiet, average, peak; bars b 0.4 2 0.2; big ÷ 100,000 = 1,000 /s', 'bars b 0.4 2 10; barcolor b 2 red; big Peak × 5 = 5,000 /s'],
        ['And a million requests a day? It sounds huge. ^ It is twelve per second. One small server laughs about that. ^ Numbers save you from building a rocket for a bicycle trip.', 'big 1 million a day…', 'big …is only 12 per second', 'mood u happy'],
      ], won: 'Piece four. Numbers, before boxes.' },
    { t: 'Step 3: the simple version', piece: 'draw', set: 'u user -6 0 User; c cdn -3.6 0 CDN; l lb -1.2 0 Load balancer; a server 1.4 0 App; d db 4 0 Database; s bucket 6.4 0 S3', show: 'u',
      beats: [
        ['Draw the simplest thing that works. ^ User, content network, load balancer. ^ App, database, and a bucket for files.', '', 'show c l; good u>c>l', 'show a d s; good l>a>d; good a>s'],
        ['Say one reason for each box. Not more. ^ CloudFront, because photos are read often. ^ PostgreSQL, because the data has relations.', 'pulse c', 'say c Photos!', 'say c ; pulse d; note d relations'],
        ['It is not perfect. That is fine. ^ Now you have something, that both of you can point at.', 'big Simple first', 'mood * happy'],
      ], won: 'Piece five. A simple picture, and a reason for each box.' },
    { t: 'Step 4: go deep', piece: 'deep', sky: 'dusk', set: 'a server -4.4 0 App; d db 0 0 Database; z fire 4.4 -1.4 What fails?; t crowd 4.4 2.6 10× load?', show: 'a d',
      beats: [
        ['This is the main part. Take the most difficult box, and look inside. ^ Ask these questions to every box. What happens when it fails?', 'pulse d; size d 1.3', 'show z; mood d dead; boom d; big What if it fails?'],
        ['What happens with ten times more load? Which part breaks first? ^ What if the same request comes twice?', 'mood d ok; show t; flood t>d 16; big What with 10× load?', 'send a>d 42; @.5 send a>d 42; big What if it comes twice?'],
        ['Who can access it? How do I notice a problem? ^ And how do I go back, after a bad release?', 'big Who has access? How do I notice?', 'big How do I go back?; mood * happy'],
      ], won: 'Piece six. Six questions to every box.' },
    { t: 'Step 5: judge yourself', piece: 'judge', set: 'p piggy -4.8 0 Cost; l lock -1.6 0 Security; b bell 1.6 0 Monitoring; f flag 4.8 0 Later', show: '',
      beats: [
        ['Five minutes left. Do not add another service. ^ Judge your own design. What does it cost? Is it safe? How do we see problems?', '', 'show p l b'],
        ['And then: with more time, I would… ^ This sentence is a gift. You show that you see the holes, and you decide which one to close first.', 'show f', 'big "With more time, I would…"; mood * happy'],
      ], won: 'Piece seven. Be your own critic.' },
    { t: 'The sentence that wins', piece: 'say', set: 'x db.orange -4 0 X: DynamoDB; y db 4 0 Y: PostgreSQL; s scale 0 2.4 Trade-off', show: '',
      beats: [
        ['Now the most valuable sentence of this video. ^ I would use X, because we need this. ^ The alternative is Y. That would be better, if something was different.', '', 'show x; big I would use X, because…', 'show y; big Y would be better, if…'],
        ['And the price of X is: this disadvantage.', 'show s; big The price of X is…'],
        ['An example. I would use DynamoDB, because we read only by user, and growth is uneven. ^ PostgreSQL would be better, if the business wants free reports. ^ The price is, that each new question needs planning.', 'note x by user, uneven growth; big ', 'note y free reports', 'note s new questions need planning'],
        ['There is no perfect answer. ^ They want to hear that you see both sides.', '', 'big See both sides; mood * happy'],
      ], won: 'Piece eight. X because, Y if, and the price.' },
    { t: 'Ghosts to avoid', piece: 'bad', sky: 'night', set: 'a ghost -5.4 -0.6 "Kubernetes!"; b ghost.pink -1.8 -0.6 Names only; c ghost.blue 1.8 -0.6 Too big; d ghost.yellow 5.4 -0.6 Invented', show: '',
      beats: [
        ['Four ghosts haunt every interview room. ^ I would use Kubernetes! Before asking a single question. ^ Second: naming services, without a reason.', '', 'show a', 'show b'],
        ['Third: three Regions and forty microservices. For a website with a hundred visitors.', 'show c; mood c wow'],
        ['And the worst one: inventing an answer. ^ Much better: I do not know this limit. I would look it up, and test it. ^ Honest people are easier to work with. Interviewers know that.', 'show d', 'big "I don’t know. I would check it."', 'boom d; mood * happy; sky day'],
      ], won: 'Piece nine. No ghosts, please.' },
  ],
  finale: [
    ['In the exam: find the word, ^ and strike out the rest.', 'glow word green; pulse word', 'send word>remove; glow remove green'],
    ['In the interview: ask, ^ calculate, ^ and draw it simply.', 'glow ask green; pulse ask', 'send ask>count; glow count green', 'send count>draw; glow draw green'],
    ['Go deep, ^ judge yourself, ^ and say the sentence.', 'send draw>deep; glow deep green', 'send deep>judge; glow judge green', 'send judge>say; glow say green'],
    ['Practise it like this. Take any design, cover the solution, and set a clock to forty minutes. ^ Speak out loud, even if your cat looks at you strangely. ^ After five times, the method runs by itself. And your head is free, for thinking.', '', 'big 40 minutes, out loud, 5 times', 'glow bad green; mood * happy; confetti'],
  ],
  outro: 'You have the method. Now we fill it with services, one tile after the other.',
};
