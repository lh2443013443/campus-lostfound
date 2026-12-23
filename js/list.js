/* 信息广场：搜索、多维筛选、排序与分页（与 URL 查询参数同步） */
(function () {
  UI.mountLayout();

  var PAGE_SIZE = 8;
  var state = {
    q: UI.param('q') || '',
    type: UI.param('type') || 'all',
    category: UI.param('category') || 'all',
    location: UI.param('location') || 'all',
    status: UI.param('status') || 'all',
    sort: UI.param('sort') || 'latest',
    page: parseInt(UI.param('page'), 10) || 1
  };

  var kwInput = document.getElementById('kwInput');
  var categorySelect = document.getElementById('categorySelect');
  var locationSelect = document.getElementById('locationSelect');
  var statusSelect = document.getElementById('statusSelect');
  var sortSelect = document.getElementById('sortSelect');
  var typeSeg = document.getElementById('typeSeg');
  var grid = document.getElementById('resultGrid');
  var pager = document.getElementById('pager');
  var countEl = document.getElementById('resultCount');

  /* 初始化下拉选项 */
  function fillSelects() {
    (window.CATEGORIES || []).forEach(function (c) {
      var op = document.createElement('option');
      op.value = c.id;
      op.textContent = c.name;
      categorySelect.appendChild(op);
    });
    (window.LOCATIONS || []).forEach(function (name) {
      var op = document.createElement('option');
      op.value = name;
      op.textContent = name;
      locationSelect.appendChild(op);
    });
  }

  function syncControls() {
    kwInput.value = state.q;
    categorySelect.value = state.category;
    locationSelect.value = state.location;
    statusSelect.value = state.status;
    sortSelect.value = state.sort;
    Array.prototype.forEach.call(typeSeg.querySelectorAll('button'), function (btn) {
      btn.classList.toggle('on', btn.getAttribute('data-type') === state.type);
    });
  }

  function syncURL() {
    var parts = [];
    if (state.q) parts.push('q=' + encodeURIComponent(state.q));
    if (state.type !== 'all') parts.push('type=' + state.type);
    if (state.category !== 'all') parts.push('category=' + state.category);
    if (state.location !== 'all') parts.push('location=' + encodeURIComponent(state.location));
    if (state.status !== 'all') parts.push('status=' + state.status);
    if (state.sort !== 'latest') parts.push('sort=' + state.sort);
    if (state.page > 1) parts.push('page=' + state.page);
    var url = location.pathname + (parts.length ? '?' + parts.join('&') : '');
    history.replaceState(null, '', url);
  }

  function renderPager(total) {
    var pages = Math.ceil(total / PAGE_SIZE);
    if (pages <= 1) { pager.innerHTML = ''; return; }

    var html = '';
    html += '<button data-page="' + (state.page - 1) + '"' + (state.page <= 1 ? ' disabled' : '') + '>上一页</button>';

    var start = Math.max(1, state.page - 2);
    var end = Math.min(pages, start + 4);
    start = Math.max(1, end - 4);
    for (var i = start; i <= end; i++) {
      html += '<button data-page="' + i + '" class="' + (i === state.page ? 'on' : '') + '">' + i + '</button>';
    }
    html += '<button data-page="' + (state.page + 1) + '"' + (state.page >= pages ? ' disabled' : '') + '>下一页</button>';
    pager.innerHTML = html;

    Array.prototype.forEach.call(pager.querySelectorAll('button'), function (btn) {
      btn.addEventListener('click', function () {
        if (btn.disabled) return;
        state.page = parseInt(btn.getAttribute('data-page'), 10);
        render();
        window.scrollTo({ top: 240, behavior: 'smooth' });
      });
    });
  }

  function render() {
    var list = Store.filterItems({
      q: state.q,
      type: state.type,
      category: state.category,
      location: state.location,
      status: state.status,
      sort: state.sort
    });

    var totalPages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
    if (state.page > totalPages) state.page = totalPages;
    if (state.page < 1) state.page = 1;

    var slice = list.slice((state.page - 1) * PAGE_SIZE, state.page * PAGE_SIZE);
    countEl.textContent = list.length;
    UI.renderCards(grid, slice, '没有找到匹配的信息');
    renderPager(list.length);
    syncURL();
  }

  /* 事件绑定 */
  function bind() {
    document.getElementById('searchBtn').addEventListener('click', function () {
      state.q = kwInput.value.trim();
      state.page = 1;
      render();
    });

    kwInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        e.preventDefault();
        state.q = kwInput.value.trim();
        state.page = 1;
        render();
      }
    });

    document.getElementById('resetBtn').addEventListener('click', function () {
      state = { q: '', type: 'all', category: 'all', location: 'all', status: 'all', sort: 'latest', page: 1 };
      syncControls();
      render();
      UI.toast('已重置全部筛选条件');
    });

    typeSeg.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-type]');
      if (!btn) return;
      state.type = btn.getAttribute('data-type');
      state.page = 1;
      syncControls();
      render();
    });

    [categorySelect, locationSelect, statusSelect, sortSelect].forEach(function (sel) {
      sel.addEventListener('change', function () {
        state.category = categorySelect.value;
        state.location = locationSelect.value;
        state.status = statusSelect.value;
        state.sort = sortSelect.value;
        state.page = 1;
        render();
      });
    });
  }

  fillSelects();
  syncControls();
  bind();
  render();
})();
