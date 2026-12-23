/* 信息详情：详情渲染、浏览量、认领申请、收藏与分享 */
(function () {
  UI.mountLayout();

  var id = UI.param('id');
  var item = id ? Store.getItem(id) : null;
  var root = document.getElementById('detailRoot');
  var notFound = document.getElementById('notFound');

  if (!item) {
    if (root) root.classList.add('hidden');
    if (notFound) notFound.classList.remove('hidden');
    return;
  }

  Store.incrementView(id);
  var current = Store.getItem(id);

  function renderDetail() {
    document.title = current.title + ' · 校园拾遗';

    document.getElementById('dImage').src = current.image;
    document.getElementById('dImage').alt = current.title;

    var statusTag = current.status === 'resolved'
      ? '<span class="tag grey">已找回 / 已归还</span>'
      : (current.type === 'found'
        ? '<span class="tag green">招领中 · 待认领</span>'
        : '<span class="tag orange">寻物中 · 待认领</span>');

    document.getElementById('dTags').innerHTML =
      UI.badge(current) +
      '<span class="tag">' + UI.catSVG(current.category) + UI.esc(Store.catName(current.category)) + '</span>' +
      statusTag;

    document.getElementById('dTitle').textContent = current.title;

    var timeLabel = current.type === 'found' ? '拾获时间' : '丢失时间';
    var rows = [
      ['信息编号', current.id],
      ['发布时间', current.createdAt],
      [timeLabel, current.time],
      ['浏览次数', (current.views || 0) + ' 次'],
      ['所在地点', current.location],
      ['详细位置', current.detailLocation || '未填写'],
      ['信息来源', current.source || '同学发布'],
      ['当前状态', Store.statusName(current.status)]
    ];
    document.getElementById('dMeta').innerHTML = rows.map(function (r) {
      return '<div class="meta-cell"><dt>' + r[0] + '</dt><dd>' + UI.esc(r[1]) + '</dd></div>';
    }).join('');

    document.getElementById('dDesc').textContent = current.description || '发布者未填写详细描述。';

    var feats = String(current.features || '').split(/[、,，;；]/).filter(function (s) { return s.trim(); });
    document.getElementById('dFeatures').innerHTML = feats.length
      ? feats.map(function (f) { return '<span>' + UI.esc(f.trim()) + '</span>'; }).join('')
      : '<span>发布者未填写物品特征</span>';

    document.getElementById('dVerify').textContent =
      (current.verifyNote || '请说明物品的独有细节，由工作人员核对后当面交还。') +
      ' 交接地点：' + current.location + (current.detailLocation ? '（' + current.detailLocation + '）' : '') +
      '，或就近的校内服务点。';
  }

  function renderSide() {
    var isFav = Store.isFavorite(current.id);
    var resolved = current.status === 'resolved';

    var rows = [
      [current.type === 'found' ? '发布 / 保管方' : '发布人', current.contactName || '匿名同学'],
      ['联系方式', current.contactPhone || '通过平台留言'],
      ['微信号', current.contactWechat || '未提供'],
      ['发布来源', current.source || '同学发布']
    ];

    document.getElementById('dSide').innerHTML = '' +
      '<div class="panel side-card">' +
        '<div class="side-title">认领与联系</div>' +
        '<ul class="side-list">' +
          rows.map(function (r) {
            return '<li><span class="k">' + r[0] + '</span><span class="v">' + UI.esc(r[1]) + '</span></li>';
          }).join('') +
        '</ul>' +
        '<div class="side-actions">' +
          '<button class="btn btn-primary" id="claimBtn" ' + (resolved ? 'disabled' : '') + '>' +
            (resolved ? '已完成认领' : '提交认领申请') + '</button>' +
          '<button class="btn btn-ghost" id="favBtn">' + (isFav ? '★ 已收藏' : '☆ 收藏') + '</button>' +
        '</div>' +
        '<div class="link-row"><button type="button" id="copyBtn">' + UI.ICON.link + ' 复制此信息链接</button></div>' +
      '</div>' +
      '<div class="panel side-card">' +
        '<div class="side-title">' + UI.ICON.shield + ' 安全认领须知</div>' +
        '<ul class="tips">' +
          '<li>平台与校内服务点的登记、保管、认领均免费，不收取任何押金或手续费。</li>' +
          '<li>认领时请说明物品的独特细节（贴纸、划痕、内含物等），工作人员核实后当面交还。</li>' +
          '<li>涉及证件类物品，需本人出示有效身份证件，不得代领。</li>' +
          '<li>请勿向陌生人透露短信验证码或提前转账，如有疑问可联系保卫处核实。</li>' +
        '</ul>' +
      '</div>';

    var claimBtn = document.getElementById('claimBtn');
    if (claimBtn && !resolved) {
      claimBtn.addEventListener('click', openClaim);
    }

    var favBtn = document.getElementById('favBtn');
    favBtn.addEventListener('click', function () {
      var nowFav = Store.toggleFavorite(current.id);
      favBtn.textContent = nowFav ? '★ 已收藏' : '☆ 收藏';
      UI.toast(nowFav ? '已加入我的收藏' : '已取消收藏', 'ok');
    });

    document.getElementById('copyBtn').addEventListener('click', function () {
      UI.copyText(location.href).then(function () {
        UI.toast('链接已复制，可发送给同学', 'ok');
      }).catch(function () {
        UI.toast('复制失败，请手动复制地址栏链接');
      });
    });
  }

  function renderSimilar() {
    var list = Store.similar(current, 3);
    UI.renderCards(document.getElementById('similarGrid'), list, '暂无相似信息');
  }

  /* ---------- 认领申请弹窗 ---------- */
  var mask = document.getElementById('claimMask');

  function clearErrors(form) {
    Array.prototype.forEach.call(form.querySelectorAll('.input, .textarea'), function (el) {
      el.classList.remove('err');
    });
    Array.prototype.forEach.call(form.querySelectorAll('.field-error'), function (el) {
      el.classList.remove('show');
    });
  }

  function setError(form, id, msg) {
    var input = document.getElementById(id);
    if (input) input.classList.add('err');
    var tip = form.querySelector('.field-error[data-for="' + id + '"]');
    if (tip) {
      if (msg) tip.textContent = msg;
      tip.classList.add('show');
    }
  }

  function openClaim() {
    mask.classList.add('show');
    document.body.style.overflow = 'hidden';
    setTimeout(function () {
      var first = document.getElementById('cName');
      if (first) first.focus();
    }, 80);
  }

  function closeClaim() {
    mask.classList.remove('show');
    document.body.style.overflow = '';
  }

  var closeBtn = document.getElementById('claimClose');
  var cancelBtn = document.getElementById('claimCancel');
  if (closeBtn) closeBtn.addEventListener('click', closeClaim);
  if (cancelBtn) cancelBtn.addEventListener('click', closeClaim);
  mask.addEventListener('click', function (e) {
    if (e.target === mask) closeClaim();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && mask.classList.contains('show')) closeClaim();
  });

  var form = document.getElementById('claimForm');
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    clearErrors(form);

    var name = document.getElementById('cName').value.trim();
    var no = document.getElementById('cNo').value.trim();
    var phone = document.getElementById('cPhone').value.trim();
    var detail = document.getElementById('cDetail').value.trim();

    var ok = true;
    if (!name) { setError(form, 'cName'); ok = false; }
    if (!/^\d{4}$/.test(no)) { setError(form, 'cNo'); ok = false; }
    if (!phone) { setError(form, 'cPhone'); ok = false; }
    if (detail.length < 6) { setError(form, 'cDetail'); ok = false; }
    if (!ok) return;

    Store.addClaim({
      itemId: current.id,
      itemTitle: current.title,
      itemType: current.type,
      name: name,
      studentNo: no,
      phone: phone,
      detail: detail
    });

    form.reset();
    closeClaim();
    UI.toast('申请已提交，工作人员会在 1 个工作日内联系你', 'ok');
  });

  renderDetail();
  renderSide();
  renderSimilar();

  if (UI.param('new') === '1') {
    setTimeout(function () {
      UI.toast('发布成功，信息编号 ' + current.id, 'ok');
    }, 300);
  }
})();
