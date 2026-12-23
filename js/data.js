/* ===========================================================
   校园拾遗 · 静态数据层
   内容：7 类物品分类 / 16 个常用地点 / 平台公告 / 线下服务点 /
        21 条贴近真实校园场景的脱敏种子记录
   说明：种子记录中的姓名均为「姓 + *」形式，联系方式为内线或
        部分打码号码，不含完整手机号与真实证件信息。
   =========================================================== */

window.CATEGORIES = [
  { id: 'card',    name: '证件卡类', icon: '💳', desc: '校园卡、身份证' },
  { id: 'key',     name: '钥匙门禁', icon: '🔒', desc: '宿舍、车钥匙' },
  { id: 'digital', name: '电子数码', icon: '🎧', desc: '耳机、手机、U盘' },
  { id: 'book',    name: '书籍文具', icon: '📚', desc: '教材、笔记本' },
  { id: 'daily',   name: '生活用品', icon: '🥤', desc: '水杯、雨伞、背包' },
  { id: 'cloth',   name: '衣物配饰', icon: '👓', desc: '眼镜、帽子、外套' },
  { id: 'other',   name: '其他物品', icon: '📦', desc: '其他遗失物品' }
];


/* 分类默认插画（发布页未上传图片时使用） */
window.CATEGORY_IMAGES = {
  card: 'img/card.svg',
  key: 'img/keys.svg',
  digital: 'img/earbuds.svg',
  book: 'img/book.svg',
  daily: 'img/bottle.svg',
  cloth: 'img/glasses.svg',
  other: 'img/backpack.svg'
};

window.LOCATIONS = [
  '图书馆', '第一教学楼', '第二教学楼', '第三教学楼', '第一食堂', '第二食堂',
  '校园超市', '宿舍区', '体育馆', '田径场', '学生活动中心', '实验楼',
  '校医院', '校门口', '公交站', '其他区域'
];

window.NOTICES = [
  { date: '2026-12-23', text: '图书馆一楼服务台新增夜间保管窗口，20:00 后拾获物品可交至东门保卫处值班室。' },
  { date: '2026-12-21', text: '期末周证件类物品遗失较多，认领时请携带本人学生证或身份证，不接受代领。' },
  { date: '2026-12-18', text: '平台所有登记、保管与认领服务全程免费，任何索要押金、手续费的行为均为诈骗。' }
];

window.SERVICE_POINTS = [
  { name: '图书馆一楼服务台', time: '每日 8:00 - 22:00', tel: '内线 8216', note: '证件卡类、书籍文具集中保管点' },
  { name: '第一食堂一楼值班窗口', time: '每日 6:30 - 20:00', tel: '内线 8305', note: '餐具、水杯、饭卡套等生活用品' },
  { name: '保卫处值班室（东门）', time: '24 小时', tel: '内线 8110', note: '贵重物品与大件物品，夜间统一接收' }
];

