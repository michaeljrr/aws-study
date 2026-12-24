/* Architecture diagrams for the design walkthroughs. */
(function () {
const { arch } = NCA;
arch('d-web', 480, 270, 'The standard answer. Learn to draw it in two minutes.', [[150, 14, 328, 242, 'VPC, 2 or 3 zones']],
  [['u', 60, 60, 'Users'], ['cf', 60, 130, 'CloudFront'], ['s3', 60, 205, 'S3 files'], ['al', 195, 130, 'ALB'], ['a1', 291, 90, 'App, zone a'], ['a2', 291, 170, 'App, zone b'], ['c', 410, 50, 'ElastiCache'], ['d', 410, 130, 'Aurora writer'], ['r', 410, 218, 'Aurora reader']],
  [['u', 'cf'], ['cf', 's3'], ['cf', 'al'], ['al', 'a1'], ['al', 'a2'], ['a1', 'c'], ['a1', 'd'], ['a2', 'd'], ['a2', 'r'], ['d', 'r']]);
arch('d-url', 480, 200, 'Reads are 100 times more frequent than writes, so the cache does most of the work.', [],
  [['u', 30, 100, 'User'], ['cf', 120, 100, 'CloudFront'], ['ag', 243, 100, 'API Gateway'], ['l1', 340, 50, 'Create'], ['l2', 340, 150, 'Redirect'], ['d', 435, 100, 'DynamoDB']],
  [['u', 'cf'], ['cf', 'ag'], ['ag', 'l1'], ['ag', 'l2'], ['l1', 'd'], ['l2', 'd']]);
arch('d-img', 480, 230, 'The upload never touches your servers, and a slow step never blocks the user.', [],
  [['u', 62, 60, 'Browser'], ['a', 62, 170, 'API (Lambda)'], ['s', 170, 60, 'S3 originals'], ['q', 275, 60, 'SQS'], ['w', 365, 60, 'Workers'], ['o', 425, 140, 'S3 results'], ['cf', 300, 195, 'CloudFront'], ['d', 335, 118, 'DLQ'], ['db', 175, 170, 'DynamoDB']],
  [['u', 'a'], ['u', 's'], ['s', 'q'], ['q', 'w'], ['w', 'o'], ['o', 'cf'], ['q', 'd'], ['a', 'db']]);
arch('d-sale', 480, 215, 'The queue changes a dangerous peak into steady work. The conditional write makes sure that nothing is sold twice.', [],
  [['u', 38, 60, 'Buyers'], ['cf', 130, 60, 'CloudFront'], ['ag', 245, 60, 'API Gateway'], ['r', 370, 60, 'Reserve item'], ['d', 434, 120, 'DynamoDB'], ['q', 365, 175, 'SQS orders'], ['w', 235, 175, 'Step Functions'], ['p', 85, 175, 'Payment, email']],
  [['u', 'cf'], ['cf', 'ag'], ['ag', 'r'], ['r', 'd'], ['r', 'q'], ['q', 'w'], ['w', 'p']]);
arch('d-chat', 480, 215, 'The table of connections tells the sender which open socket belongs to which user.', [],
  [['a', 40, 55, 'Alice'], ['b', 40, 160, 'Bob'], ['w', 160, 108, 'WebSocket API'], ['l', 280, 108, 'Lambda'], ['c', 405, 45, 'Connections'], ['m', 405, 108, 'Messages'], ['p', 405, 175, 'Push if offline']],
  [['a', 'w'], ['w', 'b'], ['w', 'l'], ['l', 'c'], ['l', 'm'], ['l', 'p'], ['l', 'w', { curve: 28 }]]);
arch('d-stream', 480, 225, 'One stream, two speeds: seconds for alarms, minutes for cheap storage and reports.', [],
  [['s', 45, 110, 'Devices'], ['k', 160, 110, 'Kinesis'], ['f', 275, 50, 'Flink'], ['h', 275, 170, 'Firehose'], ['o', 395, 25, 'OpenSearch'], ['n', 395, 80, 'SNS alarm'], ['s3', 370, 170, 'S3'], ['a', 440, 170, 'Athena']],
  [['s', 'k'], ['k', 'f'], ['k', 'h'], ['f', 'o'], ['f', 'n'], ['h', 's3'], ['s3', 'a']]);
arch('d-video', 480, 215, 'The video is cut into small pieces in several qualities. The player chooses the quality that the network can carry.', [],
  [['u', 45, 50, 'Uploader'], ['s', 150, 50, 'S3 source'], ['sf', 268, 50, 'Step Functions'], ['mc', 404, 50, 'MediaConvert'], ['o', 404, 130, 'S3 (HLS files)'], ['cf', 240, 130, 'CloudFront'], ['v', 80, 130, 'Viewers'], ['d', 240, 190, 'DynamoDB: titles']],
  [['u', 's'], ['s', 'sf'], ['sf', 'mc'], ['mc', 'o'], ['o', 'cf'], ['cf', 'v'], ['v', 'd']]);
arch('d-saas', 480, 230, 'Small customers share. Large or regulated customers get their own copy. The same code runs in both.', [[180, 14, 135, 200, 'Shared (pool)'], [330, 14, 140, 200, 'Own (silo)']],
  [['t', 78, 60, 'Tenants'], ['c', 78, 130, 'Cognito'], ['g', 78, 195, 'API + tenant ID'], ['a', 247, 80, 'App'], ['d', 247, 165, 'Shared table'], ['a2', 400, 80, 'App'], ['d2', 400, 165, 'Own database']],
  [['t', 'c'], ['c', 'g'], ['g', 'a'], ['g', 'a2'], ['a', 'd'], ['a2', 'd2']]);
})();
