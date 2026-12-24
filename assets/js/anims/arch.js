/* Static architecture diagrams for the topic pages. NCA.arch(id, width, height, caption, boxes, nodes, edges) */
(function () {
const { arch } = NCA;
arch('region', 480, 235, 'A Region holds at least 3 separate Availability Zones. Each zone is one or more data centres with its own power and network, close enough for a delay of about a millisecond. Edge locations sit in many more cities.',
  [[12, 14, 330, 205, 'Region ap-southeast-1 (Singapore)'], [24, 48, 96, 158, 'AZ a'], [129, 48, 96, 158, 'AZ b'], [234, 48, 96, 158, 'AZ c']],
  [['a1', 72, 95, 'App'], ['a2', 177, 95, 'App'], ['a3', 282, 95, 'App'], ['d1', 72, 170, 'DB'], ['d2', 177, 170, 'DB copy'], ['d3', 282, 170, 'DB copy'], ['e', 420, 60, 'Edge'], ['u', 420, 170, 'User']],
  [['a1', 'd1'], ['a2', 'd1'], ['a3', 'd1'], ['d1', 'd2', { curve: 24 }], ['u', 'e'], ['e', 'a3']]);
arch('org', 480, 250, 'One management account pays the bill and runs no workloads. Policies (SCPs) attached high in the tree limit every account below.',
  [[10, 70, 145, 165, 'OU: Security'], [165, 70, 145, 165, 'OU: Production'], [320, 70, 145, 165, 'OU: Sandbox']],
  [['m', 240, 30, 'Management account'], ['l', 82, 130, 'Log archive'], ['s', 82, 195, 'Audit'], ['p1', 237, 130, 'Shop prod'], ['p2', 237, 195, 'Data prod'], ['x', 392, 160, 'Dev alice']],
  [['m', 'l'], ['m', 'p1'], ['m', 'x']]);
arch('vpc3', 480, 330, 'The standard three-tier VPC. Only the load balancer has a public address. The app and database subnets cannot be reached from the internet.',
  [[95, 14, 372, 304, 'VPC 10.0.0.0/16'], [108, 46, 168, 260, 'AZ a'], [287, 46, 168, 260, 'AZ b']],
  [['i', 42, 95, 'Internet'], ['l1', 150, 95, 'ALB'], ['n1', 230, 95, 'NAT'], ['l2', 330, 95, 'ALB'], ['n2', 410, 95, 'NAT'], ['a1', 190, 180, 'App (private)'], ['a2', 370, 180, 'App (private)'], ['d1', 190, 265, 'DB primary'], ['d2', 370, 265, 'DB standby']],
  [['i', 'l1'], ['l1', 'a1'], ['l2', 'a2'], ['a1', 'n1'], ['a2', 'n2'], ['a1', 'd1'], ['a2', 'd1'], ['d1', 'd2']]);
arch('endpoints', 480, 220, 'Two kinds of VPC endpoint. A gateway endpoint is a free route-table entry (S3 and DynamoDB only). An interface endpoint is a private IP in your subnet, billed per hour and per GB.',
  [[12, 14, 255, 192, 'VPC']],
  [['app', 60, 110, 'App'], ['g', 200, 60, 'Gateway EP'], ['e', 200, 160, 'Interface EP'], ['s3', 400, 40, 'S3'], ['dd', 400, 90, 'DynamoDB'], ['o', 400, 160, 'SQS, KMS, …']],
  [['app', 'g'], ['app', 'e'], ['g', 's3'], ['g', 'dd'], ['e', 'o']]);
arch('tgw', 480, 240, 'Transit Gateway is a hub. Each network connects once, and route tables on the hub decide who may talk to whom. With peering you would need a link for every pair.',
  [], [['a', 70, 45, 'VPC shop'], ['b', 70, 120, 'VPC data'], ['c', 70, 195, 'VPC shared'], ['t', 240, 120, 'Transit Gateway'], ['v', 400, 45, 'Site-to-Site VPN'], ['d', 410, 120, 'Direct Connect'], ['r', 410, 195, 'TGW, Region 2']],
  [['a', 't'], ['b', 't'], ['c', 't'], ['v', 't'], ['d', 't'], ['r', 't']]);
arch('dx', 480, 185, 'Maximum resilience: two Direct Connect locations, two devices in each. A cheaper and common answer is one Direct Connect plus a VPN as backup.',
  [[10, 14, 105, 155, 'Your office'], [150, 14, 150, 155, 'DX locations']],
  [['r1', 62, 65, 'Router 1'], ['r2', 62, 130, 'Router 2'], ['d1', 225, 65, 'Location A'], ['d2', 225, 130, 'Location B'], ['g', 365, 98, 'DX gateway'], ['v', 450, 98, 'VPCs']],
  [['r1', 'd1'], ['r2', 'd2'], ['r1', 'd2'], ['r2', 'd1'], ['d1', 'g'], ['d2', 'g'], ['g', 'v']]);
arch('cdn', 480, 215, 'CloudFront sits in front of everything. Static files come from a private S3 bucket (only CloudFront may read it, through OAC). Dynamic requests go to the load balancer.',
  [[110, 14, 125, 185, 'Edge location']],
  [['u', 45, 107, 'User'], ['w', 172, 65, 'WAF, Shield'], ['c', 172, 145, 'CloudFront'], ['s', 380, 55, 'S3 (private)'], ['a', 330, 145, 'ALB'], ['e', 425, 145, 'App']],
  [['u', 'w'], ['w', 'c'], ['c', 's'], ['c', 'a'], ['a', 'e']]);
arch('alb', 480, 220, 'One Application Load Balancer can serve many services by looking at the host name or the path. Each target group has its own health check and its own Auto Scaling.',
  [], [['u', 45, 110, 'Users'], ['l', 150, 110, 'ALB'], ['t1', 285, 40, '/api/*'], ['t2', 285, 110, '/images/*'], ['t3', 285, 180, 'default'], ['e1', 415, 40, 'ECS tasks'], ['e2', 415, 110, 'EC2 group'], ['e3', 415, 180, 'Lambda']],
  [['u', 'l'], ['l', 't1'], ['l', 't2'], ['l', 't3'], ['t1', 'e1'], ['t2', 'e2'], ['t3', 'e3']]);
arch('storage3', 480, 205, 'Three shapes of storage. Block = a disk for one server. File = a shared folder. Object = a web service that holds files by name.',
  [[10, 14, 145, 175, 'Block: EBS'], [167, 14, 145, 175, 'File: EFS / FSx'], [324, 14, 145, 175, 'Object: S3']],
  [['a', 82, 70, 'EC2'], ['b', 82, 145, 'Volume'], ['c', 205, 70, 'EC2'], ['d', 275, 70, 'EC2'], ['e', 240, 145, 'Folder'], ['f', 362, 70, 'App'], ['g', 432, 70, 'Web'], ['h', 397, 145, 'Bucket']],
  [['a', 'b'], ['c', 'e'], ['d', 'e'], ['f', 'h'], ['g', 'h']]);
arch('aurora', 480, 235, 'In Aurora all instances share one storage volume that spans 3 zones. The writer endpoint always points to the writer; the reader endpoint spreads connections over the readers.',
  [[10, 140, 460, 82, 'Shared storage: 6 copies in 3 AZs']],
  [['we', 90, 35, 'Writer endpoint'], ['re', 320, 35, 'Reader endpoint'], ['w', 90, 98, 'Writer'], ['r1', 260, 98, 'Reader 1'], ['r2', 380, 98, 'Reader 2'], ['s1', 90, 190, 'AZ a'], ['s2', 240, 190, 'AZ b'], ['s3', 390, 190, 'AZ c']],
  [['we', 'w'], ['re', 'r1'], ['re', 'r2'], ['w', 's1'], ['w', 's2'], ['w', 's3'], ['r1', 's2'], ['r2', 's3']]);
arch('sls', 480, 210, 'The classic serverless web app. No servers to patch, scales by itself, and costs close to nothing when nobody uses it.',
  [], [['u', 40, 105, 'User'], ['cf', 140, 45, 'CloudFront'], ['s3', 260, 45, 'S3 site'], ['ag', 140, 135, 'API Gateway'], ['co', 140, 190, 'Cognito'], ['l', 260, 135, 'Lambda'], ['d', 390, 95, 'DynamoDB'], ['q', 390, 170, 'SQS']],
  [['u', 'cf'], ['cf', 's3'], ['u', 'ag'], ['ag', 'co'], ['ag', 'l'], ['l', 'd'], ['l', 'q']]);
arch('ecs', 480, 245, 'ECS words: a task definition is the recipe, a task is a running copy, a service keeps N copies running, and a cluster is where they live. The task role gives your code permissions; the execution role lets ECS pull the image and write logs.',
  [[140, 14, 330, 218, 'ECS cluster'], [155, 46, 300, 118, 'Service: web (3 tasks)']],
  [['e', 62, 60, 'ECR image'], ['l', 62, 130, 'ALB'], ['t1', 205, 105, 'Task'], ['t2', 305, 105, 'Task'], ['t3', 405, 105, 'Task'], ['f', 230, 200, 'Fargate'], ['c', 365, 200, 'or EC2']],
  [['e', 't1'], ['l', 't1'], ['l', 't2', { curve: 30 }], ['t1', 'f'], ['t3', 'c']]);
arch('msg', 480, 215, 'Three shapes of messaging. A queue gives each message to one worker. A topic or event bus copies it to everyone. A stream is an ordered log that many can read again.',
  [[10, 14, 145, 188, 'Queue: SQS'], [167, 14, 145, 188, 'Pub/sub: SNS'], [324, 14, 145, 188, 'Stream: Kinesis']],
  [['a', 82, 65, 'messages'], ['b', 50, 155, 'W1'], ['c', 115, 155, 'W2'], ['d', 240, 65, 'topic'], ['e', 205, 155, 'A'], ['f', 275, 155, 'B'], ['g', 397, 65, '1 2 3 4 5'], ['h', 362, 155, 'A at 5'], ['i', 435, 155, 'B at 2']],
  [['a', 'b'], ['a', 'c'], ['d', 'e'], ['d', 'f'], ['g', 'h'], ['g', 'i']]);
arch('lake', 480, 245, 'A data lake: keep everything in S3, describe it once in the Glue Data Catalog, and let many engines query the same files. Lake Formation controls who sees which columns and rows.',
  [[165, 14, 150, 218, 'S3 data lake']],
  [['s', 60, 50, 'App streams'], ['d', 60, 120, 'Databases'], ['f', 60, 190, 'Files, SaaS'], ['r', 240, 60, 'Raw'], ['c', 240, 125, 'Clean'], ['g', 240, 195, 'Glue Catalog'], ['a', 405, 45, 'Athena'], ['e', 405, 105, 'EMR, Spark'], ['w', 405, 160, 'Redshift'], ['q', 405, 215, 'Amazon Quick']],
  [['s', 'r'], ['d', 'r'], ['f', 'r'], ['r', 'c'], ['c', 'a'], ['c', 'e'], ['c', 'w'], ['w', 'q']]);
arch('rag', 480, 210, 'RAG: search your own documents first, then give the model the question together with what was found. The model does not need to be retrained when a document changes.',
  [[10, 14, 460, 78, 'Once, and when documents change'], [10, 108, 460, 92, 'For every question']],
  [['d', 60, 60, 'Docs in S3'], ['e', 190, 60, 'Split + embed'], ['v', 330, 60, 'Vector store'], ['q', 60, 160, 'Question'], ['r', 190, 160, 'Find passages'], ['m', 330, 160, 'Model'], ['a', 430, 160, 'Answer']],
  [['d', 'e'], ['e', 'v'], ['q', 'r'], ['v', 'r'], ['r', 'm'], ['m', 'a']]);
arch('defence', 480, 200, 'Defence in depth: every layer assumes that the one before it may fail.',
  [[90, 12, 380, 178, 'Edge: Shield, WAF, CloudFront'], [150, 42, 310, 138, 'Network: subnets, SGs, NACLs, Network Firewall'], [210, 74, 240, 98, 'Identity: IAM roles, least privilege']],
  [['u', 42, 110, 'Internet'], ['a', 275, 130, 'App'], ['d', 385, 130, 'Data (KMS)']], [['u', 'a'], ['a', 'd']]);
arch('cicd', 480, 180, 'From commit to production without clicking in the console. Every environment comes from the same template, so test and production really are the same.',
  [], [['g', 45, 60, 'Git push'], ['p', 145, 60, 'CodeBuild'], ['t', 224, 60, 'Test'], ['a', 312, 60, 'Approval'], ['d', 425, 60, 'Prod stack'], ['c', 224, 140, 'CloudWatch alarm'], ['r', 400, 140, 'Roll back']],
  [['g', 'p'], ['p', 't'], ['t', 'a'], ['a', 'd'], ['d', 'c'], ['c', 'r'], ['r', 'd']]);
arch('dr2', 480, 260, 'Warm standby in two Regions. Data is copied all the time, and Route 53 moves users when health checks fail.',
  [[90, 60, 180, 188, 'Region 1 (active)'], [285, 60, 180, 188, 'Region 2 (small copy)']],
  [['r', 277, 28, 'Route 53'], ['a', 180, 105, 'ALB + 6 servers'], ['b', 375, 105, 'ALB + 1 server'], ['d1', 180, 165, 'Aurora writer'], ['d2', 375, 165, 'Aurora replica'], ['s1', 180, 220, 'S3'], ['s2', 375, 220, 'S3 copy'], ['u', 42, 28, 'Users']],
  [['u', 'r'], ['r', 'a'], ['r', 'b'], ['a', 'd1'], ['b', 'd2'], ['d1', 'd2'], ['s1', 's2']]);
arch('moving', 480, 235, 'Pick the migration tool by what you are moving.',
  [[10, 14, 130, 208, 'Your data centre'], [330, 14, 140, 208, 'AWS']],
  [['v', 75, 60, 'Servers'], ['d', 75, 110, 'Databases'], ['f', 75, 160, 'File shares'], ['p', 75, 205, 'SFTP users'], ['m', 235, 60, 'Transform MGN'], ['m2', 235, 110, 'DMS'], ['m3', 235, 160, 'DataSync'], ['m4', 235, 205, 'Transfer Family'], ['e', 400, 60, 'EC2'], ['r', 400, 110, 'RDS, Aurora'], ['s', 400, 182, 'S3, EFS, FSx']],
  [['v', 'm'], ['d', 'm2'], ['f', 'm3'], ['p', 'm4'], ['m', 'e'], ['m2', 'r'], ['m3', 's'], ['m4', 's']]);
})();
