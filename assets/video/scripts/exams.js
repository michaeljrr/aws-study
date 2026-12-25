export default {
  id: 'exams', title: 'The two exams: CLF-C02 and SAA-C03', tag: 'What is asked, how to learn, and what to do on the day',
  board: [['two', 'medal', 'Two exams'], ['clf', 'cloud', 'CLF domains'], ['saa', 'building', 'SAA domains'], ['plan', 'clock', 'A study plan'], ['ready', 'scale', 'Are you ready?'], ['day', 'flag', 'On the day'], ['trick', 'search', 'Reading tricks'], ['after', 'star', 'Afterwards']],
  intro: [
    ['An exam costs a hundred dollars, ninety minutes, and quite a lot of nerves. We cannot change the first two.', ''],
    ['But the nerves! Eight pieces, and you know exactly what is waiting for you.', 'pulse two; @.6 pulse plan; @1.2 pulse day'],
  ],
  chapters: [
    { t: 'Two exams', piece: 'two', set: 'g grid 0 -0.6 6x3x3.4', show: 'g',
      beats: [
        ['The Cloud Practitioner asks: what is it, and why? ^ The Solutions Architect Associate asks: which design is the best one here?', 'row g 0 .purple , CLF-C02, SAA-C03', 'row g 1 Asks, what? why?, which is best?'],
        ['Both have sixty-five questions. Fifteen of them do not count, but nobody tells you which. ^ Ninety minutes for the first, a hundred and thirty for the second. ^ Seven hundred points to pass, and seven hundred and twenty.', 'row g 2 Questions, 65, 65', 'row g 3 Time, 90 min, 130 min', 'row g 4 To pass, 700, 720'],
        ['A hundred dollars, and a hundred and fifty. Both are valid for three years. ^ And the best news: wrong answers cost nothing.', 'row g 5 Price, $100, $150', 'big Never leave a question empty'],
      ], won: 'Piece one. What and why, or which one.' },
    { t: 'The Cloud Practitioner', piece: 'clf', set: 'b bars -1.4 0 4 Share of the questions; u star 5 0 Start here', show: 'b',
      beats: [
        ['Four areas. Technology and services, thirty-four percent. ^ Security and compliance, thirty.', 'names b Tech, Secure, Cloud, Billing; bars b 0.2 0.2 0.2 0.2; @.4 bars b 8.5 0.2 0.2 0.2', 'bars b 8.5 7.5 0.2 0.2; barcolor b 1 red'],
        ['The ideas of the cloud, twenty-four. ^ And billing and support, twelve.', 'bars b 8.5 7.5 6 0.2; barcolor b 2 teal', 'bars b 8.5 7.5 6 3; barcolor b 3 yellow'],
        ['It is wide, but not deep. You must know the names, and one sentence for each. ^ Shared responsibility, the six pillars, the pricing models, the support plans. Those are sure points.', 'show u; big Wide, not deep', 'big Shared responsibility · pillars · pricing · support'],
      ], won: 'Piece two. Wide and friendly.' },
    { t: 'The Solutions Architect', piece: 'saa', set: 'b bars -1.4 0 4 Share of the questions; u brain 5 0 Decisions', show: 'b', sky: 'dusk',
      beats: [
        ['Again four areas. Secure designs, thirty percent. ^ Resilient ones, twenty-six.', 'names b Secure, Resilient, Fast, Cost; bars b 0.2 0.2 0.2 0.2; @.4 bars b 7.5 0.2 0.2 0.2; barcolor b 0 red', 'bars b 7.5 6.5 0.2 0.2; barcolor b 1 blue'],
        ['High-performing, twenty-four. ^ And cost-optimized, twenty.', 'bars b 7.5 6.5 6 0.2; barcolor b 2 purple', 'bars b 7.5 6.5 6 5; barcolor b 3 yellow'],
        ['Here, all four answers often work. Only one is the best. ^ So learn the pairs. SQS or Kinesis, Multi-AZ or replica, ALB or NLB. ^ And always with the reason.', 'show u; big All four work. One is best', 'big Learn the pairs', 'mood u happy'],
      ], won: 'Piece three. Not what, but why this one.' },
    { t: 'A plan', piece: 'plan', set: 'a book -5.4 -0.6 Watch + read; b ghost -1.8 -0.6 Edge cases; c ticket 1.8 -0.6 Questions; d clock 5.4 -0.6 Mock exam', show: '', sky: 'mint',
      beats: [
        ['For the first one, plan two to three weeks. For the architect, six to eight. ^ Watch the video of a topic, and then read its page.', 'big CLF: 2–3 weeks · SAA: 6–8 weeks', 'show a'],
        ['Then the edge cases of the topic. That is where the points hide. ^ And then questions. Not to test yourself, but to learn from the explanations.', 'show b; good a>b', 'show c; good b>c'],
        ['Every wrong answer goes into a small list. Read it each evening. ^ At the end: two mock exams, with a clock.', 'mood c wow; big A list of your mistakes', 'show d; good c>d'],
        ['And build something! One small website, one function, one database. ^ With the free plan. And a budget alarm, you remember.', 'big Build one small thing', 'mood * happy; big Budget alarm at $5'],
      ], won: 'Piece four. Watch, read, ask, repeat.' },
    { t: 'Are you ready?', piece: 'ready', set: 'g grid 0 -0.6 6x2x4', show: 'g',
      beats: [
        ['Can you do these, without looking? Draw a VPC, with three kinds of subnets, and explain each route. ^ Explain how IAM decides.', 'row g 0 Draw a VPC, ✓', 'row g 1 How IAM decides, ✓'],
        ['Choose between the pairs, with a reason. ^ Name the S3 classes, with their waiting time.', 'row g 2 Choose + reason, ✓', 'row g 3 S3 classes + times, ✓'],
        ['Match a recovery plan to an RTO and an RPO. ^ And eighty percent, in two mock exams. ^ Then book it. Today! A date makes you learn faster.', 'row g 4 DR plan for RTO + RPO, ✓', 'row g 5 80% in 2 mocks, ✓', 'tint g *,1 green; big Book a date!'],
      ], won: 'Piece five. Six ticks, then book.' },
    { t: 'On the day', piece: 'day', set: 'y user -4.8 0 You; c clock 0 0 Two minutes; f flag 4.8 0 Mark it', show: 'y',
      beats: [
        ['You have two minutes for each question. In the first exam, eighty seconds. ^ It takes longer? Choose something, mark it, and go on. ^ One hard question is worth the same as an easy one.', 'show c; big SAA: 2 min · CLF: 80 s', 'show f; good y>f', 'big Hard and easy count the same'],
        ['At the end, go back to the marked ones. ^ Change an answer only if you have a clear reason. Not because you are nervous.', 'pulse f', 'mood y happy; big Change only with a reason'],
        ['English is not your first language? You can get thirty minutes more. ^ But you must ask for it before you book.', 'big +30 minutes', 'big Ask BEFORE you book'],
        ['At home: an empty desk, your ID, only one screen. ^ And test the computer the day before. Not ten minutes before.', 'big Empty desk, ID, 1 screen', 'big Test it the day before'],
      ], won: 'Piece six. Two minutes, mark, move on.' },
    { t: 'How to read', piece: 'trick', set: 'q doc -4.6 0 Question; g grid 3 -0.4 4x1x5', show: 'q',
      beats: [
        ['Read the last sentence first. There stands what they really want. ^ Cheapest? Fastest to build? Least work? ^ Then read the story.', 'big The last sentence first', 'glow q yellow', ''],
        ['Then strike out. What does not work at all? What is too much work? ^ Two are left, and you compare them with the last sentence.', 'big ; show g; row g 0 A; row g 1 B; row g 2 C; row g 3 D; tint g 0,0 red; @.8 tint g 2,0 red', 'tint g 1,0 green; mood q happy'],
        ['Choose two? ^ Then both must be complete, and they must not say the same thing.', 'big "Choose TWO"', 'tint g 3,0 green'],
        ['A number looks old? Lambda, fifteen minutes? ^ Find the answer that is right with both. Otherwise, the classic one.', 'big An old number?', 'big Right with both, or the classic'],
      ], won: 'Piece seven. Last sentence first.' },
    { t: 'Afterwards', piece: 'after', set: 'm medal 0 0 Passed!; v ticket -4.6 0 50% voucher; n building 4.6 0 Next step', show: 'm',
      beats: [
        ['You pass, and get a badge, for three years. ^ And a voucher, for half of the next exam. ^ Many people go directly to the architect. If you are a technical person, that is fine.', 'mood m happy; confetti', 'show v', 'show n; good v>n'],
        ['And if it did not work? ^ You see which area was weak, you wait fourteen days, and try again. ^ Nobody will ever ask how often.', 'mood m sad', 'big Wait 14 days, then again', 'mood m happy'],
        ['One last thing. Stay away from stolen questions, the so-called dumps. ^ They are often wrong, and AWS can take your certificate away. ^ And in the interview, they do not help you for a single second.', 'big No dumps', 'big Often wrong, and forbidden', 'mood * happy'],
      ], won: 'Piece eight. A badge, a voucher, and a clean conscience.' },
  ],
  finale: [
    ['So here is your way. Choose your exam, ^ know its areas, ^ and make a plan.', 'glow two green; pulse two', 'glow clf green; glow saa green; pulse clf; pulse saa', 'glow plan green; pulse plan'],
    ['Six ticks, ^ a calm day, ^ and the last sentence first.', 'glow ready green; pulse ready', 'glow day green; pulse day', 'glow trick green; pulse trick'],
    ['The certificate opens the door. ^ But what you say behind it, is what gets you the job. ^ So never learn only the answer. Always learn the because.', 'glow after green; pulse after', '', 'big Always learn the "because"; mood * happy; confetti'],
  ],
  outro: 'Good luck! But honestly, you will not need so much of it.',
};
