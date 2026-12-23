/* 我的记录：我发布的 / 我的认领 / 我的收藏 */
(function () {
  UI.mountLayout();

  var listBox = document.getElementById('recordList');
  var tab = UI.param('tab') || 'published';

  var ALLOWED = ['published', 'claims', 'favorites'];
  if (ALLOWED.indexOf(tab) < 0) tab = 'published';

  function setTab(name) {
    tab = name;
    Array.prototype.forEach.call(document.querySelectorAll('#mineTabs button'), function (b) {
      b.classList.toggle('on', b.getAttribute('data-tab') === name);
    });
    var url = location.pathname + (name === 'published' ? '' : '?tab=' + name);
    history.replaceState(null, '', url);
    render();
  }

  function counts() {
    var published = Store.getItems().filter(function (it) { return it.userCreated; });
    document.getElementById('countPublished').textContent = published.length;
    document.getElementById('countClaims').textContent = Store.getClaims().length;
    document.getElementById('countFav').textContent = Store.getFavorites().length;
  }

  function emptyHTML(icon, title, desc, btnText, btnHref) {
    return '' +
      '<div class="empty">' +
        UI.emptySVG(icon) +
        '<b>' + title + '</b>' +
        '<p class="small">' + desc + '</p>' +
        (btnText ? '<p style="margin-top:18px"><a class="btn btn-primary" href="' + btnHref + '">' + btnText + '</a></p>' : '') +
      '</div>';
  }

  /* 我发布的 */
  function renderPublished() {
    var items = Store.getItems().filter(function (it) { return it.userCreated; });
    if (!items.length) {
      listBox.innerHTML = emptyHTML('doc', '你还没有发布过信息', '捡到物品或丢了东西，都可以在这里登记一条启事。', '发布一条启事', 'publish.html');
      return;
    }
    listBox.innerHTML = items.map(function (it) {
      return '' +
        '<div class="record-row" data-id="' + UI.esc(it.id) + '">' +
          '<div class="record-thumb"><img src="' + UI.esc(it.image) + '" alt=""></div>' +
          '<div class="record-main">' +
            '<b>' + UI.esc(it.title) + '</b>' +
            '<div class="line">' +
              '<span>编号 ' + UI.esc(it.id) + '</span>' +
              '<span>' + UI.esc(Store.typeName(it.type)) + '</span>' +
              '<span>' + UI.esc(Store.catName(it.category)) + '</span>' +
              '<span>' + UI.esc(it.location) + '</span>' +
              '<span>' + UI.esc(it.createdAt) + '</span>' +
              '<span>' + (it.views || 0) + ' 次浏览</span>' +
            '</div>' +
          '</div>' +
          '<div class="record-actions">' +
            '<span class="state ' + (it.status === 'resolved' ? 'ok' : 'wait') + '">' + (it.status === 'resolved' ? '已找回' : '待认领') + '</span>' +
            '<a class="btn btn-sm btn-line" href="detail.html?id=' + encodeURIComponent(it.id) + '">查看</a>' +
            (it.status === 'resolved' ? '' : '<button class="btn btn-sm btn-ghost" data-act="resolve">标记已找回</button>') +
            '<button class="btn btn-sm btn-line" data-act="delete">删除</button>' +
          '</div>' +
        '</div>';
    }).join('');

    Array.prototype.forEach.call(listBox.querySelectorAll('.record-row'), function (row) {
      var id = row.getAttribute('data-id');
      var resolveBtn = row.querySelector('[data-act="resolve"]');
      var delBtn = row.querySelector('[data-act="delete"]');

      if (resolveBtn) {
        resolveBtn.addEventListener('click', function () {
          if (!window.confirm('确认这件物品已经找回 / 归还了吗？标记后将不再显示为待认领。')) return;
          Store.updateItem(id, { status: 'resolved' });
          UI.toast('已标记为已找回', 'ok');
          counts();
          render();
        });
      }

      delBtn.addEventListener('click', function () {
        if (!window.confirm('删除后该条信息将从信息广场移除，确认删除？')) return;
        Store.removeItem(id);
        UI.toast('已删除该条信息', 'ok');
        counts();
        render();
      });
    });
  }

  /* 我的认领 */
  function renderClaims() {
    var claims = Store.getClaims();
    if (!claims.length) {
      listBox.innerHTML = emptyHTML('doc', '还没有认领申请', '在信息详情页点击「提交认领申请」，记录会出现在这里。', '去信息广场看看', 'list.html');
      return;
    }
    listBox.innerHTML = claims.map(function (c) {
      var item = Store.getItem(c.itemId);
      return '' +
        '<div class="record-row">' +
          '<div class="record-thumb"><img src="' + UI.esc(item ? item.image : 'img/backpack.svg') + '" alt=""></div>' +
          '<div class="record-main">' +
            '<b>' + UI.esc(c.itemTitle || (item ? item.title : '信息已删除')) + '</b>' +
            '<div class="line">' +
              '<span>申请人 ' + UI.esc(c.name) + '</span>' +
              '<span>学号后四位 ' + UI.esc(c.studentNo) + '</span>' +
              '<span>联系方式 ' + UI.esc(c.phone) + '</span>' +
              '<span>提交于 ' + UI.esc(c.createdAt) + '</span>' +
            '</div>' +
            '<div class="line" style="margin-top:4px">细节：' + UI.esc(c.detail) + '</div>' +
          '</div>' +
          '<div class="record-actions">' +
            '<span class="state wait">等待核验</span>' +
            (item ? '<a class="btn btn-sm btn-line" href="detail.html?id=' + encodeURIComponent(item.id) + '">查看物品</a>' : '') +
          '</div>' +
        '</div>';
    }).join('');
  }

  /* 我的收藏 */
  function renderFavorites() {
    var ids = Store.getFavorites();
    var items = ids.map(function (id) { return Store.getItem(id); }).filter(Boolean);
    if (!items.length) {
      listBox.innerHTML = emptyHTML('star', '还没有收藏任何信息', '在详情页点击「收藏」，方便之后快速找回。', '去信息广场看看', 'list.html');
      return;
    }
    listBox.innerHTML = items.map(function (it) {
      return '' +
        '<div class="record-row" data-id="' + UI.esc(it.id) + '">' +
          '<div class="record-thumb"><img src="' + UI.esc(it.image) + '" alt=""></div>' +
          '<div class="record-main">' +
            '<b>' + UI.esc(it.title) + '</b>' +
            '<div class="line">' +
              '<span>' + UI.esc(Store.typeName(it.type)) + '</span>' +
              '<span>' + UI.esc(Store.catName(it.category)) + '</span>' +
              '<span>' + UI.esc(it.location) + '</span>' +
              '<span>' + UI.esc(Store.relative(it.createdAt)) + '</span>' +
            '</div>' +
          '</div>' +
          '<div class="record-actions">' +
            '<span class="state">' + Store.statusName(it.status) + '</span>' +
            '<a class="btn btn-sm btn-line" href="detail.html?id=' + encodeURIComponent(it.id) + '">查看</a>' +
            '<button class="btn btn-sm btn-ghost" data-act="unfav">取消收藏</button>' +
          '</div>' +
        '</div>';
    }).join('');

    Array.prototype.forEach.call(listBox.querySelectorAll('[data-act="unfav"]'), function (btn) {
      btn.addEventListener('click', function () {
        var row = btn.closest('.record-row');
        Store.toggleFavorite(row.getAttribute('data-id'));
        UI.toast('已取消收藏', 'ok');
        counts();
        render();
      });
    });
  }

  function render() {
    if (tab === 'claims') renderClaims();
    else if (tab === 'favorites') renderFavorites();
    else renderPublished();
  }

  document.getElementById('mineTabs').addEventListener('click', function (e) {
    var btn = e.target.closest('button[data-tab]');
    if (!btn) return;
    setTab(btn.getAttribute('data-tab'));
  });

  counts();
  setTab(tab);
})();
