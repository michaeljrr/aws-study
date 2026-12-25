export default {
  id: 'designs-web', title: 'Four designs: web, links, images, sale', tag: 'Draw them yourself, then compare',
  board: [['web', 'laptop', 'Web app'], ['webbad', 'fire', '…when it breaks'], ['url', 'pin', 'Short links'], ['urlfast', 'bolt', '…and fast'], ['img', 'photo', 'Images'], ['imgq', 'queue', '…why a queue'], ['sale', 'ticket', 'Flash sale'], ['sale2', 'clock', '…fair and safe']],
  intro: [
    ['Please go to the whiteboard. Five words, and your heart beats faster.', ''],
    ['We draw four designs together, that come up again and again. Each has two pieces. First the picture, then the hard part.', 'pulse web; @.5 pulse url; @1 pulse img; @1.5 pulse sale'],
  ],
  chapters: [
    { t: 'Design 1: a web app that must not go down', piece: 'web', set: 'u user -6 0 Users; c cdn -3.4 0 CloudFront, WAF; l lb -0.6 0 ALB; a server 2.2 -2 App, zone A; b server.pink 2.2 2.4 App, zone B; k cache 5.4 -2.2 Cache; d db 5.4 1.8 Aurora', show: 'u',
      beats: [
        ['We ask first: how many users, where, and how long may it be down? ^ Then we draw. CloudFront in front, with a firewall. ^ An application load balancer.', 'say u How long down?', 'say u ; show c; good u>c', 'show l; good c>l'],
        ['The app, in two zones. The servers remember nothing. ^ Sessions lie in the cache, ^ and data in Aurora, with a second copy.', 'show a b; good l>a; good l>b', 'show k; good a>k', 'show d; good a>d; good b>d'],
        ['Now say why. Any server can die, and nobody notices. ^ Only CloudFront is public. Everything else is in private streets.', 'mood a dead; boom a; good l>b>d', 'mood a ok; glow c yellow; big Only the front is public'],
      ], won: 'Piece one. Stateless servers, two zones, one public door.' },
    { t: 'What breaks first?', piece: 'webbad', set: 'd db -4.6 0 Database; s steps 0 0 Order of help; r island 4.8 0 Second Region', show: 'd', sky: 'dusk',
      beats: [
        ['The interviewer smiles. Ten times more users. What breaks first? ^ The database. It is nearly always the database. ^ You help it in this order. Indexes, cache, read replicas, and then a bigger writer.', '', 'mood d sad; shake; big The database', 'show s; big Indexes → cache → replicas → bigger'],
        ['And if the whole Region fails? ^ Aurora global database, a warm standby, and Route 53 moves the users. ^ Say what it costs. Perhaps nobody wants to pay for it. That is fine, too.', 'mood d dead; boom d', 'show r; good d>r; mood r happy; big Global Database + warm standby', 'big …and say the price'],
        ['And for a small company? ^ Two small containers, and one RDS with Multi-AZ. Done. ^ To make a design smaller is also a skill.', 'mood d ok; hide r', 'big Small: 2 × Fargate + RDS Multi-AZ', 'mood * happy'],
      ], won: 'Piece two. Know the weakest box, and the small version.' },
    { t: 'Design 2: a URL shortener', piece: 'url', set: 'u user -5.6 0 User; g gateway -2 0 API; l lambda 1.6 0 Lambda; d db.orange 5.4 0 DynamoDB', show: 'u',
      beats: [
        ['A long link becomes a short one. How big is it? ^ A hundred million new links a month. That sounds like a lot. ^ It is only forty per second. And four thousand reads. Small!', '', 'big 100 M per month', 'big ≈ 40 writes, 4,000 reads per second'],
        ['The picture is simple. API, Lambda, DynamoDB. ^ One key, one read. That is exactly what DynamoDB loves.', 'show g l d; good u>g>l>d', 'note d code → long URL; mood d happy'],
        ['And the code itself? Seven characters, from sixty-two letters and digits. ^ That gives three and a half trillion links. ^ Choose it by chance, and write it only if it does not exist yet. If it is taken, try again.', 'big aX3k9Qz', 'big 62⁷ ≈ 3.5 trillion', 'good l>d if new; big Random + conditional write'],
        ['Why not simply count: one, two, three? ^ Because then, everybody can guess the links of the others.', 'big Why not 1, 2, 3 …?', 'mood u wow; big Guessable!'],
      ], won: 'Piece three. Small numbers, one key, a random code.' },
    { t: '301 or 302?', piece: 'urlfast', set: 'u crowd -5.6 0 Clicks; c cdn -1.6 0 CloudFront; l lambda 2.4 -1.8 Redirect; f truck 2.4 2.4 Firehose; s bucket 5.8 2.4 Statistics', show: 'u l',
      beats: [
        ['The browser gets an answer: go there. But with which number? ^ {301|three oh one}: moved forever. The browser remembers it, and never asks you again. Fast! But you see no more clicks. ^ {302|three oh two}: only for now. Each click comes to you, and you can count it.', 'good u>l', 'big 301: fast, no statistics', 'big 302: every click is counted'],
        ['One link is in the news. A million clicks. ^ CloudFront keeps the redirect, close to the people.', 'flood u>l 24; mood l sad', 'show c; flood u>c 24; mood l happy'],
        ['And the statistics? Never write them during the redirect. The user would wait for you. ^ Throw them onto a delivery van, and count them later.', 'slow l>u; big Do not make the user wait', 'show f s; good l>f>s; big Firehose → S3 → Athena'],
      ], won: 'Piece four. Redirect now, count later.' },
    { t: 'Design 3: image processing', piece: 'img', sky: 'mint', set: 'u phone -5.8 0 User; a gateway -2.4 -2.2 API; b bucket -2.4 2.2 S3; q queue 1 2.2 SQS; w lambda 4.4 2.2 Worker; d db.orange 4.4 -2.2 Status', show: 'u a',
      beats: [
        ['Users upload photos, and want small versions of them. ^ The beginner sends the photo through the servers. They get fat and slow. ^ Better: the API gives out a ticket, a presigned URL. The photo goes straight to S3.', '', 'send u>a #photo; mood a sad', 'good a>u #ticket; show b; @.8 good u>b #photo; mood a happy'],
        ['A new file is there. A message goes into the queue. ^ A worker takes it, makes the small pictures, ^ and writes: done.', 'show q; good b>q', 'show w; good q>w; good w>b', 'show d; good w>d done'],
        ['And how does the user know? ^ The app asks for the status. Or you push it, over a WebSocket.', 'mood u wow', 'good a>u done!; mood u happy; big Poll, or push'],
      ], won: 'Piece five. A ticket, a bucket, a queue, a worker.' },
    { t: 'Why a queue?', piece: 'imgq', set: 'b bucket -5 0 S3; q queue -1 0 SQS; w lambda 3 -1.8 Worker; d trash 3 2.4 Dead letters; s bug 6 0 Bad file', show: 'b w',
      beats: [
        ['S3 could call Lambda directly. Why do we put a queue between them? This is the real question. ^ Because of peaks: the queue waits, and you choose the speed. ^ Because of errors: it tries again, and bad files go to one side.', 'good b>w', 'show q; flood b>q 20; send q>w; @.8 send q>w', 'show d; bad q>d; big Peaks · retries · dead letters'],
        ['The same event comes twice? ^ The result has the same name. It is simply written again. No harm. ^ You see? Idempotent, without any extra work.', 'send q>w; @.6 send q>w', 'big Same name = harmless', 'mood w happy'],
        ['And strangers upload files. ^ So check the type and the size, and scan for malware, before anybody opens them.', 'show s; bad s>w', 'big Check type, size, malware; mood s sad'],
      ], won: 'Piece six. A queue gives you time, and a second chance.' },
    { t: 'Design 4: the flash sale', piece: 'sale', sky: 'storm', set: 'u crowd -5.6 0 100,000 buyers; a server -1.4 0 Orders; d db.orange 3 0 Stock: 1,000; x grid 6.2 -1 5x1x1.3', show: 'u a d',
      beats: [
        ['A hundred thousand people want one thousand shoes. At the same second. ^ The one big rule: never sell a pair twice.', 'flood u>a 24', 'big Never sell twice'],
        ['Do not read the number, think, and then write. ^ In between, somebody else was faster. ^ One single, atomic write: minus one, but only if there is still one.', 'send d>a 1 left?; @1 send a>d −1', 'mood d sad; big Read, then write = too slow', 'good a>d stock − 1, if ≥ 1; mood d happy; big One conditional write'],
        ['But everybody writes to the same row. That row gets hot. ^ So split it. Ten rows, with a hundred shoes each. ^ Each buyer gets a row by chance.', 'mood d dead; boom d; big Hot key', 'mood d ok; show x; row x 0 100; row x 1 100; row x 2 100; row x 3 100; row x 4 …', 'good a>d; big Split the stock: 10 × 100'],
      ], won: 'Piece seven. One atomic write, on ten rows.' },
    { t: 'Fair and safe', piece: 'sale2', set: 'u user -5.4 0 Mia; r ticket -1.4 0 Reserved, 10 min; p coin 2.6 0 Payment; b bot -5.4 3.4 Bots; w wall -1.4 3.4 WAF', show: 'u r',
      beats: [
        ['Mia has a pair in her basket. But paying takes time. ^ So first reserve, then pay. After ten minutes, the pair goes back. ^ Check the time in your code. The automatic TTL of DynamoDB can come much too late.', 'good u>r', 'big Reserve first, then pay', 'mood r wow; big Do not trust TTL for this'],
        ['She clicks pay two times. ^ An idempotency key makes sure that she pays once.', 'show p; send r>p; @.5 send r>p', 'big Idempotency key; mood u happy'],
        ['And the bots? They are faster than all people. ^ A login, rate limits, and bot control in the firewall.', 'show b; bad b>r', 'show w; bad b>w; mood b sad; big WAF Bot Control'],
        ['Before the day: scheduled scaling, higher quotas, a waiting room, and a load test. ^ A flash sale is won the week before.', 'big Scaling · quotas · waiting room · test', 'mood * happy; sky day'],
      ], won: 'Piece eight. Reserve, pay once, and stop the bots.' },
  ],
  finale: [
    ['Four designs, and the same small ideas in all of them. ^ Remember nothing in the servers.', '', 'glow web green; glow webbad green; pulse web'],
    ['Find the one key, and a simple write. ^ Do not let the user wait for your statistics.', 'glow url green; pulse url', 'glow urlfast green; pulse urlfast'],
    ['Files go straight to S3, ^ and a queue stands before all slow work.', 'glow img green; pulse img', 'glow imgq green; pulse imgq'],
    ['And let the database decide who was first. ^ Now you. Take a sheet of paper, and draw one of them, without looking. ^ Speak while you draw. And at each box, ask: what if this one dies?', 'glow sale green; glow sale2 green; pulse sale; pulse sale2', 'big Now draw it yourself', 'big "What if this one dies?"; mood * happy; confetti'],
  ],
  outro: 'Four down, four to go. In the next one, things get live.',
};
