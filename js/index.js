/* 首页逻辑：统计概览、分类入口、最新招领 / 寻物、公告 */
(function () {
  UI.mountLayout();

  /* 统计概览 */
  function renderStats() {
    var s = Store.stats();
    var box = document.getElementById('statsBar');
    if (!box) return;
    var cells = [
      [s.total, '累计登记信息'],
      [s.resolved, '已找回 / 已归还'],
      [s.today, '今日新增'],
      [s.rate + '%', '认领完成率']
    ];
    box.innerHTML = cells.map(function (c) {
      return '<div class="stat"><b>' + c[0] + '</b><span>' + c[1] + '</span></div>';
    }).join('');
  }

  /* 分类入口 */
  function renderCategories() {
    var box = document.getElementById('catGrid');
    if (!box) return;
    box.innerHTML = (window.CATEGORIES || []).map(function (c) {
      return '' +
        '<a class="cat-card" href="list.html?category=' + c.id + '">' +
          '<span class="cat-icon">' + UI.catSVG(c.id) + '</span>' +
          '<b>' + c.name + '</b>' +
          '<span>' + Store.countByCategory(c.id) + ' 条信息</span>' +
        '</a>';
    }).join('');
  }

  /* 最新招领 / 寻物 */
  function renderLatest() {
    UI.renderCards(
      document.getElementById('foundGrid'),
      Store.filterItems({ type: 'found', sort: 'latest' }).slice(0, 4),
      '暂无招领信息'
    );
    UI.renderCards(
      document.getElementById('lostGrid'),
      Store.filterItems({ type: 'lost', sort: 'latest' }).slice(0, 4),
      '暂无寻物信息'
    );
  }

  /* 公告 */
  function renderNotices() {
    var box = document.getElementById('noticeList');
    if (!box) return;
    box.innerHTML = (window.NOTICES || []).map(function (n) {
      return '<li><time>' + n.date + '</time><span>' + UI.esc(n.text) + '</span></li>';
    }).join('');
  }

  /* 搜索 */
  function bindSearch() {
    var input = document.getElementById('heroKeyword');
    var scope = document.getElementById('heroScope');
    var btn = document.getElementById('heroSearchBtn');
    if (!input || !btn) return;

    function go() {
      var q = input.value.trim();
      var type = scope ? scope.value : 'all';
      var url = 'list.html?';
      var parts = [];
      if (q) parts.push('q=' + encodeURIComponent(q));
      if (type && type !== 'all') parts.push('type=' + type);
      location.href = url + parts.join('&');
    }

    btn.addEventListener('click', go);
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') { e.preventDefault(); go(); }
    });
  }

  renderStats();
  renderCategories();
  renderLatest();
  renderNotices();
  bindSearch();
})();
