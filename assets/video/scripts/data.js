export default {
  id: 'data', title: 'Analytics and data lakes', tag: 'From a billion clicks to one useful chart',
  board: [['oltp', 'scale', 'Two worlds'], ['collect', 'log', 'Collect'], ['lake', 'bucket', 'The lake'], ['glue', 'gear', 'Glue'], ['athena', 'search', 'Athena'], ['redshift', 'db', 'Redshift'], ['govern', 'lock', 'Lake Formation'], ['show', 'screen', 'Dashboards'], ['trust', 'medal', 'Good numbers']],
  intro: [
    ['Your boss asks: what did our customers buy on rainy Mondays? The data is there, somewhere, in a billion lines.', ''],
    ['There are many services with strange names. But they all stand along one river. Nine pieces, from the source to the chart.', 'send collect>lake; @.5 send lake>glue; @1 send glue>athena; @1.5 send athena>show'],
  ],
  chapters: [
    { t: 'Two different worlds', piece: 'oltp', set: 'a db -4.6 0 Shop database; b db.orange 4.6 0 Analytics; u user -4.6 3.4 Customer; m user.blue 4.6 3.4 Boss', show: 'a u',
      beats: [
        ['A shop database does small things, very often. Show me order 42. Change this address. ^ That world is called OLTP.', 'send u>a order 42; good a>u', 'big OLTP: many small reads and writes'],
        ['The boss asks one question about ten million rows. ^ On the shop database? ^ Then the shop stands still, while the boss waits.', 'show m; send m>a rainy Mondays?', 'flood m>a 20; mood a sad', 'mood u angry; big Never on production!'],
        ['Analytics is its own world. OLAP. ^ Separate systems, made to read millions of rows for one answer.', 'mood a ok; mood u ok; show b; good m>b', 'good b>m; mood m happy; big OLAP: few, but giant questions'],
      ], won: 'Piece one. Do not count your stock while the customers are paying.' },
    { t: 'Collecting', piece: 'collect', set: 'p phone -6 -2.4 Clicks; s cloud -3.8 0 SaaS; d db -6 2.6 Database; k log -1.4 -2.4 Kinesis, Firehose; f plug 1 0 AppFlow; z bolt -1.4 2.6 DMS, zero-ETL; b bucket 5 0.2 S3', show: 'b',
      beats: [
        ['Data comes from everywhere. Clicks and sensors arrive as a stream. ^ Kinesis, or Firehose, if you want no code.', 'show p', 'show k; good p>k>b'],
        ['Salesforce, or Slack? ^ AppFlow brings it over, without code.', 'show s', 'show f; good s>f>b'],
        ['And your own database? ^ DMS copies every change. Or zero-ETL, which does it all alone, for example from Aurora to Redshift.', 'show d', 'show z; good d>z>b; big Zero-ETL: no pipeline to build'],
      ], won: 'Piece two. Streams, SaaS, databases. Everything flows to S3.' },
    { t: 'The lake', piece: 'lake', sky: 'mint', set: 'r bucket.gray -5 0 Raw; c bucket.teal 0 0 Clean; g bucket.yellow 5 0 Ready', show: 'r',
      beats: [
        ['The centre of everything is S3. We call it a data lake. ^ First, keep the raw data, exactly as it came. ^ Never change it. If you make a mistake later, you can start again.', '', 'note r never touch', 'glow r green'],
        ['Then a clean copy, ^ and then small, ready tables for people.', 'show c; good r>c', 'show g; good c>g; mood g happy'],
        ['But a normal file cannot change one single row. Delete Mia’s data, says the law. ^ Apache Iceberg turns files into real tables, with changes and history. ^ S3 Tables does that for you. Lake and warehouse together: a lakehouse.', 'big Delete one row in a file?', 'big Apache Iceberg = tables on files', 'big S3 Tables → lakehouse'],
      ], won: 'Piece three. Raw, clean, ready. And Iceberg for real tables.' },
    { t: 'Order in the files', piece: 'glue', set: 'b bucket -5 0 Files; c bug.green -1.6 -2 Crawler; k book 2.4 -2 Data Catalog; j gear -1.6 2.4 Glue job; o bucket.teal 5 1.6 Parquet', show: 'b',
      beats: [
        ['Files alone say nothing. Which columns do they have? ^ A Glue crawler walks through them, finds out, ^ and writes it into the data catalog. The table of contents for your lake.', '', 'show c; good b>c', 'show k; good c>k; big Glue Data Catalog'],
        ['A Glue job cleans and changes the data. It is Spark, without servers. ^ And if you want your own big Spark cluster, with all the buttons, take EMR.', 'show j o; good b>j>o; big Glue = serverless ETL', 'big EMR = your own big clusters'],
        ['The job reads old data again, every night? ^ Turn on job bookmarks. Then it remembers its place.', 'mood j wow; big Reads everything again?', 'mood j happy; big Job bookmarks'],
      ], won: 'Piece four. The catalog knows, the job cleans.' },
    { t: 'Ask the files', piece: 'athena', set: 'u user -5.6 0 You; a search -2.4 0 Athena; b bars 3.4 0 4 GB read for the same answer', show: 'u a',
      beats: [
        ['Athena is a small miracle. You write SQL, and it reads the files in S3. No server, no loading. ^ You pay about five dollars per terabyte that it reads. ^ So the art is to read less.', 'send u>a SELECT …', 'big ~$5 per TB read', 'big Read less = pay less'],
        ['Watch. One year of logs, as text. A thousand gigabytes. ^ Put them into folders by date, and ask for one month. About eighty are left.', 'show b; names b text, by date, columns, zipped; bars b 10 0.1 0.1 0.1; barcolor b 0 red; big 1,000 GB', 'bars b 10 3.6 0.1 0.1; barcolor b 1 orange; big Partitions by date: ~80 GB'],
        ['Then store it by columns, as Parquet. It reads only the columns that you need. ^ And compressed. ^ The same answer, for a few cents.', 'bars b 10 3.6 1.6 0.1; barcolor b 2 yellow; big Parquet: only the columns you need', 'bars b 10 3.6 1.6 0.8; barcolor b 3 green', 'big Partition · Parquet · compress; mood u happy'],
        ['The opposite trap: a million tiny files. ^ Opening each one takes time. ^ Join them into files of at least a hundred and twenty-eight megabytes.', 'mood a sad; big Millions of tiny files', 'slow u>a', 'big Join to ≥ 128 MB; mood a happy'],
      ], won: 'Piece five. Partition, Parquet, compress.' },
    { t: 'The warehouse', piece: 'redshift', set: 'u crowd -5.6 0 200 analysts; a db.orange 0 -2.2 Node 1; b db.orange 3.4 0.2 Node 2; c db.orange 0 2.8 Node 3', show: '*',
      beats: [
        ['Two hundred people ask complex questions, the whole day. ^ Then you want a warehouse: Redshift. ^ Many nodes work on one question, each on its part.', '', 'big Redshift = data warehouse', 'send u>a; send u>b; send u>c; @1.2 good a>u; @1.2 good b>u; @1.2 good c>u'],
        ['The distribution key says which node gets which row. ^ Choose it badly, and one node has all the work.', 'big Distribution key: which node?', 'mood a dead; note a 90% of the rows; mood b sleep; mood c sleep'],
        ['Tables that you often join should have the same key. Then the rows already lie together. ^ And the sort key lets it skip whole blocks.', 'mood * happy; note a ; big Joined tables: same key', 'big Sort key: skip blocks'],
        ['So, Athena or Redshift? ^ Sometimes, unknown questions, no setup: Athena. ^ All day, many people, big joins: Redshift. And Redshift can read S3 as well. That is Spectrum.', '', 'big Now and then → Athena', 'big All day, many users → Redshift'],
      ], won: 'Piece six. Rare questions: Athena. Constant questions: Redshift.' },
    { t: 'Not everybody may see everything', piece: 'govern', sky: 'dusk', set: 'g grid -1 -0.6 3x4x2.2 Staff; a user -5.8 0 HR; b user.blue 5.4 0 Analyst', show: 'g a',
      beats: [
        ['This table has a column with salaries. ^ HR may see it. The analyst may not. ^ How do you do that, when it is only a file in a bucket? A bucket policy knows files. It does not know columns.', 'row g 0 .purple Name, City, Team, Salary; row g 1 Mia, Rome, Web, 72k; row g 2 Ben, Oslo, Data, 69k; tint g 1,3 yellow; tint g 2,3 yellow', 'good g>a; show b; mood b wow', 'big A bucket policy only knows files'],
        ['Lake Formation knows databases, tables, columns and even rows. ^ The analyst gets the table, without the salary. ^ One place for all the rules.', 'big Lake Formation', 'good g>b; cell g 1,3 .dark ✕; cell g 2,3 .dark ✕; mood b happy', 'big Columns, rows, tags'],
      ], won: 'Piece seven. Column level access? Lake Formation.' },
    { t: 'Showing it', piece: 'show', set: 'd db -5 -1 Ready data; q screen 0 -1 Amazon Quick; o search 4.8 -1 OpenSearch; b user 0 3 Boss', show: 'd',
      beats: [
        ['At the end stands a person who wants a picture. ^ Amazon Quick makes the dashboards. In older questions, it is called QuickSight.', '', 'show q b; good d>q>b; mood b happy; big Amazon Quick (was QuickSight)'],
        ['To search in text and logs, use OpenSearch. ^ And if the dashboard must be live, to the second? ^ Then Firehose and S3 are too slow. Take Kinesis, Flink and OpenSearch.', 'show o; good d>o', 'big Live, in seconds?', 'big Kinesis → Flink → OpenSearch'],
      ], won: 'Piece eight. A picture for the boss.' },
    { t: 'Can you trust it?', piece: 'trust', set: 'r bucket.gray -5 0 Raw; j gear -1 0 Job; c shield 2 -2.4 Checks; o bucket.yellow 5 0 Result; b user 5 3.4 Boss', show: 'r j o b',
      beats: [
        ['One morning, the chart says: sales minus ninety percent. The boss is pale. ^ Nothing happened. Half of the data came too late.', 'mood b wow; mood o sad', 'note r late!'],
        ['Professionals check the data, before they show it. ^ How many rows? Any empty fields? Are the numbers possible?', 'note r ; show c; big Glue Data Quality', 'good c>j; big Rows · nulls · ranges'],
        ['And a job must be repeatable. ^ Do not add rows at the end, or a second run counts everything twice. ^ Overwrite the whole day. Then you can run it as often as you like.', 'big Repeatable jobs', 'bad j>o +rows; mood o wow', 'good j>o whole day; mood * happy; big Overwrite the partition, never append'],
      ], won: 'Piece nine. Check, and make it repeatable.' },
  ],
  finale: [
    ['And now, the rainy Mondays. The shop keeps working, in its own world. ^ The clicks are collected, ^ and land in the lake.', 'glow oltp green; pulse oltp', 'send oltp>collect; glow collect green', 'send collect>lake; glow lake green'],
    ['Glue cleans and describes them. ^ Athena answers the first question, ^ Redshift the next thousand.', 'send lake>glue; glow glue green', 'send glue>athena; glow athena green', 'send athena>redshift; glow redshift green'],
    ['Lake Formation hides what is private, ^ the dashboard shows the answer, ^ and the checks make sure that it is true.', 'glow govern green; pulse govern', 'send redshift>show; glow show green', 'glow trust green; pulse trust'],
    ['For the exam, learn this one line. ^ Firehose, to Parquet, in S3, by date. Glue catalog. Athena. Quick. ^ No servers anywhere. It is the answer to: a clickstream, daily reports, and as little work as possible.', '', 'big Firehose → S3 → Glue → Athena → Quick', 'mood * happy; confetti'],
  ],
  outro: 'You can now ask your data anything. Or you let a machine ask.',
};
