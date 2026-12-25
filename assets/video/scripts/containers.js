export default {
  id: 'containers', title: 'Containers: ECS, EKS and Fargate', tag: 'Pack it once, run it anywhere, thousands of times',
  board: [['box', 'container', 'Containers'], ['who', 'ship', 'ECS or EKS'], ['where', 'cloud', 'Fargate or EC2'], ['image', 'bucket', 'ECR'], ['roles', 'hat', 'Two roles'], ['scale', 'gear', 'Two scalings'], ['deploy', 'truck', 'Deployments'], ['fix', 'bug', 'Why it stops'], ['mono', 'building', 'Monolith?']],
  intro: [
    ['It works on my machine! The oldest excuse in software. Containers were invented so that nobody has to hear it again.', ''],
    ['Nine pieces, from one box to a whole harbour.', 'pulse box; @.5 pulse who; @1 pulse where; @1.5 pulse deploy'],
  ],
  chapters: [
    { t: 'The box', piece: 'box', set: 'l laptop -5 0 Your laptop; c container 0 0 App + everything it needs; s server 5 0 The cloud', show: 'l s',
      beats: [
        ['Your app needs a language, libraries, and settings, in exactly the right version. ^ On your laptop it runs. On the server, it does not.', 'mood l happy', 'bad l>s app; mood s sad'],
        ['So pack everything into one box, a container. ^ The same box runs on the laptop, in the test, and in the cloud.', 'show c; good l>c', 'good c>s; mood s happy; big Same box, same behaviour'],
        ['One small trap from real life. You build the box on a new Mac, with an ARM chip. ^ The cloud has another chip, and says: exec format error. ^ The box must fit the processor.', 'note c built for ARM', 'bad c>s; mood s wow; big exec format error', 'big ARM image ≠ x86 server'],
      ], won: 'Piece one. App and world, in one box.' },
    { t: 'Who is the captain?', piece: 'who', set: 'a ship -4 0 ECS; b ship.purple 4 0 EKS; c container.pink -4 3.4 ; d container.yellow 4 3.4 ', show: '',
      beats: [
        ['One box is easy. A thousand boxes need a captain, who starts them, watches them, and replaces them. ^ In AWS, there are two. ECS is AWS’s own. Simple, and the control costs nothing.', '', 'show a; note a simple, free control plane'],
        ['EKS is Kubernetes. The standard of the whole world. ^ Powerful, but more to learn. About seventy-three dollars a month per cluster, and you must upgrade it about once a year.', 'show b; note b Kubernetes', 'note b ~$73 per month + upgrades'],
        ['How do you choose? Ask one question. Do we have a reason for Kubernetes? ^ People who know it, tools that need it, several clouds? Then EKS. ^ If not, ECS. Less work.', 'big A reason for Kubernetes?', 'glow b green; big Yes → EKS', 'glow b off; glow a green; big No → ECS'],
      ], won: 'Piece two. ECS is simple. EKS is Kubernetes.' },
    { t: 'Where do they sleep?', piece: 'where', set: 'f cloud -4 -0.8 Fargate; e server 4 -0.8 EC2; a container -5.4 3.2 Task; b container.pink -2.6 3.2 Task; c container.yellow 2.6 3.2 Task; d container.blue 5.4 3.2 Task', show: '', sky: 'mint',
      beats: [
        ['The second question is a different one. Where do the boxes run? ^ On Fargate, you never see a server. You say: half a CPU, one gigabyte. Done. ^ Every task even has its own small virtual machine, so it is well isolated.', '', 'show f a b; good f>a; good f>b', 'big Fargate: no servers to patch'],
        ['On EC2, the servers are yours. You patch them, and you fill them. ^ That is cheaper, if they are full. ^ And you need it for graphics cards, or for an agent on each host.', 'show e c d; good e>c; good e>d', 'note e cheaper if well filled', 'big GPU, daemon, special types → EC2'],
        ['Between them, there is a middle way now. ^ With ECS managed instances and EKS auto mode, AWS looks after the EC2 servers for you.', '', 'big ECS Managed Instances, EKS Auto Mode'],
        ['The magic words of the exam: least operational overhead, and containers. ^ The answer: ECS on Fargate.', 'big "Least operational overhead"', 'crown f; big → ECS on Fargate'],
      ], won: 'Piece three. Two questions: who is the captain, and who owns the ship?' },
    { t: 'The image store', piece: 'image', set: 'd laptop -5.4 0 Build; r bucket.orange -1 0 ECR; s search -1 3.4 Scan; t container 4.6 0 Task, private subnet', show: 'd r',
      beats: [
        ['The recipe for the box is an image, and images live in ECR. ^ ECR looks for known security holes, ^ and throws away old images, if you give it a rule.', 'good d>r', 'show s; good s>r', 'big Scan on push + lifecycle rules'],
        ['Now a task starts in a private subnet, and must download its image. ^ Error: cannot pull container. ^ There is no way out!', 'show t; send t>r', 'bad t>r; mood t sad; big CannotPullContainerError', 'big Private subnet, no route'],
        ['Give it NAT, or endpoints. And you need more than one! ^ Two for ECR, one for the logs, ^ and the one that everybody forgets: S3. The layers of the image are stored there.', 'big NAT, or endpoints:', 'big ecr.api + ecr.dkr + logs', 'big …and the S3 gateway endpoint; good r>t; mood t happy'],
      ], won: 'Piece four. Images come from ECR, and their layers from S3.' },
    { t: 'Two hats', piece: 'roles', set: 'e hat.orange -4.4 -1.4 Execution role; t hat -4.4 2.8 Task role; c container 0.6 0.4 Your task; a bucket.orange 5.2 -1.4 ECR, logs, secrets; b bucket 5.2 2.8 Your S3 data', show: 'c',
      beats: [
        ['The favourite container trap has two hats. ^ The execution role is for ECS itself. It fetches the image, reads secrets, writes logs. ^ It is used to start the task.', '', 'show e a; good e>c; good a>c', 'big Execution role: starting the task'],
        ['The task role is for your code. ^ Your program reads a file from S3? Task role.', 'show t; good t>c', 'show b; good c>b; big Task role: your code'],
        ['So, a quiz. The task does not even start, because it may not pull the image. Which hat? ^ Execution role. ^ It runs, but gets access denied from S3? ^ Task role. You have it.', 'mood c sad; big Cannot start?', 'glow e green; big → Execution role', 'glow e off; mood c wow; big Runs, but Access Denied?', 'glow t green; big → Task role; mood c happy'],
      ], won: 'Piece five. One hat to start, one hat to work.' },
    { t: 'Two kinds of growing', piece: 'scale', set: 's server -3 -1 Server 1; n server.green 3.6 -1 Server 2; a container.pink -5.4 3 ; b container.yellow -2.6 3 ; c container.blue 2.2 3 ; d container 5 3 ', show: 's a',
      beats: [
        ['More users come. First, the captain starts more tasks. ^ That is service scaling. ^ But at some point, the server is full.', 'show b', 'big 1. More tasks', 'mood s sad; note s full'],
        ['Now you need a second kind of growing: more servers. ^ A capacity provider does that for ECS, and Karpenter for Kubernetes. ^ On Fargate, you can forget this step.', 'big 2. More servers', 'show n; note s ; mood s ok; show c d; good n>c; good n>d', 'big Fargate: only step 1; mood * happy'],
        ['On EKS, there is another limit. Each pod gets an address from your VPC. ^ Small subnets, no addresses left, and the pods stay pending. ^ So plan big subnets.', 'big Each pod needs a VPC IP', 'mood c sleep; mood d sleep; big Pending: no free IPs', 'big Big subnets, prefix delegation'],
      ], won: 'Piece six. More boxes, then more ships.' },
    { t: 'A new version, quietly', piece: 'deploy', set: 'u crowd -5.6 0 Users; l lb -2.4 0 Load balancer; a container.blue 2 -2 v1; b container.blue 5.2 -2 v1; c container.green 2 2.4 v2; d container.green 5.2 2.4 v2', show: 'u l a b',
      beats: [
        ['How do you change the engine while the car is driving? ^ Rolling: a few new ones come, and a few old ones go. Cheap, and it needs no second set. ^ Going back takes minutes.', 'good u>l>a; good l>b', 'show c; good l>c; hide a; @1 show d; @1.4 hide b', 'big Rolling: cheap, slow to go back'],
        ['Blue green: build a complete second set, and then flip the switch. ^ A problem? Flip back, in seconds. ^ For a short time, you pay double.', 'show a b; mood c happy; mood d happy', 'good l>c; good l>d; @1.4 good l>a; @1.4 good l>b', 'big Blue/green: back in seconds, double cost'],
        ['Canary: ten percent of the users try the new version first. ^ If the errors go up, only a few people noticed, and you stop. ^ For important systems, that is the calm way.', 'hide d; good l>c 10%; good l>a 90%', 'mood c dead; bad l>c; good l>a; big Canary: few users see the problem', 'mood u happy'],
        ['And when a task must stop, it gets a signal, SIGTERM. ^ Finish your open requests, then go. ^ If you ignore it, users see errors at every deployment.', 'big ; say a One moment…', 'hide a; big SIGTERM', 'big Graceful shutdown'],
      ], won: 'Piece seven. Rolling, blue green, or canary.' },
    { t: 'Why does it stop?', piece: 'fix', sky: 'storm', set: 'c container 0 -0.4 Task; b bell -5 -0.4 Health check; m brain 5 -0.4 Memory', show: 'c',
      beats: [
        ['The task starts, stops, starts, stops. An endless circle. ^ Read the stopped reason first. ^ Then check three things.', 'mood c dead; @.7 mood c ok; @1.4 mood c dead; @2.1 mood c ok', 'big Read "Stopped reason"', 'big …and 3 usual suspects'],
        ['One: the health check asks too early. The app is still brushing its teeth. ^ Two: the wrong port. Or the app listens only to localhost, and not to {0.0.0.0|all zeros}. ^ Three: exit code {137|one three seven}. Out of memory.', 'show b; send b>c; mood c sleep; big 1. Asked too early', 'big 2. Wrong port, or only localhost', 'show m; bad c>m; big 3. Exit code 137 = out of memory'],
        ['And the files of a task are gone when it stops. ^ Data belongs in S3, in a database, or on EFS.', 'boom c; mood c dead', 'sky day; mood c happy; big Keep data outside: S3, DB, EFS'],
      ], won: 'Piece eight. Too early, wrong port, no memory.' },
    { t: 'One big app, or many small ones?', piece: 'mono', set: 'm building -4.6 0 Monolith; a container.pink 1.6 -2 Orders; b container.yellow 5 -2 Payments; c container.blue 1.6 2.4 Search; d container.green 5 2.4 Users', show: 'm',
      beats: [
        ['Should everything be a microservice? Interviewers love this one. ^ Start with one well-organised app. Really.', '', 'mood m happy; big Start with a good monolith'],
        ['Cut out a piece, when teams block each other, ^ or when one part needs much more power than the rest.', 'show a b c d; good m>a; good m>b; good m>c; good m>d', 'size c 1.4; flood m>c 10'],
        ['But every cut has a price. A function call becomes a network call, and networks fail. ^ Microservices solve a problem of the organisation, and they create technical ones. ^ And an old big app? Put it into one container first, and cut it later, piece by piece. That is the strangler fig.', 'size c 1; bad a>b; big Calls can fail now', 'big They solve people problems', 'big Strangler fig: piece by piece'],
      ], won: 'Piece nine. Cut only where it hurts.' },
  ],
  finale: [
    ['The whole harbour. Your app is packed into a box, ^ stored in ECR, ^ and a captain takes over.', 'glow box green; pulse box', 'send box>image; glow image green', 'send image>who; glow who green'],
    ['It sails with Fargate, or on your own servers, ^ wearing the right hats, ^ and it grows with the crowd.', 'send who>where; glow where green', 'send where>roles; glow roles green', 'send roles>scale; glow scale green'],
    ['New versions arrive quietly. ^ You know why a task stops, ^ and when to cut the app into pieces.', 'send scale>deploy; glow deploy green', 'send deploy>fix; glow fix green', 'send fix>mono; glow mono green'],
    ['Your sentence for the interview: ^ ECS on Fargate is my default, because my team should build features, and not patch servers. ^ I would change to EKS for Kubernetes tools, and to EC2 for graphics cards, or for very full, steady servers. ^ A default, and the reasons to leave it. That is how seniors answer.', '', 'big Default: ECS on Fargate', 'big EKS: K8s tools · EC2: GPU, steady load', 'mood * happy; confetti'],
  ],
  outro: 'The boxes are on their way. Now they have to talk to each other.',
};
