export default {
  id: 'ops', title: 'Monitoring, code and operations', tag: 'See it, change it safely, repeat it from a file',
  board: [['metric', 'scale', 'Metrics'], ['alarm', 'bell', 'Good alarms'], ['logs', 'log', 'Logs'], ['trace', 'search', 'Traces, p99'], ['iac', 'doc', 'CloudFormation'], ['change', 'camera', 'Change sets'], ['cicd', 'truck', 'CI/CD'], ['canary', 'bird', 'Canary'], ['ssm', 'worker', 'Systems Manager']],
  intro: [
    ['Building a system is a party. Running it, is the marriage.', ''],
    ['Three habits make it a happy one. See what happens. Write everything down as code. And make small changes that you can undo. Nine pieces.', 'pulse metric; @.7 pulse iac; @1.4 pulse canary'],
  ],
  chapters: [
    { t: 'Numbers over time', piece: 'metric', set: 's server -4.8 0 Server; w clock 0 0 CloudWatch; b bars 5 0 5 CPU', show: 's w b',
      beats: [
        ['CloudWatch collects numbers from every service. ^ A server reports every five minutes. With detailed monitoring, every minute.', 'good s>w', 'bars b 3 4 3 6 8; big EC2: 5 min, detailed: 1 min'],
        ['Now the most asked question of this topic. Memory is full, but there is no graph. Why? ^ AWS stands outside of your server. It sees the CPU and the network, but not what is inside. ^ For memory and disk space, install the CloudWatch agent.', 'mood s sad; note s memory: ???', 'big AWS cannot look inside', 'note s + agent; good s>w memory; mood s happy; big Memory, disk → CloudWatch agent'],
        ['And if AWS itself has a problem? ^ The Health Dashboard tells you which of your things are affected.', '', 'big Is it AWS? → Health Dashboard'],
      ], won: 'Piece one. CPU comes free, memory needs an agent.' },
    { t: 'Wake me only if I must', piece: 'alarm', sky: 'night', set: 'a bell -4.8 0 Alarm; u user 0 0 You, 3 a.m.; r book 4.8 0 Runbook', show: 'a u',
      beats: [
        ['Three in the morning. Ring! CPU at eighty percent. ^ You look. Everything works. You go back to bed. ^ Ring! After the third night, nobody looks any more. And the fourth alarm was real.', 'mood u sleep; send a>u CPU 80%', 'mood u angry', 'send a>u; mood u sleep; big Alarm fatigue'],
        ['A good alarm means: a user is hurt now, and a person must do something. ^ It says what to do, with a link to a runbook. ^ Everything else belongs on a dashboard.', 'big A user is hurt + someone must act', 'show r; good a>r>u', 'mood u ok; big The rest → dashboard'],
        ['And if one broken cable rings fifty alarms? ^ A composite alarm makes one out of them.', 'flood a>u 18; mood u angry', 'big Composite alarm: 50 → 1; mood u happy'],
        ['An alarm can also act alone. ^ Restart the service, add servers. Then you hear about it at breakfast.', '', 'big Alarm → automation; sky day; mood * happy'],
      ], won: 'Piece two. Ring rarely, and ring right.' },
    { t: 'What did it say?', piece: 'logs', set: 's server -5.2 0 App; l log -1 0 CloudWatch Logs; q search 3.4 -1.8 Logs Insights; m scale 3.4 2.4 Metric filter; p piggy 6.4 0 Bill', show: 's l',
      beats: [
        ['The app writes a diary, and CloudWatch Logs keeps it. ^ Logs Insights searches it, like a database. ^ And a metric filter counts a word. Every time it says error, the number goes up, and an alarm can ring.', 'good s>l', 'show q; good l>q; big Logs Insights', 'show m; good l>m; big "ERROR" → a number'],
        ['One day, the logs cost more than the servers. ^ The reason: by default, they are kept forever. ^ Set a retention, thirty days perhaps, and turn off debug messages in production.', 'show p; mood p sad; flood s>l 20', 'big Default retention: forever', 'mood p happy; big Set a retention'],
      ], won: 'Piece three. Search it, count it, and let it end.' },
    { t: 'The average lies', piece: 'trace', set: 'b bars -3.6 0 6 Response times; u crowd 2.6 -1.6 Users; x search 2.6 2.6 X-Ray; d db 6 0.6 Slow database', show: 'b u',
      beats: [
        ['The average answer takes two hundred milliseconds. Wonderful! ^ But users complain. Who is lying? ^ The average. Ninety-nine people wait a tenth of a second. And one waits for ten.', 'bars b 1 1 1 1 1 1; big Average: 200 ms', 'mood u angry', 'bars b 1 1 1 1 1 10; barcolor b 5 red; big 1 of 100 waits 10 s'],
        ['So look at the p99. Ninety-nine percent are faster than this number. ^ There, you see the pain.', 'big p99: 99% are faster than this', 'pulse b'],
        ['And where is the time lost? A request walks through ten services. ^ X-Ray follows one of them, and draws the way. ^ There: the database takes nine of the ten seconds.', 'show x; big X-Ray: follow one request', 'show d; send u>x>d', 'mood d sad; note d 9 of 10 s'],
      ], won: 'Piece four. Look at the slowest one percent, and follow one request.' },
    { t: 'The recipe', piece: 'iac', sky: 'mint', set: 't doc -5.4 0 Template; f book -2 0 CloudFormation; a bucket 2 -2 Bucket; b db 4.6 -0.4 Database; c server 2 2.6 Servers', show: 't',
      beats: [
        ['You built everything by clicking. It took three weeks. And now they say: the same in Tokyo, please, until tomorrow. ^', 'mood t sad', ''],
        ['Write a recipe instead. In CloudFormation, you describe what you want. ^ It builds a stack. The same recipe, the same result, every time.', 'mood t happy; show f; good t>f', 'show a b c; good f>a; good f>b; good f>c; big Template → stack'],
        ['One part fails? ^ Everything goes back to how it was. That is the rollback.', 'mood c dead; boom c', 'hide a b c; big Rollback'],
        ['For sixty accounts, there are StackSets. ^ And if you prefer real code, CDK turns Python into a template. Terraform does the same for many clouds.', 'show a b c; mood c ok; big StackSets: many accounts, many Regions', 'big CDK: code → template · Terraform: many clouds'],
      ], won: 'Piece five. One recipe, a thousand cakes.' },
    { t: 'Look before you jump', piece: 'change', set: 'd db -3.6 0 Your database; c camera 0.4 -1.8 Change set; n db.gray 4.2 0 New, empty', show: 'd',
      beats: [
        ['You change one small word in the template. The name of the database. ^ CloudFormation cannot rename it. So it makes a new one, ^ and deletes the old one. With all your customers.', 'note d 2 million customers', 'show n; note n empty', 'mood d dead; boom d; big Replacement: True'],
        ['A change set shows what will happen, before it happens. ^ Search it for one word: replacement. ^ And protect important data, with the deletion policy retain.', 'mood d ok; hide n; show c; good c>d', 'big Change set: look first', 'glow d green; mood d happy; big DeletionPolicy: Retain'],
        ['Somebody changed something by hand, in the console? ^ Drift detection finds it. ^ And then have a friendly talk with that person.', 'mood d wow', 'pulse c; big Drift detection', 'mood * happy'],
      ], won: 'Piece six. First the change set, then the button.' },
    { t: 'The conveyor belt', piece: 'cicd', set: 'g laptop -5.6 0 Code; b gear -2 0 CodeBuild: test; d truck 1.8 0 CodeDeploy; p server 5.6 0 Production', show: 'g',
      beats: [
        ['From your laptop to the user, every step should happen by itself. ^ You push the code. CodeBuild builds it, and runs the tests. ^ A test is red? The belt stops.', '', 'show b; good g>b', 'mood b angry; bad b>g; big Red test = stop'],
        ['Green? CodeDeploy brings it to EC2, ECS or Lambda. ^ And CodePipeline connects all the steps.', 'mood b happy; show d p; good g>b>d>p', 'link g-b,b-d,d-p green; big CodePipeline'],
        ['Many teams use GitHub for this. Fine! ^ But give it a role over OIDC, and never a long-lived key.', '', 'big GitHub → role via OIDC, no keys'],
      ], won: 'Piece seven. A belt that stops for red.' },
    { t: 'The canary', piece: 'canary', sky: 'dusk', set: 'u crowd -5.6 0 Users; l lb -2 0 Traffic; o server.blue 2.4 -2 Old version; n server.green 2.4 2.4 New version; c bird 6 2.4 Canary', show: 'u l o',
      beats: [
        ['Miners once took a small bird with them, into the dark. If the bird became quiet, everybody went back. ^ We do the same with software.', 'show c', 'show n; good u>l>o'],
        ['Ten percent of the users get the new version. ^ The alarm watches the errors. ^ They go up? All traffic returns to the old version, by itself. Only a few people noticed.', 'good l>o 90%; good l>n 10%; big Canary: 10% first', 'mood n sad; bad l>n; mood c wow', 'mood n dead; good l>o 100%; big Automatic rollback'],
        ['Everything quiet? Then one hundred percent. ^ And remember this rule for a bad night. ^ Roll back first. Study later.', 'mood n happy; mood c happy; good l>n 100%', 'big Something broke after a release?', 'big Roll back first, study later'],
      ], won: 'Piece eight. A few users first, and a way back.' },
    { t: 'Five hundred servers, one person', piece: 'ssm', set: 'y user -5.4 0 You; m worker -1.4 0 Systems Manager; a server 3 -2.2 ; b server.pink 5.4 -0.6 ; c server.teal 3 1.4 500 servers', show: 'y a b c',
      beats: [
        ['Five hundred servers need a patch. SSH into each one? ^ Systems Manager does it for you. Patch Manager, at night, in a maintenance window. ^ Run Command: one order, five hundred servers.', 'mood y sad', 'show m; good m>a; good m>b; good m>c; big Patch Manager', 'good y>m; flood m>c 12; big Run Command; mood y happy'],
        ['And you need a shell? ^ Session Manager opens one. No SSH key, no open port, and every word is recorded.', '', 'good y>m>a; big Session Manager: no port 22'],
        ['Your server is not in the list? ^ Check three things. The agent, the role, ^ and a way to the endpoints of Systems Manager.', 'mood a sad; bad m>a', 'big 1. Agent · 2. Role', 'big 3. A way to the SSM endpoints; mood a happy'],
      ], won: 'Piece nine. One person, five hundred servers, no open door.' },
  ],
  finale: [
    ['See, automate, undo. First, you see: numbers, ^ good alarms, ^ logs, and one request on its way.', 'glow metric green; pulse metric', 'send metric>alarm; glow alarm green', 'send alarm>logs; glow logs green; @.7 send logs>trace; @.7 glow trace green'],
    ['Then everything is a recipe. ^ You look before you jump, ^ and the belt carries it to production.', 'glow iac green; pulse iac', 'send iac>change; glow change green', 'send change>cicd; glow cicd green'],
    ['The canary goes first, ^ and one person looks after five hundred servers.', 'send cicd>canary; glow canary green', 'glow ssm green; pulse ssm'],
    ['The website is slow, says the interviewer. What do you do? ^ Who is affected, since when, and what was changed? ^ If it was a release: roll back. If not, follow one slow request, until you find the slow part. ^ And at the end, a review without blame. That last part shows them who you are.', '', 'big Who? Since when? What changed?', 'big Roll back · follow one request', 'big A review without blame; mood * happy; confetti'],
  ],
  outro: 'Good operations are quiet. And quiet is beautiful.',
};
