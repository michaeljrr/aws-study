export default {
  id: 'disks', title: 'EBS, EFS, FSx and backup', tag: 'A disk for one, a folder for many',
  board: [['shape', 'box', 'Three shapes'], ['ebs', 'disk', 'EBS'], ['types', 'gear', 'EBS types'], ['snap', 'camera', 'Snapshots'], ['store', 'fire', 'Instance store'], ['efs', 'folder', 'EFS'], ['fsx', 'star', 'FSx'], ['gateway', 'gateway', 'Storage Gateway'], ['backup', 'safe', 'AWS Backup']],
  intro: [
    ['You upload an image to your website. You reload the page, and it is gone. Reload again, and it is back. Spooky!', ''],
    ['The reason is the wrong kind of storage. After nine pieces, you will find it in ten seconds.', 'pulse shape; @.6 pulse ebs; @1.2 pulse efs; @1.8 pulse backup'],
  ],
  chapters: [
    { t: 'Block, file, object', piece: 'shape', set: 'a disk -4.8 -0.6 Block; b folder 0 -0.6 File; c bucket 4.8 -0.6 Object', show: '',
      beats: [
        ['Storage comes in three shapes. ^ Block: an empty disk. The operating system formats it, and only one server uses it. That is EBS.', '', 'show a; note a EBS'],
        ['File: a shared folder. Many servers open it at the same time. ^ That is EFS, and FSx.', 'show b', 'note b EFS, FSx'],
        ['Object: whole things with a name, over HTTP. ^ That is S3. ^ So, first question, always: who needs this data? One server, many servers, or the whole world?', 'show c', 'note c S3', 'big One server · many servers · the world'],
      ], won: 'Piece one. Disk, folder, or bucket.' },
    { t: 'A disk with an address', piece: 'ebs', set: 's server -4.6 -0.6 Server, zone A; d disk 0 -0.6 EBS, zone A; t server.pink 4.8 -0.6 Server, zone B', show: 's d',
      beats: [
        ['EBS is a disk on the network. ^ The server stops, and the disk keeps everything. ^ The next server can take it over.', 'link s-d', 'mood s sleep; mood d happy', 'mood s ok; good d>s'],
        ['But the disk lives in one zone. ^ A server in zone B cannot use it. ^ You make a snapshot, and from that, a new disk in zone B.', 'show t', 'bad d>t; mood t sad; big EBS lives in ONE zone', 'big Snapshot → new volume there; good d>t #camera; mood t happy'],
        ['That was true for many years. Since 2026 you can also choose a multi-AZ volume, when you create it. ^ Then a second zone has a live copy.', 'big New: Multi-AZ volumes', 'big …but the exam still thinks: one zone'],
        ['You can make a disk bigger while it works. ^ You can never make it smaller.', 'size d 1.4; big Grow: yes, while running', 'size d 1; mood d wow; big Shrink: never'],
      ], won: 'Piece two. Your disk stays, but it stays in its zone.' },
    { t: 'Fast disks, wide disks', piece: 'types', set: 'b bars -3 -0.4 4 IOPS, small reads and writes; c bars 4 -0.4 2 Price', show: 'b',
      beats: [
        ['The default is gp3, a normal SSD. ^ You choose size and speed separately. ^ The old gp2 is about twenty percent more expensive, and its speed depends on its size. Move away.', 'names b gp3, io2, st1, sc1; bars b 4 0.1 0.1 0.1', 'big gp3: size and speed apart', 'show c; names c gp2, gp3; bars c 8 6.4; barcolor c 1 green'],
        ['For the critical database: io2, up to 256,000 operations per second.', 'hide c; bars b 4 10 0.1 0.1; barcolor b 1 purple; big io2: critical databases'],
        ['And two old-style hard disks. st1 is made for long, sequential reading, such as logs. ^ sc1 is the cheapest. ^ But you cannot start a computer from them. Boot disk? SSD only.', 'bars b 4 10 0.8 0.1; barcolor b 2 orange; big st1: long sequential reads', 'bars b 4 10 0.8 0.5; barcolor b 3 gray', 'big HDD is never a boot disk'],
        ['Your disk is fast, but everything is slow? ^ The server has its own limit for EBS. The lower limit wins. ^ A sports car on a village road.', 'big Fast disk, still slow?', 'big The instance type has a limit, too', 'shake'],
      ], won: 'Piece three. gp3 for most, io2 for the critical, st1 for the long stream.' },
    { t: 'Only the changes', piece: 'snap', set: 'g grid -0.5 -0.6 4x5x1.7', show: 'g',
      beats: [
        ['A snapshot is a photo of your disk, stored in S3. ^ The first one copies all blocks. ^ The second one, only what has changed.', 'row g 0 .purple , A, B, C, D', 'row g 1 .blue Snap 1, A, B, C, D; tint g 1,* green; tint g 1,0 blue', 'row g 2 .blue Snap 2, –, B2; tint g 2,2 green'],
        ['And the third, again, only the changes. ^ Three photos, but you pay for six blocks, not for twelve.', 'row g 3 .blue Snap 3, –, –, –, D2; tint g 3,4 green', 'big 6 blocks, not 12'],
        ['Now delete the first one. Is the chain broken? ^ No! AWS keeps every block that a later photo still needs. ^ You can always restore the full disk.', 'tint g 1,* gray', 'tint g 1,1 green; tint g 1,3 green', 'big Delete any snapshot, safely'],
        ['One surprise. A disk from a snapshot is slow at first. ^ The blocks arrive only when you touch them. ^ Fast Snapshot Restore solves that, for a price.', 'big New volume: slow at first', 'pulse g', 'big Fast Snapshot Restore'],
      ], won: 'Piece four. Each photo stores only what is new.' },
    { t: 'The fastest, and the most forgetful', piece: 'store', set: 's server -3.4 0 Server; d fire 1 0 Instance store; r server.green 5 0 Other server', show: 's d', sky: 'dusk',
      beats: [
        ['Some servers have a disk inside the same metal box. No network in between. ^ Millions of operations per second. Nothing is faster.', 'link s-d orange', 'flood s>d 16; mood d happy; big Instance store: millions of IOPS'],
        ['Then you stop the server. ^ And everything is gone. Forever.', 'mood s sleep', 'mood d dead; boom d; big Stop = data gone'],
        ['So who would use that? ^ Caches, temporary files, and systems that copy the data themselves, like Cassandra. ^ The rule: only if you can lose any server, at any time.', 'mood * ok', 'show r; good d>r copy', 'big Only if you can lose it'],
      ], won: 'Piece five. Fast as fire, and gone like smoke.' },
    { t: 'The shared folder', piece: 'efs', set: 'a server -5 -2 Zone A; b server.pink -5 2.4 Zone B; e folder 0 0 EFS; l lambda 5 -2 Lambda; c container 5 2.4 Container', show: 'a b', sky: 'mint',
      beats: [
        ['Back to our ghost. Two servers, and each has its own disk. ^ The image was saved on server A. ^ Server B has never seen it. That is why the image comes and goes!', '', 'note a cat.jpg', 'note b no cat; mood b sad; big Two disks, two truths'],
        ['EFS is one folder for all of them, over many zones. ^ It grows and shrinks by itself. ^ Lambda and containers can open it as well.', 'show e; note a ; note b ; note e cat.jpg; good a>e; good b>e; mood b happy', 'size e 1.25; @.8 size e 1; big Grows by itself', 'show l c; good l>e; good c>e'],
        ['Remember one word: Linux. ^ EFS speaks NFS, and Windows servers are not supported. ^ And move old files to the cheaper classes, with a lifecycle rule. That saves up to ninety-five percent.', 'big EFS = Linux', 'mood e wow; big No Windows', 'big Lifecycle → IA, Archive'],
      ], won: 'Piece six. Many Linux servers, one folder: EFS.' },
    { t: 'Four specialists', piece: 'fsx', set: 'w screen -5.4 -0.6 Windows; l rocket -1.8 -0.6 Lustre; n building 1.8 -0.6 NetApp ONTAP; z box 5.4 -0.6 OpenZFS', show: '',
      beats: [
        ['When a normal folder is not enough, there is FSx, with four specialists. ^ Windows File Server: shared drives, SMB, Active Directory.', '', 'show w; big Windows, SMB → FSx for Windows'],
        ['Lustre: extremely fast, for supercomputers and AI. ^ Your expensive graphics cards wait for data from S3? Put Lustre between them.', 'show l; big HPC, AI training → Lustre', 'pulse l; mood l happy'],
        ['NetApp ONTAP speaks to Linux and to Windows at the same time. ^ And OpenZFS is for people who already have ZFS.', 'show n; big NFS and SMB together → ONTAP', 'show z; big Existing ZFS → OpenZFS'],
      ], won: 'Piece seven. Listen for the word: Windows, HPC, NetApp, or ZFS.' },
    { t: 'A bridge to the office', piece: 'gateway', set: 'o house -5.4 0 Office; f folder -1.6 -2.4 File Gateway; v disk 1.4 -0.2 Volume Gateway; t queue -1.6 3 Tape Gateway; s bucket 5 0 AWS', show: 'o s',
      beats: [
        ['Your office still has old programs, and they do not know S3. ^ Storage Gateway is a translator. ^ File Gateway looks like a shared folder. But behind it, the files are in S3.', 'mood o sad', 'big Storage Gateway', 'show f; good o>f>s; mood o happy'],
        ['Volume Gateway looks like a disk. ^ And Tape Gateway pretends to be a machine with tapes. ^ Your backup program is from 1998, and it is still happy.', 'show v; good o>v>s', 'show t; good o>t>s; big Backup software with tapes', 'mood t happy'],
        ['Do you want to use the data from both sides? Gateway. ^ Do you just want to move it, once or every night? ^ Then it is DataSync.', 'big Use from both sides → Gateway', '', 'big Move it → DataSync'],
      ], won: 'Piece eight. The gateway translates, DataSync moves.' },
    { t: 'Backups that nobody can delete', piece: 'backup', set: 'a db -5.8 -2 Databases; b disk -3.6 -0.2 Disks; c folder -5.8 2.4 Folders; k umbrella -0.4 0.4 AWS Backup; v safe 3.6 0.4 Vault, other account; t medal 6.2 3.2 Restore test', show: 'a b c',
      beats: [
        ['Databases, disks, folders. Each has its own backup button, and somebody always forgets one. ^ AWS Backup has one plan for all of them.', '', 'show k; good a>k; good b>k; good c>k'],
        ['It copies to another Region, and to another account. ^ Vault Lock makes sure that nobody can delete it.', 'show v; good k>v', 'glow v green; big Vault Lock'],
        ['And now the sentence that separates juniors from seniors. ^ A backup that you have never restored is only a hope. ^ So restore it automatically, every month, and measure how long it takes.', '', 'big An untested backup is only a hope', 'show t; good v>t; mood * happy'],
      ], won: 'Piece nine. One plan, another account, and a tested restore.' },
  ],
  finale: [
    ['Now see the whole shelf. First, the shape. ^ One server: EBS, ^ in the right type, ^ with photos of its changes.', 'glow shape green; pulse shape', 'send shape>ebs; glow ebs green', 'send ebs>types; glow types green', 'send types>snap; glow snap green'],
    ['The fastest one forgets everything. ^ Many Linux servers share EFS, ^ and the specialists wait in FSx.', 'glow store green; pulse store', 'glow efs green; pulse efs', 'send efs>fsx; glow fsx green'],
    ['The office comes over the gateway, ^ and one safe protects it all.', 'glow gateway green; pulse gateway', 'glow backup green; pulse backup'],
    ['And our ghost image? ^ Put the uploads on EFS. Or even better, in S3, with CloudFront in front. ^ Then your servers hold nothing, and you can throw them away without crying.', '', 'big Shared uploads → EFS, better S3', 'mood * happy; confetti'],
  ],
  outro: 'Ghost caught. Next to the disks live the databases, and they have their own stories.',
};
