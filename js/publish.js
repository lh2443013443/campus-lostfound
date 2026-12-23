/* 发布信息：表单校验、图片本地预览、实时卡片预览与提交 */
(function () {
  UI.mountLayout();

  var form = document.getElementById('publishForm');
  var titleEl = document.getElementById('fTitle');
  var categoryEl = document.getElementById('fCategory');
  var timeEl = document.getElementById('fTime');
  var locationEl = document.getElementById('fLocation');
  var detailLocEl = document.getElementById('fDetailLocation');
  var descEl = document.getElementById('fDesc');
  var featuresEl = document.getElementById('fFeatures');
  var contactNameEl = document.getElementById('fContactName');
  var phoneEl = document.getElementById('fContactPhone');
  var wechatEl = document.getElementById('fWechat');
  var agreeEl = document.getElementById('fAgree');
  var imageEl = document.getElementById('fImage');
  var uploadBox = document.getElementById('uploadBox');
  var previewBox = document.getElementById('previewBox');

  var state = { type: 'found', image: '' };

  /* 默认时间：当前时间（本地时区） */
  function pad(n) { return n < 10 ? '0' + n : '' + n; }
  function nowLocalInput() {
    var d = new Date();
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) +
      'T' + pad(d.getHours()) + ':' + pad(d.getMinutes());
  }
  timeEl.value = nowLocalInput();

  /* 下拉选项 */
  (window.CATEGORIES || []).forEach(function (c) {
    var op = document.createElement('option');
    op.value = c.id;
    op.textContent = c.name + ' — ' + c.desc;
    categoryEl.appendChild(op);
  });

  var firstLoc = document.createElement('option');
  firstLoc.value = '';
  firstLoc.textContent = '请选择地点';
  locationEl.appendChild(firstLoc);
  (window.LOCATIONS || []).forEach(function (name) {
    var op = document.createElement('option');
    op.value = name;
    op.textContent = name;
    locationEl.appendChild(op);
  });
  locationEl.value = '';

  /* 类型切换 */
  document.getElementById('typeSwitch').addEventListener('click', function (e) {
    var btn = e.target.closest('.type-option');
    if (!btn) return;
    state.type = btn.getAttribute('data-type');
    Array.prototype.forEach.call(this.querySelectorAll('.type-option'), function (b) {
      b.classList.toggle('on', b === btn);
    });
    updatePreview();
  });

  /* 图片上传（本地 DataURL，限制 2MB） */
  imageEl.addEventListener('change', function () {
    var file = imageEl.files && imageEl.files[0];
    if (!file) return;
    if (!/^image\//.test(file.type)) {
      UI.toast('请选择图片文件');
      imageEl.value = '';
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      UI.toast('图片超过 2MB，请压缩后再上传');
      imageEl.value = '';
      return;
    }
    var reader = new FileReader();
    reader.onload = function () {
      state.image = reader.result;
      uploadBox.innerHTML = '<img src="' + state.image + '" alt="预览">';
      updatePreview();
      UI.toast('图片已载入本地预览', 'ok');
    };
    reader.readAsDataURL(file);
  });

  /* 实时预览 */
  function updatePreview() {
    var item = {
      id: 'SW' + '预览编号',
      type: state.type,
      category: categoryEl.value || 'other',
      title: titleEl.value.trim() || (state.type === 'found' ? '拾获物品标题预览' : '丢失物品标题预览'),
      description: descEl.value.trim() || '在这里填写物品发现或丢失的经过，越具体越容易找到。',
      image: state.image || (window.CATEGORY_IMAGES && window.CATEGORY_IMAGES[categoryEl.value]) || 'img/backpack.svg',
      location: locationEl.value || '发生地点',
      views: 0,
      createdAt: Store.nowString()
    };
    previewBox.innerHTML = UI.cardHTML(item);
  }

  ['fTitle', 'fCategory', 'fLocation', 'fDesc'].forEach(function (id) {
    var el = document.getElementById(id);
    el.addEventListener('input', updatePreview);
    el.addEventListener('change', updatePreview);
  });

  /* 校验工具 */
  function clearErrors() {
    Array.prototype.forEach.call(form.querySelectorAll('.input, .select, .textarea'), function (el) {
      el.classList.remove('err');
    });
    Array.prototype.forEach.call(form.querySelectorAll('.field-error'), function (el) {
      el.classList.remove('show');
    });
  }

  function setError(id, msg) {
    var input = document.getElementById(id);
    if (input) input.classList.add('err');
    var tip = form.querySelector('.field-error[data-for="' + id + '"]');
    if (tip) {
      if (msg) tip.textContent = msg;
      tip.classList.add('show');
    }
  }

  function isPhoneLike(v) {
    if (/内线/.test(v)) return true;
    if (v.indexOf('*') >= 0) return true;
    return /^1[3-9]\d{9}$/.test(v) || /^0\d{2,3}-?\d{7,8}$/.test(v) || /^\d{4,8}$/.test(v);
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    clearErrors();

    var title = titleEl.value.trim();
    var category = categoryEl.value;
    var time = timeEl.value;
    var place = locationEl.value;
    var desc = descEl.value.trim();
    var features = featuresEl.value.trim();
    var contactName = contactNameEl.value.trim();
    var phone = phoneEl.value.trim();

    var ok = true;
    var firstErr = null;
    function fail(id, msg) {
      setError(id, msg);
      ok = false;
      if (!firstErr) firstErr = id;
    }

    if (title.length < 4) fail('fTitle');
    if (!category) fail('fCategory');
    if (!time) fail('fTime');
    if (!place) fail('fLocation');
    if (desc.length < 10) fail('fDesc');
    if (features.length < 2) fail('fFeatures');
    if (!contactName) fail('fContactName');
    if (!phone || !isPhoneLike(phone)) fail('fContactPhone', '请填写有效的电话、内线或脱敏号码');
    if (!agreeEl.checked) fail('fAgree');

    if (!ok) {
      var el = document.getElementById(firstErr);
      if (el && el.scrollIntoView) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      UI.toast('请检查标红的必填项');
      return;
    }

    /* 隐私提示：完整手机号二次确认 */
    if (/^1[3-9]\d{9}$/.test(phone)) {
      var sure = window.confirm('你填写的是完整手机号，可能会被陌生人看到。\n建议改为 138****6621 这类脱敏格式。\n\n仍要使用完整号码发布吗？');
      if (!sure) {
        setError('fContactPhone', '建议改为脱敏格式后再发布');
        phoneEl.focus();
        return;
      }
    }

    var normalizedTime = time.replace('T', ' ');
    var item;
    try {
      item = Store.addItem({
        type: state.type,
        category: category,
        title: title,
        description: desc,
        features: features,
        time: normalizedTime,
        location: place,
        detailLocation: detailLocEl.value.trim(),
        contactName: contactName,
        contactPhone: phone,
        contactWechat: wechatEl.value.trim(),
        image: state.image,
        verifyNote: '请说明物品的独有细节（如贴纸、划痕、内含物），工作人员核对后当面交还。',
        source: '同学发布'
      });
    } catch (err) {
      UI.toast('保存失败，可能是浏览器存储空间已满，请压缩图片后重试');
      return;
    }

    if (!item) {
      UI.toast('保存失败，请稍后重试');
      return;
    }

    UI.toast('发布成功，正在跳转详情页…', 'ok');
    setTimeout(function () {
      location.href = 'detail.html?id=' + encodeURIComponent(item.id) + '&new=1';
    }, 600);
  });

  document.getElementById('resetFormBtn').addEventListener('click', function () {
    setTimeout(function () {
      state.image = '';
      uploadBox.innerHTML = '＋';
      timeEl.value = nowLocalInput();
      locationEl.value = '';
      updatePreview();
    }, 0);
  });

  updatePreview();
})();
