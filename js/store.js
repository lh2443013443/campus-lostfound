/* ===========================================================
   校园拾遗 · 数据访问层（localStorage 持久化）
   三个存储键：
     campus_lostfound_items_v1      信息记录
     campus_lostfound_favorites_v1  收藏编号数组
     campus_lostfound_claims_v1     认领申请记录
   =========================================================== */

var Store = (function () {
  var K_ITEMS = 'campus_lostfound_items_v1';
  var K_FAVS  = 'campus_lostfound_favorites_v1';
  var K_CLAIMS = 'campus_lostfound_claims_v1';

  function read(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      if (!raw) return fallback;
      var val = JSON.parse(raw);
      return val === null || val === undefined ? fallback : val;
    } catch (e) {
      return fallback;
    }
  }

  function write(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      return false;
    }
  }

  /* ---------- 基础工具 ---------- */
  function pad(n, len) {
    var s = String(n);
    while (s.length < len) s = '0' + s;
    return s;
  }

  function nowDate() { return new Date(); }

  function dateKey(d) {
    return '' + d.getFullYear() + pad(d.getMonth() + 1, 2) + pad(d.getDate(), 2);
  }

  function nowString(d) {
    d = d || nowDate();
    return d.getFullYear() + '-' + pad(d.getMonth() + 1, 2) + '-' + pad(d.getDate(), 2) +
      ' ' + pad(d.getHours(), 2) + ':' + pad(d.getMinutes(), 2);
  }

  function parseTime(str) {
    if (!str) return new Date(0);
    return new Date(String(str).replace(/-/g, '/'));
  }

  function catName(id) {
    var list = window.CATEGORIES || [];
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i].name;
    return '其他物品';
  }

  function catIcon(id) {
    var list = window.CATEGORIES || [];
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i].icon;
    return '📦';
  }

  function typeName(type) { return type === 'found' ? '招领启事' : '寻物启事'; }

  function statusName(status) { return status === 'resolved' ? '已找回 / 已归还' : '待认领'; }

  /* ---------- 种子数据 ---------- */
  function ensureSeed() {
    var existing = read(K_ITEMS, null);
    if (!existing || !existing.length) {
      write(K_ITEMS, JSON.parse(JSON.stringify(window.SEED_ITEMS || [])));
    }
  }

  function getItems() {
    ensureSeed();
    return read(K_ITEMS, []);
  }

  function saveItems(list) { return write(K_ITEMS, list); }

  /* ---------- 编号生成：SW + 8位日期 + 3位顺序号 ---------- */
  function generateId(d) {
    d = d || nowDate();
    var day = dateKey(d);
    var prefix = 'SW' + day;
    var max = 0;
    var all = getItems();
    all.forEach(function (it) {
      if (it && typeof it.id === 'string' && it.id.indexOf(prefix) === 0) {
        var seq = parseInt(it.id.slice(prefix.length), 10);
        if (!isNaN(seq) && seq > max) max = seq;
      }
    });
    return prefix + pad(max + 1, 3);
  }

  /* ---------- 增删改查 ---------- */
  function addItem(data) {
    var items = getItems();
    var d = nowDate();
    var item = {
      id: generateId(d),
      type: data.type === 'lost' ? 'lost' : 'found',
      category: data.category || 'other',
      title: data.title || '',
      description: data.description || '',
      features: data.features || '',
      time: data.time || nowString(d),
      location: data.location || '其他区域',
      detailLocation: data.detailLocation || '',
      contactName: data.contactName || '',
      contactPhone: data.contactPhone || '',
      contactWechat: data.contactWechat || '',
      status: 'pending',
      views: 0,
      createdAt: nowString(d),
      image: data.image || (window.CATEGORY_IMAGES && window.CATEGORY_IMAGES[data.category]) || 'img/backpack.svg',
      verifyNote: data.verifyNote || '',
      source: data.source || '同学发布',
      userCreated: true
    };
    items.unshift(item);
    saveItems(items);
    return item;
  }

  function getItem(id) {
    var list = getItems();
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
    return null;
  }

  function updateItem(id, patch) {
    var list = getItems();
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === id) {
        list[i] = Object.assign({}, list[i], patch);
        saveItems(list);
        return list[i];
      }
    }
    return null;
  }

  function removeItem(id) {
    var list = getItems().filter(function (it) { return it.id !== id; });
    saveItems(list);
    removeFavorite(id);
    return true;
  }

  function incrementView(id) {
    var item = getItem(id);
    if (!item) return null;
    return updateItem(id, { views: (item.views || 0) + 1 });
  }

  /* ---------- 多维筛选与排序 ---------- */
  function filterItems(opts) {
    opts = opts || {};
    var q = (opts.q || '').trim().toLowerCase();
    var list = getItems().filter(function (it) {
      if (opts.type && opts.type !== 'all' && it.type !== opts.type) return false;
      if (opts.category && opts.category !== 'all' && it.category !== opts.category) return false;
      if (opts.location && opts.location !== 'all' && it.location !== opts.location) return false;
      if (opts.status && opts.status !== 'all' && it.status !== opts.status) return false;
      if (q) {
        var hay = [it.id, it.title, it.description, it.features, it.location,
          it.detailLocation, catName(it.category), typeName(it.type)]
          .join(' ').toLowerCase();
        if (hay.indexOf(q) < 0) return false;
      }
      return true;
    });

    var sort = opts.sort || 'latest';
    list.sort(function (a, b) {
      if (sort === 'views') return (b.views || 0) - (a.views || 0);
      var ta = parseTime(a.createdAt).getTime();
      var tb = parseTime(b.createdAt).getTime();
      return sort === 'oldest' ? ta - tb : tb - ta;
    });
    return list;
  }

  function similar(item, limit) {
    if (!item) return [];
    var list = getItems().filter(function (it) {
      return it.id !== item.id && (it.category === item.category || it.location === item.location);
    });
    list.sort(function (a, b) {
      var sa = (a.category === item.category ? 2 : 0) + (a.location === item.location ? 1 : 0);
      var sb = (b.category === item.category ? 2 : 0) + (b.location === item.location ? 1 : 0);
      return sb - sa;
    });
    return list.slice(0, limit || 3);
  }

  /* ---------- 收藏 ---------- */
  function getFavorites() { return read(K_FAVS, []); }

  function isFavorite(id) { return getFavorites().indexOf(id) >= 0; }

  function toggleFavorite(id) {
    var favs = getFavorites();
    var idx = favs.indexOf(id);
    if (idx >= 0) favs.splice(idx, 1);
    else favs.unshift(id);
    write(K_FAVS, favs);
    return idx < 0;
  }

  function removeFavorite(id) {
    var favs = getFavorites();
    var idx = favs.indexOf(id);
    if (idx >= 0) {
      favs.splice(idx, 1);
      write(K_FAVS, favs);
    }
  }

  /* ---------- 认领申请 ---------- */
  function getClaims() { return read(K_CLAIMS, []); }

  function addClaim(data) {
    var list = getClaims();
    var claim = Object.assign({
      claimId: 'CL' + Date.now(),
      status: 'pending',
      createdAt: nowString()
    }, data);
    list.unshift(claim);
    write(K_CLAIMS, list);
    return claim;
  }

  /* ---------- 统计 ---------- */
  function stats() {
    var list = getItems();
    var resolved = list.filter(function (it) { return it.status === 'resolved'; }).length;
    var today = nowString().slice(0, 10);
    var todayNew = list.filter(function (it) {
      return String(it.createdAt || '').slice(0, 10) === today;
    }).length;
    var rate = list.length ? Math.round((resolved / list.length) * 1000) / 10 : 0;
    return { total: list.length, resolved: resolved, today: todayNew, rate: rate };
  }

  function countByCategory(id) {
    return getItems().filter(function (it) { return it.category === id; }).length;
  }

  function relative(str) {
    var t = parseTime(str).getTime();
    var diff = Date.now() - t;
    if (isNaN(t)) return '';
    if (diff < 0) diff = 0;
    var min = Math.floor(diff / 60000);
    if (min < 1) return '刚刚';
    if (min < 60) return min + ' 分钟前';
    var hour = Math.floor(min / 60);
    if (hour < 24) return hour + ' 小时前';
    var day = Math.floor(hour / 24);
    if (day < 7) return day + ' 天前';
    return String(str).slice(0, 10);
  }

  return {
    ensureSeed: ensureSeed,
    getItems: getItems,
    saveItems: saveItems,
    getItem: getItem,
    addItem: addItem,
    updateItem: updateItem,
    removeItem: removeItem,
    incrementView: incrementView,
    generateId: generateId,
    filterItems: filterItems,
    similar: similar,
    getFavorites: getFavorites,
    isFavorite: isFavorite,
    toggleFavorite: toggleFavorite,
    getClaims: getClaims,
    addClaim: addClaim,
    stats: stats,
    countByCategory: countByCategory,
    // 工具
    catName: catName,
    catIcon: catIcon,
    typeName: typeName,
    statusName: statusName,
    relative: relative,
    nowString: nowString
  };
})();
