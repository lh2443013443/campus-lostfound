/* ===========================================================
   校园拾遗 · 公共组件
   导航栏、页脚、信息卡片、Toast 提示、通用工具函数
   =========================================================== */

var UI = (function () {
  var ICON = {
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s7-5.4 7-11a7 7 0 1 0-14 0c0 5.6 7 11 7 11z"/><circle cx="12" cy="10" r="2.6"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.6-3.6"/></svg>',
    eye: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-6 10-6 10 6 10 6-3.6 6-10 6-10-6-10-6z"/><circle cx="12" cy="12" r="2.6"/></svg>',
    loc: '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s7-5.4 7-11a7 7 0 1 0-14 0c0 5.6 7 11 7 11z"/><circle cx="12" cy="10" r="2.4"/></svg>',
    heart: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20s-7-4.4-7-9.4A4 4 0 0 1 12 7a4 4 0 0 1 7 3.6c0 5-7 9.4-7 9.4z"/></svg>',
    star: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.6l2.6 5.4 5.9.8-4.3 4.1 1.1 5.9L12 17l-5.3 2.8 1.1-5.9L3.5 9.8l5.9-.8z"/></svg>',
    link: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a4.5 4.5 0 0 0 6.4 0l2.4-2.4a4.5 4.5 0 0 0-6.4-6.4L11 5.6"/><path d="M14 11a4.5 4.5 0 0 0-6.4 0L5.2 13.4a4.5 4.5 0 0 0 6.4 6.4l1.4-1.4"/></svg>',
    shield: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 3v6c0 4.4-3 7.6-7 9-4-1.4-7-4.6-7-9V6z"/><path d="M9.5 12.2l2 2 3.2-3.6"/></svg>',
    plus: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
    cat: {
      card: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="5" width="19" height="14" rx="3"/><path d="M2.5 9.5h19"/><circle cx="7" cy="14.5" r="1.6"/><path d="M11 14h6M11 17h4"/></svg>',
      key: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="7.5" cy="8.5" r="3.6"/><path d="M10.2 11.2L20 21M16.5 21l2.2-2.2M13.4 17.9l2.2-2.2"/></svg>',
      digital: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 14v-2a7.5 7.5 0 0 1 15 0v2"/><rect x="2.4" y="13" width="4.4" height="7.2" rx="2.2"/><rect x="17.2" y="13" width="4.4" height="7.2" rx="2.2"/></svg>',
      book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4.5h5.5A3 3 0 0 1 12.5 7.5V20a2.4 2.4 0 0 0-2.4-2.4H4z"/><path d="M19.5 4.5H14a3 3 0 0 0-3 3V20a2.4 2.4 0 0 1 2.4-2.4h6.1z"/></svg>',
      daily: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5.5 7.5h10.5v6.8a4.8 4.8 0 0 1-4.8 4.8h-.9a4.8 4.8 0 0 1-4.8-4.8z"/><path d="M16 9.5h1.8a2.4 2.4 0 0 1 0 4.8H16"/><path d="M4.5 21.5h13"/></svg>',
      cloth: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="7" cy="14" r="3.4"/><circle cx="17" cy="14" r="3.4"/><path d="M10.4 14h3.2M3.6 12.2L2 9.4M20.4 12.2L22 9.4"/></svg>',
      other: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.8l8 4.4v9.6l-8 4.4-8-4.4V7.2z"/><path d="M4 7.2l8 4.4 8-4.4M12 11.6v9.6"/></svg>'
    }
  };

  function catSVG(id) {
    var key = ICON.cat[id] ? id : 'other';
    return '<span class="cat-svg">' + ICON.cat[key] + '</span>';
  }

  function emptySVG(kind) {
    var svg = kind === 'star'
      ? '<svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.4l2.7 5.5 6 .9-4.3 4.2 1 6-5.4-2.9-5.4 2.9 1-6L3.3 9.8l6-.9z"/></svg>'
      : (kind === 'doc'
      ? '<svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 3h7l4.5 4.5V21h-11.5z"/><path d="M13.5 3v5H18M9.5 12h6M9.5 15.5h4"/></svg>'
      : '<svg viewBox="0 0 24 24" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M20 20l-4.6-4.6"/></svg>');
    return '<span class="empty-ico">' + svg + '</span>';
  }

  function esc(str) {
    return String(str === null || str === undefined ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function currentPage() {
    var file = location.pathname.split('/').pop() || 'index.html';
    return file.replace(/\.html$/, '') || 'index';
  }

  function headerHTML() {
    var page = currentPage();
    var links = [
      ['index', 'index.html', '首页'],
      ['list', 'list.html', '信息广场'],
      ['publish', 'publish.html', '发布信息'],
      ['mine', 'mine.html', '我的'],
      ['help', 'help.html', '帮助中心']
    ];
    var nav = links.map(function (l) {
      return '<a href="' + l[1] + '" class="' + (page === l[0] ? 'active' : '') + '">' + l[2] + '</a>';
    }).join('');

    return '' +
      '<div class="container header-inner">' +
        '<a class="brand" href="index.html">' +
          '<span class="brand-mark">' + ICON.pin + '</span>' +
          '<span class="brand-text"><b>校园拾遗</b><span>校园失物招领服务平台</span></span>' +
        '</a>' +
        '<nav class="main-nav" id="mainNav">' + nav + '</nav>' +
        '<div class="header-actions">' +
          '<a class="btn btn-primary" href="publish.html">' + ICON.plus + '<span>发布启事</span></a>' +
          '<button class="nav-toggle" id="navToggle" aria-label="展开导航"><i></i><i></i><i></i></button>' +
        '</div>' +
      '</div>';
  }

  function footerHTML() {
    return '' +
      '<div class="container footer-main">' +
        '<div class="footer-brand">' +
          '<span class="brand-mark">' + ICON.pin + '</span>' +
          '<div><b>校园拾遗</b>' +
          '<p>面向师生的公益失物招领平台，让遗失的物品回到该去的地方。全程免费登记、当面核验、谨防诈骗。</p></div>' +
        '</div>' +
        '<div class="footer-col">' +
          '<h4>快速入口</h4>' +
          '<a href="list.html">信息广场</a>' +
          '<a href="publish.html">发布启事</a>' +
          '<a href="mine.html">我的记录</a>' +
          '<a href="help.html">帮助中心</a>' +
        '</div>' +
        '<div class="footer-col">' +
          '<h4>线下服务点</h4>' +
          '<span>图书馆一楼服务台 · 8:00-22:00</span>' +
          '<span>第一食堂值班窗口 · 6:30-20:00</span>' +
          '<span>保卫处值班室 · 24 小时</span>' +
        '</div>' +
        '<div class="footer-col">' +
          '<h4>安全提示</h4>' +
          '<span>不轻信转账与押金要求</span>' +
          '<span>证件类物品需本人到场</span>' +
          '<span>发现冒领请及时联系保卫处</span>' +
        '</div>' +
      '</div>' +
      '<div class="footer-bottom">' +
        '<div class="container fb-inner">' +
          '<span>© 2026 校园拾遗 · 校园失物招领服务平台</span>' +
          '<span>本平台为课程设计演示项目，数据仅保存在当前浏览器</span>' +
        '</div>' +
      '</div>';
  }

  function mountLayout() {
    var h = document.getElementById('siteHeader');
    if (h) h.innerHTML = headerHTML();
    var f = document.getElementById('siteFooter');
    if (f) f.innerHTML = footerHTML();

    var toggle = document.getElementById('navToggle');
    var nav = document.getElementById('mainNav');
    if (toggle && nav) {
      toggle.addEventListener('click', function (e) {
        e.stopPropagation();
        nav.classList.toggle('open');
      });
      document.addEventListener('click', function (e) {
        if (!nav.contains(e.target) && !toggle.contains(e.target)) nav.classList.remove('open');
      });
    }
  }

  function badge(item) {
    if (item.status === 'resolved') {
      return '<span class="badge badge-resolved">已归还</span>';
    }
    return item.type === 'found'
      ? '<span class="badge badge-found">招领启事</span>'
      : '<span class="badge badge-lost">寻物启事</span>';
  }

  function cardHTML(item) {
    return '' +
      '<a class="item-card" href="detail.html?id=' + encodeURIComponent(item.id) + '">' +
        '<div class="item-thumb">' +
          '<img src="' + esc(item.image) + '" alt="' + esc(item.title) + '" loading="lazy">' +
          badge(item) +
        '</div>' +
        '<div class="item-body">' +
          '<div class="item-meta">' +
            '<span class="chip">' + catSVG(item.category) + esc(Store.catName(item.category)) + '</span>' +
            '<span>' + esc(Store.relative(item.createdAt)) + '</span>' +
          '</div>' +
          '<div class="item-title">' + esc(item.title) + '</div>' +
          '<div class="item-desc">' + esc(item.description) + '</div>' +
          '<div class="item-foot">' +
            '<span><i>' + ICON.loc + '</i>' + esc(item.location) + '</span>' +
            '<span><i>' + ICON.eye + '</i>' + (item.views || 0) + '</span>' +
          '</div>' +
        '</div>' +
      '</a>';
  }

  function renderCards(container, items, emptyText) {
    if (!container) return;
    if (!items.length) {
      container.innerHTML = '' +
        '<div class="empty" style="grid-column:1/-1">' +
          '<span class="emoji">🔍</span>' +
          '<b>' + (emptyText || '暂无相关信息') + '</b>' +
          '<p class="small">换个关键词、分类或地点试试，也可以直接发布一条启事。</p>' +
        '</div>';
      return;
    }
    container.innerHTML = items.map(cardHTML).join('');
  }

  var toastTimer = null;
  function toast(msg, type) {
    var el = document.getElementById('toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'toast';
      el.className = 'toast';
      document.body.appendChild(el);
    }
    el.className = 'toast ' + (type || '');
    el.textContent = msg;
    // 强制重排以便重复触发动画
    void el.offsetWidth;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('show'); }, 2400);
  }

  function param(name) {
    var m = new RegExp('[?&]' + name + '=([^&#]*)').exec(location.search);
    return m ? decodeURIComponent(m[1].replace(/\+/g, ' ')) : '';
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      try {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        resolve();
      } catch (e) { reject(e); }
    });
  }

  return {
    ICON: ICON,
    esc: esc,
    catSVG: catSVG,
    emptySVG: emptySVG,
    mountLayout: mountLayout,
    cardHTML: cardHTML,
    renderCards: renderCards,
    toast: toast,
    param: param,
    copyText: copyText,
    badge: badge
  };
})();
