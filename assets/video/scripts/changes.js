export default {
  id: 'changes', title: 'What changed in 2025 and 2026', tag: 'Why your old course is wrong, and the exam is late',
  board: [['how', 'clock', 'Two clocks'], ['limits', 'scale', 'Limits'], ['zones', 'house', 'Beyond one zone'], ['fresh', 'star', 'New helpers'], ['closed', 'door', 'Closed doors'], ['gone', 'trash', 'Gone'], ['names', 'ticket', 'New names'], ['money', 'piggy', 'Money']],
  intro: [
    ['You learn from a good course. It says: Lambda can run for fifteen minutes. You say it in the interview, and the other person frowns.', ''],
    ['AWS changes every week. Eight pieces bring you to the end of 2026. And they tell you when the old answer is still the right one.', 'pulse how; @.6 pulse limits; @1.2 pulse closed'],
  ],
  chapters: [
    { t: 'Two clocks', piece: 'how', set: 'a clock -4 0 Real AWS; b clock.gray 4 0 The exam; u user 0 3 You', show: '*',
      beats: [
        ['There are two clocks. The real one runs fast. ^ The one of the exam is slow. Its questions follow after months, sometimes years.', 'pulse a', 'mood b sleep; big Exam questions follow slowly'],
        ['So in an interview, use the new fact. And add: this changed recently, before, it was different. ^ That sounds like somebody who really works with it.', 'glow a green; say u It changed recently…', 'mood u happy'],
        ['In the exam, look for the answer that is right with both numbers. ^ If there is none, take the classic one.', 'say u ; glow b yellow; big Right under both rules?', 'big If not → the classic answer'],
      ], won: 'Piece one. Interview: new. Exam: both, or classic.' },
    { t: 'Bigger, longer, faster', piece: 'limits', set: 'g grid 0 -0.6 7x3x3.6', show: 'g',
      beats: [
        ['The famous limits. Lambda: from fifteen minutes to thirty. ^ An S3 object: from five terabytes to about fifty. ^ An SQS message: from 256 kilobytes to one megabyte.', 'row g 0 .purple Limit, Old, New; row g 1 Lambda time, 15 min, 30 min', 'row g 2 S3 object, 5 TB, ~50 TB', 'row g 3 SQS message, 256 KB, 1 MiB'],
        ['S3 reads per prefix: from 5,500 to eleven thousand per second. ^ A gp3 disk: from sixteen thousand operations to eighty thousand. ^ And Aurora, from 128 to 256 terabytes.', 'row g 4 S3 reads /s, 5 500, 11 000', 'row g 5 gp3 IOPS, 16 000, 80 000', 'row g 6 Aurora size, 128 TB, 256 TiB'],
        ['And Aurora Serverless can go down to zero now, and sleep. ^ And a file may move from Standard to infrequent access on the first day. Only the minimum charge of thirty days is still there.', 'tint g *,2 green; tint g 0,2 purple; big Aurora Serverless: 0 ACU', 'big S3 → IA: from day 0'],
      ], won: 'Piece two. Nearly everything grew.' },
    { t: 'Beyond one zone', piece: 'zones', set: 'd disk -4.6 0 EBS; n gateway.teal 0 0 NAT; q db 4.6 0 Aurora DSQL', show: '', sky: 'mint',
      beats: [
        ['A disk lives in one zone. That was an iron rule. ^ Now there are multi-AZ volumes, with a live copy in a second zone.', '', 'show d; mood d happy; big EBS Multi-AZ volumes'],
        ['One NAT gateway for each zone? ^ The new regional one covers them all.', '', 'show n; big Regional NAT gateway'],
        ['And Aurora DSQL writes in several Regions at once, and stays consistent.', 'show q; big Aurora DSQL: active-active'],
        ['But careful. The exam still thinks in the old rules. ^ A volume is in one zone, and you need one NAT for each.', '', 'big Exam: 1 volume = 1 zone, 1 NAT per zone'],
      ], won: 'Piece three. The walls between zones became thinner.' },
    { t: 'New helpers', piece: 'fresh', set: 'a folder -5.4 -1.6 S3 Files; b book -1.8 -1.6 S3 Tables, Vectors; c lambda 1.8 -1.6 Durable functions; d ship 5.4 -1.6 ECS Express Mode; e bot 0 2.8 AgentCore', show: '',
      beats: [
        ['Five new faces that you should be able to name. S3 Files: a bucket, that you mount like a shared folder. ^ S3 Tables and S3 Vectors: managed Iceberg tables, and cheap vector search for AI.', 'show a; mood a happy', 'show b'],
        ['Durable functions: Lambda code that can wait for up to a year, and does not pay for the waiting. ^ ECS Express Mode: give it an image, and you get a finished web service.', 'show c; big Durable functions: ≤ 1 year', 'show d'],
        ['And AgentCore, the safe home for AI agents. ^ One sentence for each is enough.', 'show e; mood e happy', 'big One sentence each'],
      ], won: 'Piece four. New helpers, less work.' },
    { t: 'Closed doors', piece: 'closed', sky: 'dusk', set: 'g grid 0 -0.6 7x2x4.4', show: 'g',
      beats: [
        ['Some services accept no new customers any more. So never put them into a new design. ^ App Runner. Take ECS Express Mode. ^ Snowball Edge. Take DataSync, or a Data Transfer Terminal.', 'row g 0 .purple Closed, Use instead', 'row g 1 .orange App Runner, ECS Express Mode', 'row g 2 .orange Snowball Edge, DataSync or terminal'],
        ['Kendra and Q Business: Amazon Quick, or Bedrock. ^ S3 Select: Athena. ^ Cloud9: your own editor.', 'row g 3 .orange Kendra, Quick or Bedrock', 'row g 4 .orange S3 Select, Athena', 'row g 5 .orange Cloud9, your own editor'],
        ['And CloudTrail Lake: CloudWatch, or Athena. ^ But Snowball is still on the exam list. ^ Petabytes, weak internet, two weeks? There, it is still the right answer.', 'row g 6 .orange CloudTrail Lake, CloudWatch or Athena', 'tint g 2,* yellow', 'big Exam: still Snowball'],
      ], won: 'Piece five. Closed for new guests.' },
    { t: 'Ghosts', piece: 'gone', sky: 'night', set: 'a ghost -5.4 0 App Mesh; b ghost.pink -1.8 0 QLDB; c ghost.blue 1.8 0 OpsWorks; d ghost.yellow 5.4 0 Elastic Transcoder', show: '',
      beats: [
        ['And some are really dead. App Mesh, since September 2026. Use Service Connect, or VPC Lattice. ^ QLDB, the ledger. Use Aurora PostgreSQL, with audit tables.', 'show a; note a → Service Connect', 'show b; note b → Aurora PostgreSQL'],
        ['OpsWorks: Systems Manager. ^ Elastic Transcoder: MediaConvert.', 'show c; note c → Systems Manager', 'show d; note d → MediaConvert'],
        ['Do you see one of these in an answer? ^ Then it is an old question, or a trap.', '', 'boom a; boom b; boom c; boom d; big Old question, or a trap'],
      ], won: 'Piece six. Rest in peace.' },
    { t: 'New name tags', piece: 'names', set: 'g grid 0 -0.6 7x2x4.2', show: 'g',
      beats: [
        ['Others only have a new name tag. AWS SSO is now IAM Identity Center. ^ QuickSight became Amazon Quick. ^ And CloudWatch Events: EventBridge.', 'row g 0 .purple Old name, New name; row g 1 AWS SSO, IAM Identity Center', 'row g 2 QuickSight, Amazon Quick', 'row g 3 CloudWatch Events, EventBridge'],
        ['Kinesis Data Firehose is Amazon Data Firehose. ^ Kinesis Data Analytics: Managed Service for Apache Flink. ^ And Elasticsearch: OpenSearch.', 'row g 4 Kinesis Firehose, Data Firehose', 'row g 5 Kinesis Analytics, Managed Flink', 'row g 6 Elasticsearch, OpenSearch'],
        ['Know both names. ^ People in the interview use the old ones, too.', 'tint g 1,* teal; tint g 2,* teal; tint g 3,* teal', 'big Know both names'],
      ], won: 'Piece seven. Same face, new name tag.' },
    { t: 'Money', piece: 'money', set: 'a coin -4.6 0 Free Tier; b ticket 0 0 Database Savings Plan; c user 4.6 0 Support', show: '',
      beats: [
        ['The free tier is different now. Up to two hundred dollars of credits, and a free plan for six months, that cannot charge you.', 'show a; big Up to $200 credits, 6 months'],
        ['Databases have their own Savings Plan. Up to thirty-five percent.', 'show b; big −35% for databases'],
        ['And the support plans. Developer, Business, and Enterprise On-Ramp end on the first of January 2027. ^ Then there are Basic, Business Support Plus, Enterprise, and Unified Operations.', 'show c; big Old plans end 1 Jan 2027', 'big Basic · Business Support+ · Enterprise · Unified Ops'],
      ], won: 'Piece eight. New credits, new plans.' },
  ],
  finale: [
    ['So, bring your old course up to date. ^ Two clocks: one for the interview, one for the exam.', '', 'glow how green; pulse how'],
    ['Bigger limits, ^ thinner walls, ^ and new helpers.', 'glow limits green; pulse limits', 'glow zones green; pulse zones', 'glow fresh green; pulse fresh'],
    ['Some doors are closed, ^ some services are ghosts, ^ and some only changed their name.', 'glow closed green; pulse closed', 'glow gone green; pulse gone', 'glow names green; pulse names; @.6 glow money green'],
    ['And next year? This video will be old, too. ^ So keep one habit. Before you say a number, open the page What’s New with AWS, or the quota page. ^ And in the interview, you may say: last time I checked, it was this. I would verify it. ^ That is never wrong.', '', 'big Check: What’s New with AWS', 'big "Last time I checked… I would verify it."', 'mood * happy; confetti'],
  ],
  outro: 'Fresh facts for every tile of the puzzle.',
};