window.SEED_ITEMS = [
  {
    id: 'SW20261223001', type: 'found', category: 'card',
    title: '校园一卡通（卡面姓名李*然，尾号4821）',
    description: '今天上午在图书馆三楼自习区整理桌面时发现，卡片夹在一本蓝色文件夹里，已交至图书馆一楼服务台保管。',
    features: '姓名李*然、卡号尾号4821、蓝色卡套、卡面有轻微磨损',
    time: '2026-12-23 09:40', location: '图书馆', detailLocation: '三楼自习区靠窗座位',
    contactName: '图书馆服务台', contactPhone: '内线 8216', contactWechat: '',
    status: 'pending', views: 96, createdAt: '2026-12-23 10:05',
    image: 'img/card.svg', source: '图书馆服务台',
    verifyNote: '请说明卡套颜色、卡面姓名与学号后四位，本人到服务台当面核验。'
  },
  {
    id: 'SW20261223002', type: 'lost', category: 'card',
    title: '学生证（姓名王*，2026级计算机类）',
    description: '昨天下午在第二教学楼 305 上完课去食堂，回到宿舍发现学生证不见了，可能掉在教室后排或楼梯口，里面有本学期注册章。',
    features: '姓名王*、2026级计算机类、内有注册章、封面有折痕',
    time: '2026-12-22 17:30', location: '第二教学楼', detailLocation: '305 教室后排至一楼楼梯口',
    contactName: '王同学', contactPhone: '138****6621', contactWechat: 'wxid_****0427',
    status: 'pending', views: 41, createdAt: '2026-12-23 08:20',
    image: 'img/card.svg', source: '同学发布',
    verifyNote: '请说明学生证上的姓名与专业，联系时请先发送短信说明拾获地点。'
  },
  {
    id: 'SW20261223003', type: 'found', category: 'key',
    title: '一串宿舍钥匙（三把，挂蓝色门禁扣）',
    description: '中午在第一食堂二楼收盘处捡到一串钥匙，三把钥匙挂在蓝色门禁扣上，已交到食堂一楼值班窗口，请失主尽快认领。',
    features: '三把钥匙、蓝色门禁扣、其中一把贴有白色标签',
    time: '2026-12-22 18:10', location: '第一食堂', detailLocation: '二楼收盘处',
    contactName: '食堂值班窗口', contactPhone: '内线 8305', contactWechat: '',
    status: 'pending', views: 72, createdAt: '2026-12-23 07:50',
    image: 'img/keys.svg', source: '第一食堂值班窗口',
    verifyNote: '请说明钥匙数量、门禁扣颜色与标签内容，认领时需登记宿舍楼号。'
  },
  {
    id: 'SW20261223004', type: 'lost', category: 'digital',
    title: '丢失黑色无线蓝牙耳机（带白色充电盒）',
    description: '中午在一食堂刷卡买饭后发现耳机盒不见了，回座位找过没有找到，盒子里有一枚学校社团的纪念贴纸，耳机是黑色的。',
    features: '黑色耳机、白色充电盒、盒盖内侧有社团贴纸',
    time: '2026-12-23 10:20', location: '第一食堂', detailLocation: '一楼靠窗第四排座位',
    contactName: '陈同学', contactPhone: '151****3082', contactWechat: 'chen_****',
    status: 'pending', views: 64, createdAt: '2026-12-23 10:52',
    image: 'img/earbuds.svg', source: '同学发布',
    verifyNote: '请描述充电盒内贴纸图案与耳机连接名称，核实后当面交还。'
  },
  {
    id: 'SW20261223005', type: 'lost', category: 'digital',
    title: '丢失头戴式降噪耳机（黑色，Sony WH-1000XM4）',
    description: '在图书馆四楼靠南窗自习位看书时取下放在椅子上，闭馆前离开时忘记带走，回来查找已经不见了，耳机梁上有一处小划痕。',
    features: '黑色头戴式、右耳罩内侧编号模糊、头梁有划痕、配灰色收纳袋',
    time: '2026-12-22 16:10', location: '图书馆', detailLocation: '四楼靠南窗自习位',
    contactName: '刘同学', contactPhone: '186****7719', contactWechat: 'liu_****',
    status: 'pending', views: 194, createdAt: '2026-12-23 09:05',
    image: 'img/headphone.svg', source: '同学发布',
    verifyNote: '请说明耳机型号、收纳袋颜色与划痕位置，必要时可现场开机核验配对记录。'
  },
  {
    id: 'SW20261223006', type: 'found', category: 'book',
    title: '高等数学教材（上册，扉页写有姓名缩写 L.H.）',
    description: '晚自习结束后在第三教学楼 207 教室清理桌面时发现，教材里夹着几张手写公式推导的草稿纸，已交至教学楼一楼值班室。',
    features: '高数上册、扉页姓名缩写 L.H.、内页有荧光笔标记、夹草稿纸',
    time: '2026-12-22 20:30', location: '第三教学楼', detailLocation: '207 教室第三排',
    contactName: '教学楼值班室', contactPhone: '内线 8402', contactWechat: '',
    status: 'pending', views: 39, createdAt: '2026-12-23 08:35',
    image: 'img/book.svg', source: '第三教学楼值班室',
    verifyNote: '请说明扉页姓名缩写与书内标记位置，核对后可当场领回。'
  },
  {
    id: 'SW20261223007', type: 'found', category: 'daily',
    title: '保温杯（银色，杯身贴有卡通贴纸）',
    description: '昨天闭馆前在图书馆二楼阅览区捡到一个银色保温杯，杯身贴着一张卡通猫咪贴纸，杯盖有轻微磕碰，已放在一楼服务台。',
    features: '银色不锈钢、卡通猫咪贴纸、杯盖有磕碰、容量约 500ml',
    time: '2026-12-22 21:00', location: '图书馆', detailLocation: '二楼阅览区 12 号桌',
    contactName: '图书馆服务台', contactPhone: '内线 8216', contactWechat: '',
    status: 'pending', views: 61, createdAt: '2026-12-23 09:15',
    image: 'img/bottle.svg', source: '图书馆服务台',
    verifyNote: '请说明贴纸图案与杯内是否有茶隔，工作人员核对后当面交还。'
  },
  {
    id: 'SW20261222001', type: 'found', category: 'card',
    title: '身份证（姓名张*，尾号3728）',
    description: '中午在第一食堂一楼餐桌上捡到一张身份证，已交至食堂值班窗口，证件类物品请本人携带学生证前来核验领取。',
    features: '姓名张*、证件尾号3728、发证地为省内某市',
    time: '2026-12-22 12:20', location: '第一食堂', detailLocation: '一楼 8 号餐桌',
    contactName: '食堂值班窗口', contactPhone: '内线 8305', contactWechat: '',
    status: 'pending', views: 58, createdAt: '2026-12-22 19:10',
    image: 'img/card.svg', source: '第一食堂值班窗口',
    verifyNote: '证件类物品必须本人到场，出示学生证并说明证件尾号，不得代领。'
  },
  {
    id: 'SW20261222002', type: 'lost', category: 'card',
    title: '校园一卡通（蓝色卡套，尾号1906）',
    description: '昨晚从图书馆回宿舍区，路上刷门禁后随手放进口袋，今早发现卡不见了，卡套是深蓝色的，里面还夹着一张借书凭条。',
    features: '深蓝色卡套、卡号尾号1906、夹有借书凭条',
    time: '2026-12-21 21:40', location: '宿舍区', detailLocation: '图书馆至 5 号宿舍楼沿路',
    contactName: '赵同学', contactPhone: '137****2258', contactWechat: '',
    status: 'pending', views: 33, createdAt: '2026-12-22 08:05',
    image: 'img/card.svg', source: '同学发布',
    verifyNote: '请说明卡套颜色与借书凭条上的书名，核实后当面归还。'
  },
  {
    id: 'SW20261222003', type: 'lost', category: 'key',
    title: '宿舍门钥匙（单把，橙色挂绳）',
    description: '上午在图书馆三楼自习，中午离开时发现放在桌上的宿舍钥匙不见了，钥匙上系着橙色编织挂绳，可能被书压住带走了。',
    features: '单把钥匙、橙色编织挂绳、钥匙柄有磨损',
    time: '2026-12-22 10:00', location: '图书馆', detailLocation: '三楼自习区东侧',
    contactName: '孙同学', contactPhone: '159****4403', contactWechat: 'sun_****',
    status: 'pending', views: 27, createdAt: '2026-12-22 15:30',
    image: 'img/keys.svg', source: '同学发布',
    verifyNote: '请说明挂绳颜色与钥匙柄特征，必要时可联系宿管协助确认。'
  },
  {
    id: 'SW20261222004', type: 'found', category: 'digital',
    title: '拾获白色无线耳机充电盒及耳机一副',
    description: '晚自习下课后在第一教学楼 205 教室最后一排桌洞里发现，已拍照登记并暂存在学生事务大厅，请失主描述细节后认领。',
    features: '白色充电盒、耳机一对、盒盖有细小划痕、无保护套',
    time: '2026-12-22 15:55', location: '第一教学楼', detailLocation: '205 教室最后一排桌洞',
    contactName: '学生事务大厅', contactPhone: '内线 8501', contactWechat: '',
    status: 'pending', views: 183, createdAt: '2026-12-22 20:40',
    image: 'img/earbuds.svg', source: '学生事务大厅',
    verifyNote: '请说明耳机连接时显示的名称与充电盒划痕位置，勿仅凭外观领取。'
  },
  {
    id: 'SW20261222005', type: 'found', category: 'digital',
    title: 'U盘（银灰色，32G，挂蓝色小挂绳）',
    description: '下午在实验楼 302 机房下课后，在主机箱上发现一个 U 盘，里面有课程作业文件夹，已交由实验楼管理室登记保管。',
    features: '银灰色金属外壳、32G、蓝色小挂绳、贴有课程编号标签',
    time: '2026-12-22 09:10', location: '实验楼', detailLocation: '302 机房 18 号机位',
    contactName: '实验楼管理室', contactPhone: '内线 8612', contactWechat: '',
    status: 'resolved', views: 88, createdAt: '2026-12-22 11:20',
    image: 'img/usb.svg', source: '实验楼管理室',
    verifyNote: '请说明盘内文件夹名称，管理员核对后归还；已归还的记录仅作留档。'
  },
  {
    id: 'SW20261222006', type: 'lost', category: 'daily',
    title: '黑色折叠伞（伞柄缠红色胶带）',
    description: '早上上课把伞放在第一教学楼一楼伞架，中午下课时发现被人拿错了，伞柄处缠了一圈红色胶带，伞面是纯黑色。',
    features: '黑色折叠伞、伞柄红色胶带、伞骨有一处修补',
    time: '2026-12-22 08:30', location: '第一教学楼', detailLocation: '一楼大厅伞架',
    contactName: '周同学', contactPhone: '135****9016', contactWechat: '',
    status: 'pending', views: 52, createdAt: '2026-12-22 17:05',
    image: 'img/umbrella.svg', source: '同学发布',
    verifyNote: '请说明胶带缠绕位置与伞骨修补痕迹，避免误领同款雨伞。'
  },
  {
    id: 'SW20261222007', type: 'found', category: 'daily',
    title: '蓝色双肩包（内有充电宝与水杯）',
    description: '中午在校园超市门口捡到一个蓝色双肩包，包内有充电宝、水杯和一叠打印资料，已交至超市收银台，请失主尽快认领。',
    features: '蓝色双肩包、黑色拉链、充电宝为白色、水杯为透明玻璃杯',
    time: '2026-12-22 12:10', location: '校园超市', detailLocation: '超市入口休息椅',
    contactName: '校园超市收银台', contactPhone: '内线 8702', contactWechat: '',
    status: 'pending', views: 77, createdAt: '2026-12-22 12:45',
    image: 'img/backpack.svg', source: '校园超市',
    verifyNote: '请说明包内资料上的课程名称与充电宝容量，核对后登记领取。'
  },
  {
    id: 'SW20261222008', type: 'found', category: 'cloth',
    title: '黑框眼镜（度数较高，右镜腿有划痕）',
    description: '下午在第三教学楼 401 上课时，前排桌洞里发现一副黑框眼镜，没有眼镜盒，已交给教学楼值班室保管，请失主描述特征认领。',
    features: '黑色全框、镜片度数较高、右镜腿内侧有划痕、无眼镜盒',
    time: '2026-12-21 16:40', location: '第三教学楼', detailLocation: '401 教室前排桌洞',
    contactName: '教学楼值班室', contactPhone: '内线 8402', contactWechat: '',
    status: 'pending', views: 46, createdAt: '2026-12-22 09:50',
    image: 'img/glasses.svg', source: '第三教学楼值班室',
    verifyNote: '请说明镜框颜色与镜腿划痕位置，试戴确认后可领回。'
  },
  {
    id: 'SW20261221001', type: 'found', category: 'key',
    title: '车钥匙（黑色，带遥控器）',
    description: '傍晚在田径场看台附近的跑道边捡到一把车钥匙，带黑色遥控器，遥控器背面贴有编号标签，已交至保卫处值班室。',
    features: '黑色遥控钥匙、遥控器背面编号标签、钥匙圈为金属环',
    time: '2026-12-21 17:50', location: '田径场', detailLocation: '看台东侧跑道边',
    contactName: '保卫处值班室', contactPhone: '内线 8110', contactWechat: '',
    status: 'pending', views: 45, createdAt: '2026-12-21 20:15',
    image: 'img/keys.svg', source: '保卫处值班室',
    verifyNote: '请说明遥控器背面编号与车辆品牌，核对无误并登记后交还。'
  },
  {
    id: 'SW20261221002', type: 'lost', category: 'digital',
    title: '手机（深蓝外壳，屏幕右上角有裂痕）',
    description: '下午在体育馆打完球，回宿舍途中发现手机不在口袋里，可能落在球场边的长椅上，手机是深蓝色外壳，屏幕右上角贴过钢化膜。',
    features: '深蓝色手机壳、屏幕右上角裂痕、锁屏为蓝色风景壁纸',
    time: '2026-12-21 14:20', location: '体育馆', detailLocation: '二号球场边长椅',
    contactName: '吴同学', contactPhone: '188****5530', contactWechat: 'wu_****',
    status: 'pending', views: 121, createdAt: '2026-12-21 16:40',
    image: 'img/phone.svg', source: '同学发布',
    verifyNote: '请说明锁屏壁纸与手机壳颜色，接通后可约定在保卫处当面交接。'
  },
  {
    id: 'SW20261221003', type: 'lost', category: 'book',
    title: '黑色笔记本（内有课程笔记与公式推导）',
    description: '昨晚在学生活动中心参加社团例会，把黑色笔记本落在二楼沙发上了，里面有高数与线代的笔记，还有几页没写完的作业。',
    features: 'A5 黑色硬壳、内页有公式推导、扉页写有姓名缩写',
    time: '2026-12-20 19:00', location: '学生活动中心', detailLocation: '二楼休息区沙发',
    contactName: '郑同学', contactPhone: '176****8134', contactWechat: '',
    status: 'pending', views: 25, createdAt: '2026-12-21 13:25',
    image: 'img/notebook.svg', source: '同学发布',
    verifyNote: '请说明扉页姓名缩写与笔记本内夹带的资料，核实后归还。'
  },
  {
    id: 'SW20261221004', type: 'lost', category: 'daily',
    title: '水杯（透明玻璃，带茶隔）',
    description: '中午在第二食堂吃饭，走的时候把水杯落在餐桌上，透明玻璃杯带不锈钢茶隔，杯底贴有一张防滑垫。',
    features: '透明玻璃杯、不锈钢茶隔、杯底防滑垫、容量约 400ml',
    time: '2026-12-21 12:30', location: '第二食堂', detailLocation: '二楼靠窗 6 号桌',
    contactName: '何同学', contactPhone: '132****4471', contactWechat: '',
    status: 'pending', views: 19, createdAt: '2026-12-21 18:55',
    image: 'img/bottle.svg', source: '同学发布',
    verifyNote: '请说明杯底防滑垫颜色与茶隔材质，确认后当面取回。'
  },
  {
    id: 'SW20261221005', type: 'found', category: 'daily',
    title: '饭卡套（透明，内含少量现金）',
    description: '上午在第二食堂一楼收餐处捡到一个透明饭卡套，里面有少量现金和一张超市小票，已交至食堂值班窗口登记，请失主尽快认领。',
    features: '透明卡套、内含现金、夹有超市小票',
    time: '2026-12-21 11:40', location: '第二食堂', detailLocation: '一楼收餐处',
    contactName: '食堂值班窗口', contactPhone: '内线 8305', contactWechat: '',
    status: 'resolved', views: 15, createdAt: '2026-12-21 12:10',
    image: 'img/wallet.svg', source: '第二食堂值班窗口',
    verifyNote: '请说明小票金额与卡套内物品，工作人员现场清点后交还；该记录已归还。'
  },
  {
    id: 'SW20261220001', type: 'lost', category: 'daily',
    title: '雨伞（格纹长柄）',
    description: '早上在校门口等车时把伞放在共享单车车筐里，上车后才想起来，伞是格纹长柄的，伞尖有金属包边，麻烦看到的同学联系我。',
    features: '格纹伞面、长柄、伞尖金属包边、伞柄为木质',
    time: '2026-12-20 09:05', location: '校门口', detailLocation: '东门共享单车停放点',
    contactName: '马同学', contactPhone: '130****7726', contactWechat: '',
    status: 'pending', views: 12, createdAt: '2026-12-20 16:20',
    image: 'img/umbrella.svg', source: '同学发布',
    verifyNote: '请说明伞面格纹颜色与伞柄材质，确认后当面交接。'
  }
];
