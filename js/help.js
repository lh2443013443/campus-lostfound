/* 帮助中心：服务点、公告与 FAQ 手风琴 */
(function () {
  UI.mountLayout();

  var FAQS = [
    {
      q: '发布失物招领信息收费吗？需要注册账号吗？',
      a: '完全免费，也不需要注册。本平台是纯前端静态站点，所有信息保存在你当前使用的浏览器中，直接填写表单即可发布。也正因如此，换一台设备或换一个浏览器是看不到这些记录的。'
    },
    {
      q: '认领物品时需要准备什么？',
      a: '认领时请携带本人学生证或身份证，并能够说明物品的独有细节，例如卡套颜色、贴纸图案、划痕位置、内含物等。证件类物品必须本人到场，不接受代领。'
    },
    {
      q: '为什么联系方式显示为「138****6621」或「内线 8216」？',
      a: '为了保护隐私、避免号码被批量收集，平台在发布和展示环节都建议使用脱敏号码或校内内线。提交认领申请后，由保管方通过你留下的联系方式与你沟通，再约定当面交接。'
    },
    {
      q: '捡到贵重物品应该怎么处理？',
      a: '手机、电脑、证件、银行卡等贵重物品，建议直接交至保卫处值班室（东门，24 小时）或图书馆一楼服务台登记保管，再在平台发布一条招领信息，注明「已交至××服务点」，不要自行长期保管。'
    },
    {
      q: '我发布的信息怎么标记为已找回？',
      a: '进入「我的记录 → 我发布的」，找到对应记录，点击「标记已找回」即可；如果信息填写有误或不想继续展示，可以直接删除。删除后该记录会从信息广场移除。'
    },
    {
      q: '平台上的信息是真实的吗？',
      a: '平台预置的 21 条记录为贴近校园场景的演示数据，姓名与联系方式均已脱敏；同学自行发布的内容由发布者负责。请务必以线下当面核验为准，不要仅凭线上描述转账或交付财物。'
    },
    {
      q: '没有找到自己的物品怎么办？',
      a: '可以先用更宽泛的关键词（如只搜「钥匙」）或切换分类、地点再试一次；仍然没有的话，建议发布一条寻物启事，写清丢失时间、路线与物品特征，拾获者看到后可以直接联系你。'
    }
  ];

  /* 服务点 */
  var pointList = document.getElementById('pointList');
  pointList.innerHTML = (window.SERVICE_POINTS || []).map(function (p) {
    return '<li>' +
      '<b>' + UI.esc(p.name) + '</b>' +
      '<span>' + UI.esc(p.note) + '</span>' +
      '<em>' + UI.esc(p.time) + ' · ' + UI.esc(p.tel) + '</em>' +
      '</li>';
  }).join('');

  /* 公告 */
  var noticeList = document.getElementById('noticeList');
  noticeList.innerHTML = (window.NOTICES || []).map(function (n) {
    return '<li><time>' + n.date + '</time><span>' + UI.esc(n.text) + '</span></li>';
  }).join('');

  /* FAQ */
  var faqBox = document.getElementById('faqBox');
  faqBox.innerHTML = FAQS.map(function (f, i) {
    return '' +
      '<div class="faq-item' + (i === 0 ? ' open' : '') + '">' +
        '<button class="faq-q" type="button"><span>' + UI.esc(f.q) + '</span><i>＋</i></button>' +
        '<div class="faq-a">' + UI.esc(f.a) + '</div>' +
      '</div>';
  }).join('');

  faqBox.addEventListener('click', function (e) {
    var btn = e.target.closest('.faq-q');
    if (!btn) return;
    var item = btn.parentNode;
    var wasOpen = item.classList.contains('open');
    Array.prototype.forEach.call(faqBox.querySelectorAll('.faq-item'), function (el) {
      el.classList.remove('open');
    });
    if (!wasOpen) item.classList.add('open');
  });
})();
