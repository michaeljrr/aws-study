export default {
  id: 'designs-live', title: 'Four designs: chat, events, video, SaaS', tag: 'Open lines, rivers, films, and many tenants',
  board: [['chat', 'mail', 'Chat'], ['chat2', 'crowd', '…large groups'], ['iot', 'log', 'Device events'], ['iot2', 'clock', '…fast and slow'], ['video', 'video', 'Video'], ['video2', 'coin', '…the network'], ['saas', 'building', 'SaaS'], ['saas2', 'lock', '…the wall']],
  intro: [
    ['Some systems never stop talking. A chat. Fifty thousand machines. A film, on a million phones.', ''],
    ['Four more designs, two pieces for each. The picture, and then the hard part.', 'pulse chat; @.5 pulse iot; @1 pulse video; @1.5 pulse saas'],
  ],
  chapters: [
    { t: 'Design 5: a chat', piece: 'chat', set: 'a phone -5.6 -1.8 Mia; b phone.pink -5.6 2.4 Ben; g gateway -1.4 0 WebSocket API; l lambda 2 0 Lambda; m db.orange 5.4 -1.8 Messages; c db.blue 5.4 2.4 Connections', show: 'a b',
      beats: [
        ['With a normal request, the phone asks, and the server answers. ^ But in a chat, the server must speak first: Ben, you have a message! ^ So the line stays open. That is a WebSocket.', '', 'mood b sleep', 'show g; link a-g,b-g green; mood b ok; big WebSocket: the line stays open'],
        ['When a phone connects, we save who is on which line. ^ Mia writes. The message is stored, ^ we look up Ben’s line, and push.', 'show l c; good g>l>c; note c Ben = line 7', 'show m; good a>g>l>m Hi!', 'good c>l; good l>g>b Hi!; mood b happy'],
        ['The table: the chat is the partition key, the time is the sort key. ^ The last fifty messages are one single query. ^ And the time comes from the server. Never from the phone. Its clock may be wrong.', 'big CHAT#7 + time', 'pulse m; big Last 50 messages = one query', 'mood a wow; big Time from the server'],
      ], won: 'Piece one. An open line, and a table sorted by time.' },
    { t: 'Large groups, and closed phones', piece: 'chat2', set: 's server -5 0 One message; q queue -1.4 0 Queue; w worker 2 0 Workers; u crowd 5.6 0 10,000 members; p phone 2 3.4 Offline phone', show: 's u', sky: 'dusk',
      beats: [
        ['Mia writes into a group with ten thousand people. ^ One message in, ten thousand out. ^ Do it in the background, with a queue and workers.', '', 'flood s>u 24; mood s sad; big 1 in, 10,000 out', 'show q w; mood s happy; good s>q>w; flood w>u 16'],
        ['And for really giant groups, turn it around. ^ Do not push. Let the phones ask, when somebody opens the app.', 'big Giant group?', 'send u>w news?; big Let the clients pull'],
        ['Ben is offline? First save, then a push message to his phone. ^ When he opens the app, it says: give me everything after message 512. ^ Nothing is lost.', 'show p; mood p sleep; good w>p', 'note p after 512?; mood p ok', 'mood p happy; big "Everything after message X"'],
      ], won: 'Piece two. Fan out in the background, and always save first.' },
    { t: 'Design 6: events from devices', piece: 'iot', set: 'a camera -6 -1.8 Device; b truck -6 2.2 Device; i door -2.6 0 IoT Core; k log 0.8 0 Kinesis; f gear 4.6 -2 Flink; s bucket 4.6 2.4 S3', show: 'a b',
      beats: [
        ['Fifty thousand events per second, from machines. One kilobyte each. ^ That is fifty megabytes per second. One shard takes one. So, fifty shards. Say it out loud, that is the calculation they want.', 'mood a happy; mood b happy', 'big 50,000 × 1 KB = 50 MB/s = 50 shards'],
        ['The devices speak to IoT Core, each with its own certificate. ^ A rule sends everything into Kinesis. ^ The partition key is the device. So the order is right for each device, and no shard is hot.', 'show i; good a>i #key; good b>i #key', 'show k; good i>k', 'big Partition key = device ID'],
        ['And from there, two ways. ^ We look at them now.', 'show f s; good k>f; good k>s', 'mood * happy'],
      ], won: 'Piece three. Calculate the shards, and use the device as the key.' },
    { t: 'The fast way and the slow way', piece: 'iot2', set: 'k log -5 0 Kinesis; f gear -1 -2.2 Flink; b bell 3.6 -2.2 Alarm; t truck -1 2.4 Firehose; s bucket 2.4 2.4 S3, Parquet; q search 5.8 2.4 Athena', show: 'k',
      beats: [
        ['The fast way: Flink looks into a window of time. Five errors in one minute? ^ Then the alarm rings. A few seconds after the problem.', 'show f; good k>f', 'show b; good f>b; mood b angry; big Fast path: seconds'],
        ['The slow way: Firehose puts everything as Parquet into S3. ^ And tomorrow, or next year, you ask Athena.', 'show t s; good k>t>s', 'show q; good s>q; big Slow path: cheap, forever'],
        ['The trap: late events. A device was in a tunnel, and sends its data ten minutes later. ^ So always use the time of the event, ^ and never the time of its arrival.', 'slow k>f 10 min late', 'big Event time', 'big …not arrival time; mood * happy'],
      ], won: 'Piece four. Fast for alarms, slow for questions.' },
    { t: 'Design 7: video on demand', piece: 'video', sky: 'mint', set: 'u video -5.8 0 Upload; b bucket -2.6 0 S3; m gear 0.8 0 MediaConvert; p box 4.2 -2.2 1080p; q box.pink 6 0 720p; r box.yellow 4.2 2.4 360p', show: 'u b',
      beats: [
        ['Somebody uploads a film. ^ One file is not enough. The television wants it large, the phone in the train wants it small. ^ MediaConvert makes several qualities.', 'good u>b #video', '', 'show m; good b>m; show p q r; good m>p; good m>q; good m>r'],
        ['And it cuts each one into small pieces, a few seconds long. This is called HLS. ^ The network gets worse? The player simply takes the next piece in a smaller size. ^ That is why the picture sometimes becomes ugly, but does not stop.', 'big HLS: pieces of a few seconds', 'glow r yellow; glow p off', 'mood * happy; big The player chooses the quality'],
        ['Step Functions leads the work. ^ And live, not stored? Then MediaLive, or the simple service, IVS.', 'big Step Functions: the conductor', 'big Live → MediaLive or IVS'],
      ], won: 'Piece five. Many qualities, in small pieces.' },
    { t: 'The network is the price', piece: 'video2', set: 's bucket -5 0 S3; c cdn 0 0 CloudFront; u crowd 5 0 Viewers; k key 0 3.4 Signed cookie; b bars -5 3.8 2 Cost', show: 's u',
      beats: [
        ['What costs the most, with video? Not the servers. ^ One hour in good quality is three gigabytes. A million hours are three petabytes. ^ The network is the price!', '', 'big 1 M hours × 3 GB = 3 PB', 'flood s>u 20; big The network is the price'],
        ['So CloudFront must have nearly everything in its cache. ^ Compress well. And at this size, you talk to AWS about a special price.', 'show c; good s>c; flood c>u 20; big A high hit ratio', 'big Compression + contract price'],
        ['Is it paid? Then a signed cookie, that opens all the small pieces. ^ A signed URL would be needed for each piece. ^ And film studios want DRM.', 'show k; good k>u; mood u happy; big Many files → signed cookie', 'big Not one URL for each piece', 'big Film studios → DRM'],
      ], won: 'Piece six. Cache, compress, and one cookie for all.' },
    { t: 'Design 8: one app, many companies', piece: 'saas', set: 'a building.blue -5 -0.8 Silo; b building.pink 0 -0.8 Pool; c building.yellow 5 -0.8 Bridge', show: '',
      beats: [
        ['You sell your software to many companies. How do they live together? ^ Silo: each has its own house. A strong wall, but expensive, and many houses to clean.', '', 'show a; note a own account or database; big Silo: strong, expensive'],
        ['Pool: everybody lives in one house. ^ Cheap, one deployment. But one mistake, and a company sees the data of another.', 'show b; note b everything shared', 'mood b wow; big Pool: cheap, dangerous'],
        ['Bridge: one app, but each has its own database. The middle way. ^ And in real life, a mix. The small customers in the pool, and the bank in its own silo.', 'show c; note c shared app, own database', 'big Small: pool · Bank: silo; mood * happy'],
      ], won: 'Piece seven. Silo, pool, or bridge.' },
    { t: 'The wall between tenants', piece: 'saas2', sky: 'night', set: 'v bug -5.6 0 Tenant B; g gateway -2 0 API; l lambda 1.6 0 App; d db.orange 5.4 0 Shared table; t ticket -2 3.4 Signed token', show: 'v g l d',
      beats: [
        ['Company B sends a request. And it writes: I am company A! ^ If you believe this, it is over.', 'send v>g I am A!', 'send g>l>d; mood d dead; boom d; big Never trust the request'],
        ['The tenant ID comes only from the signed token, that you made yourself. ^ And a second lock, at the data. DynamoDB gives only the rows whose key starts with this tenant. ^ Even if the code has a bug, the wall holds.', 'mood d ok; show t; good t>g tenant = B', 'glow d green; big IAM: dynamodb:LeadingKeys', 'bad l>d A; mood d happy; big Two locks'],
        ['And the noisy neighbour, who takes all the power? ^ Limits for each customer, and fair queues.', 'flood v>g 20; mood g angry', 'big Usage plans + SQS fair queues; mood g happy; sky day'],
      ], won: 'Piece eight. The token decides, and the data checks again.' },
  ],
  finale: [
    ['Again, look at what they have in common. Keep the line open, only if the server must speak first. ^ Big fan-outs go into the background.', 'glow chat green; pulse chat', 'glow chat2 green; pulse chat2'],
    ['Calculate, before you draw. ^ One fast way, and one cheap way.', 'glow iot green; pulse iot', 'glow iot2 green; pulse iot2'],
    ['Know what really costs money. ^ With video, it is the network.', 'glow video green; pulse video', 'glow video2 green; pulse video2'],
    ['And never believe a request, who it says it is. ^ You now have eight designs in your pocket. No interviewer will ask exactly these. ^ But nearly every question is made of the same pieces. You only have to put them together in a new way.', 'glow saas green; glow saas2 green; pulse saas2', 'big 8 designs, the same pieces', 'mood * happy; confetti'],
  ],
  outro: 'The puzzle pieces are yours now. Build something.',
};
