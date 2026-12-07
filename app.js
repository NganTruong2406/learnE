/* app.js — Chọn bài, làm bài, chấm điểm, Admin CRUD, lưu localStorage.
   Toàn bộ logic nằm trong IIFE. Chỉ lộ window.VIEN để test hàm chấm trong console. */
(function () {
  'use strict';

  var KEYS = { data: 'vien.data.v1', best: 'vien.best.v1', theme: 'vien.theme.v1' };
  var MAX_ATTEMPTS = 3;      // 1 lần nộp đầu + 2 lần thử lại
  var ENTER_LOCK_MS = 300;   // khóa Enter sau khi mở popup
  var PART_SIZE = 20;        // số câu chuẩn mỗi phần (chỉ dùng để cảnh báo)

  var LEVEL_LABEL = { correct: 'Đúng', close: 'Gần đúng', wrong: 'Chưa đúng', none: 'Chưa có đáp án' };
  var LEVEL_TITLE = {
    correct: 'Chính xác! Đúng cấu trúc và đáp án.',
    close: 'Gần đúng: đúng cấu trúc, khác từ vựng hoặc cách diễn đạt.',
    wrong: 'Chưa đúng cấu trúc mục tiêu.',
    none: 'Câu này chưa có đáp án mẫu.'
  };
  var ICON = {
    correct: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 12h12"/></svg>',
    wrong: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17"/></svg>',
    none: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="6"/></svg>'
  };

  var state = {
    data: { meta: {}, parts: [], questions: [], reviews: [] },
    view: 'select',          // select | practice | summary | admin
    lastView: null,
    session: null,
    popupOpen: false,
    popupOpenedAt: 0,
    popupCtx: null,          // { qid, canRetry }
    adminEditId: null,
    adminConfirmId: null,
    adminFilterPart: '',
    adminFilterStruct: ''
  };

  /* ================= Tiện ích DOM & chuỗi ================= */
  function $(sel) { return document.querySelector(sel); }
  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function escapeRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

  /* ================= localStorage (bọc try/catch) ================= */
  function storageGet(key) { try { return window.localStorage.getItem(key); } catch (e) { return null; } }
  function storageSet(key, val) { try { window.localStorage.setItem(key, val); return true; } catch (e) { return false; } }
  function storageRemove(key) { try { window.localStorage.removeItem(key); } catch (e) {} }

  /* ================= Dữ liệu ================= */
  function normalizeShape(d) {
    d = d && typeof d === 'object' ? d : {};
    d.meta = d.meta && typeof d.meta === 'object' ? d.meta : {};
    d.parts = Array.isArray(d.parts) ? d.parts : [];
    d.questions = Array.isArray(d.questions) ? d.questions : [];
    d.reviews = Array.isArray(d.reviews) ? d.reviews : [];
    return d;
  }
  function baseVersion() {
    var b = window.EXERCISE_DATA;
    return (b && b.meta && b.meta.version) || 1;
  }
  function baseData() {
    return normalizeShape(window.EXERCISE_DATA ? clone(window.EXERCISE_DATA) : {});
  }
  function loadData() {
    var raw = storageGet(KEYS.data);
    if (!raw) return baseData();
    try {
      var saved = JSON.parse(raw);
      if (saved && saved.baseVersion === baseVersion() && saved.data) {
        return normalizeShape(saved.data);
      }
      console.warn('[VIEN] Dữ liệu đã lưu thuộc phiên bản data.js khác, dùng dữ liệu gốc.');
    } catch (e) {
      console.warn('[VIEN] Không đọc được dữ liệu đã lưu, dùng dữ liệu gốc.', e);
    }
    return baseData();
  }
  function persistData() {
    var ok = storageSet(KEYS.data, JSON.stringify({ baseVersion: baseVersion(), data: state.data }));
    if (!ok) notify('Không lưu được vào trình duyệt. Hãy bấm "Xuất JSON" để giữ dữ liệu.', 'err');
    return ok;
  }
  function findPart(id) { return state.data.parts.find(function (p) { return p && p.id === id; }) || null; }
  function findQuestion(id) { return state.data.questions.find(function (q) { return q && q.id === id; }) || null; }
  function findStructure(q) {
    if (!q) return null;
    var p = findPart(q.partId);
    var list = p && Array.isArray(p.structures) ? p.structures : [];
    return list.find(function (s) { return s && s.id === q.structureId; }) || null;
  }
  function questionsOfPart(pid) {
    return state.data.questions.filter(function (q) { return q && q.partId === pid; });
  }

  /* Kiểm tra dữ liệu. errors: hiện banner. warnings: chỉ console.warn (ví dụ chưa đủ 20 câu). */
  function validateData(d) {
    var errors = [], warnings = [];
    if (!d || !Array.isArray(d.parts)) { errors.push('Thiếu mảng parts.'); return { errors: errors, warnings: warnings }; }
    if (!Array.isArray(d.questions)) { errors.push('Thiếu mảng questions.'); return { errors: errors, warnings: warnings }; }

    var partIds = {}, structIds = {}, structByPart = {};
    d.parts.forEach(function (p) {
      if (!p || !p.id) { errors.push('Có phần thiếu id.'); return; }
      if (partIds[p.id]) errors.push('Trùng id phần: ' + p.id);
      partIds[p.id] = true;
      structByPart[p.id] = {};
      (Array.isArray(p.structures) ? p.structures : []).forEach(function (s) {
        if (!s || !s.id) { errors.push('Có cấu trúc thiếu id trong phần ' + p.id + '.'); return; }
        if (structIds[s.id]) errors.push('Trùng id cấu trúc: ' + s.id);
        structIds[s.id] = true;
        structByPart[p.id][s.id] = true;
      });
    });

    var qIds = {}, perPart = {};
    d.questions.forEach(function (q, i) {
      if (!q || !q.id) { errors.push('Có câu hỏi thiếu id ở vị trí ' + (i + 1) + '.'); return; }
      var label = 'Câu ' + q.id;
      if (qIds[q.id]) errors.push('Trùng id câu hỏi: ' + q.id);
      qIds[q.id] = true;
      if (!partIds[q.partId]) errors.push(label + ': partId "' + q.partId + '" không tồn tại.');
      else perPart[q.partId] = (perPart[q.partId] || 0) + 1;
      if (!structByPart[q.partId] || !structByPart[q.partId][q.structureId]) {
        errors.push(label + ': structureId không thuộc phần này.');
      }
      if (!String(q.vi || '').trim()) errors.push(label + ': thiếu câu tiếng Việt (vi).');
      if (q.answers !== undefined && !Array.isArray(q.answers)) errors.push(label + ': answers phải là mảng.');
      if (q.keywords !== undefined && !(Array.isArray(q.keywords) && q.keywords.every(Array.isArray))) {
        errors.push(label + ': keywords phải là mảng các nhóm (mảng con).');
      }
      if (!(q.answers && q.answers.length) && !(q.keywords && q.keywords.length)) {
        warnings.push(label + ': chưa có đáp án mẫu lẫn từ khóa.');
      }
    });

    d.parts.forEach(function (p) {
      if (!p || !p.id) return;
      var n = perPart[p.id] || 0;
      if (n < PART_SIZE) warnings.push('Phần ' + p.id + ' có ' + n + '/' + PART_SIZE + ' câu.');
    });

    (d.reviews || []).forEach(function (r) {
      var sources = Array.isArray(r.sourcePartIds) ? r.sourcePartIds : [];
      sources.forEach(function (pid) {
        if (!partIds[pid]) errors.push('Bài ôn ' + r.id + ': nguồn ' + pid + ' không tồn tại.');
      });
      var available = sources.reduce(function (sum, pid) {
        var n = perPart[pid] || 0;
        return sum + (r.perPart ? Math.min(Number(r.perPart), n) : n);
      }, 0);
      if (Number(r.count) > available) {
        warnings.push('Bài ôn ' + r.id + ': cần ' + r.count + ' câu nhưng chỉ có ' + available + '.');
      }
    });

    return { errors: errors, warnings: warnings };
  }

  function showBanner(errors) {
    var el = $('#banner');
    if (!el) return;
    if (!errors || !errors.length) { el.hidden = true; el.innerHTML = ''; return; }
    el.innerHTML = '<p><strong>Dữ liệu có lỗi</strong> (app vẫn chạy, nhưng nên sửa):</p><ul>' +
      errors.slice(0, 6).map(function (e) { return '<li>' + esc(e) + '</li>'; }).join('') +
      (errors.length > 6 ? '<li>… và ' + (errors.length - 6) + ' lỗi khác</li>' : '') +
      '</ul><button type="button" class="btn ghost small" id="banner-close">Đóng</button>';
    el.hidden = false;
    $('#banner-close').onclick = function () { el.hidden = true; };
  }

  /* ================= Điểm cao nhất ================= */
  function getBest() {
    var raw = storageGet(KEYS.best);
    try { return (raw && JSON.parse(raw)) || {}; } catch (e) { return {}; }
  }
  function saveBest(key, score, total) {
    if (!key || !total) return;
    var all = getBest();
    var prev = all[key];
    if (!prev || score / total > prev.score / prev.total) {
      all[key] = { score: score, total: total };
      storageSet(KEYS.best, JSON.stringify(all));
    }
  }

  /* ================= Theme ================= */
  function currentTheme() {
    return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }
  function applyTheme(t) {
    document.documentElement.setAttribute('data-theme', t === 'dark' ? 'dark' : 'light');
    var b = $('#theme-btn');
    if (b) b.setAttribute('aria-label', currentTheme() === 'dark' ? 'Đang ở chế độ Tối. Chuyển sang Sáng' : 'Đang ở chế độ Sáng. Chuyển sang Tối');
  }
  function toggleTheme() {
    var next = currentTheme() === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    storageSet(KEYS.theme, next);
  }

  /* ================= Thông báo ================= */
  function notify(text, type) {
    var el = $('#notice');
    if (!el) return;
    el.textContent = text;
    el.className = 'notice' + (type === 'err' ? ' err' : '');
    el.hidden = false;
    clearTimeout(notify.timer);
    notify.timer = setTimeout(function () { el.hidden = true; }, 3500);
  }

  /* =====================================================================
     THUẬT TOÁN CHẤM
     Bước 1 normalize -> Bước 2 đáp án -> Bước 3 từ khóa
     ===================================================================== */

  /* Bước 1a: chuẩn hóa chuỗi: ’ thành ', chữ thường, bỏ dấu câu, thu gọn khoảng trắng */
  function normalize(raw) {
    var s = String(raw == null ? '' : raw).replace(/[\u2018\u2019\u02BC`]/g, "'").toLowerCase();
    s = s.replace(/[.,!?;:"“”()]/g, ' ');
    return s.replace(/\s+/g, ' ').trim();
  }

  var NEGATIVES = [
    ["don't", 'do not'], ["doesn't", 'does not'], ["didn't", 'did not'],
    ["isn't", 'is not'], ["aren't", 'are not'], ["wasn't", 'was not'], ["weren't", 'were not'],
    ["haven't", 'have not'], ["hasn't", 'has not'], ["hadn't", 'had not'],
    ["can't", 'cannot'], ["couldn't", 'could not'], ["won't", 'will not'],
    ["wouldn't", 'would not'], ["shouldn't", 'should not']
  ];

  /* Bước 1b: mở rộng viết tắt. Trả về danh sách ứng viên (xử lý 's và 'd mơ hồ). */
  function expandVariants(norm) {
    var s = String(norm || '');
    NEGATIVES.forEach(function (p) { s = s.split(p[0]).join(p[1]); });
    s = s.split("let's").join('let us').split("i'm").join('i am');
    s = s.replace(/\b([a-z]+)'re\b/g, '$1 are')
         .replace(/\b([a-z]+)'ve\b/g, '$1 have')
         .replace(/\b([a-z]+)'ll\b/g, '$1 will');

    /* 's = is/has, 'd = would/had. Tối đa 4 chỗ mơ hồ (16 ứng viên). */
    var amb = s.match(/\b[a-z]+'[sd]\b/g) || [];
    var k = Math.min(amb.length, 4);
    var out = {};
    for (var mask = 0; mask < (1 << k); mask++) {
      var i = 0;
      var cand = s.replace(/\b([a-z]+)'([sd])\b/g, function (m, w, letter) {
        var n = i++;
        var pick = n < k ? ((mask >> n) & 1) : 0;
        if (letter === 's') return w + (pick ? ' has' : ' is');
        return w + (pick ? ' had' : ' would');
      });
      out[cand.replace(/\s+/g, ' ').trim()] = true;
    }
    return Object.keys(out);
  }

  /* Bảng tra: biến thể chuẩn hóa -> đáp án gốc */
  function buildAnswerIndex(answers) {
    var idx = Object.create(null);
    answers.forEach(function (a) {
      expandVariants(normalize(a)).forEach(function (v) {
        if (idx[v] === undefined) idx[v] = a;
      });
    });
    return idx;
  }

  /* Bước 3: nhóm từ khóa đạt nếu chứa ít nhất một biến thể, khớp theo ranh giới từ */
  function groupMatches(group, variants) {
    return group.some(function (kw) {
      var k = String(kw).trim().toLowerCase();
      if (!k) return false;
      var re = new RegExp('(^|[^a-z0-9])' + escapeRe(k) + '(?![a-z0-9])');
      return variants.some(function (v) { return re.test(v); });
    });
  }

  /* Hàm chấm chính. Trả về { level, missing[], matchedAnswer } */
  function gradeAnswer(q, rawInput) {
    var answers = (q && Array.isArray(q.answers) ? q.answers : [])
      .filter(function (a) { return typeof a === 'string' && a.trim(); });
    var keywords = (q && Array.isArray(q.keywords) ? q.keywords : [])
      .filter(function (g) { return Array.isArray(g) && g.length; });

    if (!answers.length && !keywords.length) return { level: 'none', missing: [], matchedAnswer: null };

    var variants = expandVariants(normalize(String(rawInput == null ? '' : rawInput)));
    var refText = answers.length ? answers[0] : null;

    if (answers.length) {
      var index = buildAnswerIndex(answers);
      for (var i = 0; i < variants.length; i++) {
        if (index[variants[i]] !== undefined) {
          return { level: 'correct', missing: [], matchedAnswer: index[variants[i]] };
        }
      }
    }

    if (keywords.length) {
      var missing = keywords
        .filter(function (g) { return !groupMatches(g, variants); })
        .map(function (g) { return g.join('/'); });
      if (!missing.length) return { level: 'close', missing: [], matchedAnswer: refText };
      return { level: 'wrong', missing: missing, matchedAnswer: refText };
    }
    return { level: 'wrong', missing: [], matchedAnswer: refText };
  }

  /* ================= Bốc câu cho bài ôn ================= */
  function shuffle(list) {
    var a = list.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function buildSessionIds(kind, item) {
    if (kind === 'part') return shuffle(questionsOfPart(item.id).map(function (q) { return q.id; }));
    var sources = Array.isArray(item.sourcePartIds) ? item.sourcePartIds : [];
    var pool = [];
    sources.forEach(function (pid) {
      var ids = shuffle(questionsOfPart(pid).map(function (q) { return q.id; }));
      if (item.perPart) ids = ids.slice(0, Number(item.perPart) || 0);
      pool = pool.concat(ids);
    });
    pool = shuffle(pool);
    var count = Number(item.count);
    return count > 0 ? pool.slice(0, count) : pool;
  }

  /* ================= Phiên làm bài ================= */
  function startSession(key, title, ids, origin) {
    if (!ids.length) { notify('Mục này chưa có câu hỏi nào.', 'err'); return; }
    var results = Object.create(null);
    ids.forEach(function (id) {
      results[id] = { attempts: 0, scored: false, revealed: false, level: null, input: '', missing: [], matched: null, done: false };
    });
    state.session = { key: key, title: title, ids: ids, index: 0, score: 0, results: results, origin: origin };
    state.view = 'practice';
    closePopup();
    render();
  }
  function startPart(id) {
    var p = findPart(id);
    if (!p) return notify('Không tìm thấy phần này.', 'err');
    startSession('part:' + id, p.name, buildSessionIds('part', p), { kind: 'part', id: id });
  }
  function startReview(id) {
    var r = state.data.reviews.find(function (x) { return x && x.id === id; });
    if (!r) return notify('Không tìm thấy bài ôn này.', 'err');
    startSession('review:' + id, r.name, buildSessionIds('review', r), { kind: 'review', id: id });
  }
  function restartSession() {
    var o = state.session && state.session.origin;
    if (!o) return goSelect();
    if (o.kind === 'part') startPart(o.id); else startReview(o.id);
  }
  function startWrongOnly() {
    var s = state.session;
    if (!s) return;
    var ids = s.ids.filter(function (id) {
      var r = s.results[id];
      return !r.scored && r.level !== 'none';
    });
    startSession(null, s.title + ' · câu sai', shuffle(ids), s.origin);
  }
  function finishSession() {
    var s = state.session;
    if (!s) return;
    if (s.key) saveBest(s.key, s.score, s.ids.length);
    state.view = 'summary';
    closePopup();
    render();
  }

  /* ================= Nộp bài, popup, điều hướng câu ================= */
  function flashInput(text) {
    var m = $('#input-msg'), inp = $('#answer');
    if (m) m.textContent = text || '';
    if (inp && text) {
      inp.classList.remove('shake');
      void inp.offsetWidth;
      inp.classList.add('shake');
      inp.focus();
    }
  }

  function submitCurrent() {
    var s = state.session;
    if (!s || state.view !== 'practice' || state.popupOpen) return;
    var qid = s.ids[s.index];
    var q = findQuestion(qid);
    var r = s.results[qid];
    var inp = $('#answer');
    var text = inp ? inp.value.trim() : '';
    if (!text) { flashInput('Bạn chưa nhập câu tiếng Anh. Hãy thử viết một câu nhé.'); return; }
    if (!q || !r || r.done) return;

    var res = gradeAnswer(q, text);
    r.attempts += 1;
    r.input = text;
    r.level = res.level;
    r.missing = res.missing;
    r.matched = res.matchedAnswer;

    var ok = res.level === 'correct' || res.level === 'close';
    // Điểm chỉ tính ở LẦN NỘP ĐẦU TIÊN, và không tính nếu đã xem đáp án
    if (r.attempts === 1 && ok && !r.revealed) { r.scored = true; s.score += 1; }
    if (ok || res.level === 'none') r.done = true;
    if (res.level === 'wrong' && r.attempts >= MAX_ATTEMPTS) { r.done = true; r.revealed = true; }

    flashInput('');
    openPopup(qid);
  }

  function renderPopup(qid) {
    var s = state.session;
    var q = findQuestion(qid);
    var r = s && s.results[qid];
    if (!q || !r) return;
    var lvl = r.level || 'none';
    var isLast = s.index >= s.ids.length - 1;
    var canRetry = lvl === 'wrong' && r.attempts < MAX_ATTEMPTS;
    var answers = (q.answers || []).filter(function (a) { return typeof a === 'string' && a.trim(); });
    var st = findStructure(q);
    state.popupCtx = { qid: qid, canRetry: canRetry };

    var h = [];
    h.push('<div class="pop-top"><span class="badge badge-' + lvl + '">' + ICON[lvl] + LEVEL_LABEL[lvl] + '</span>' +
           '<span class="pop-score">Điểm: ' + s.score + '</span></div>');
    h.push('<h2 id="popup-title" class="pop-title" tabindex="-1">' + esc(LEVEL_TITLE[lvl]) + '</h2>');
    h.push('<div class="pop-row"><span class="label">Bạn đã nhập</span><p class="typed" lang="en">' + esc(r.input || '(trống)') + '</p></div>');
    h.push('<p class="muted small">Lần nộp: ' + r.attempts + ' / ' + MAX_ATTEMPTS + '</p>');
    if (lvl === 'wrong' && r.missing && r.missing.length) {
      h.push('<p class="pop-missing">Thiếu: <strong>' + esc(r.missing.join(', ')) + '</strong></p>');
    }
    if (lvl === 'close') {
      h.push('<p class="muted">Đúng cấu trúc. Hãy đối chiếu đáp án mẫu để chọn cách diễn đạt tự nhiên hơn.</p>');
    }
    if (q.note) h.push('<p class="pop-note"><span class="label">Ghi chú</span>' + esc(q.note) + '</p>');
    if (st) {
      h.push('<div class="pop-struct"><span class="label">' + esc(st.name) + '</span><p class="formula">' + esc(st.formula || '') + '</p></div>');
    }
    if (lvl === 'close' || r.revealed) {
      if (answers.length) {
        h.push('<div class="reveal"><span class="label">' + (lvl === 'close' ? 'Đáp án mẫu để đối chiếu' : 'Đáp án gợi ý') + '</span>' +
               answers.map(function (a) { return '<p class="answer-ref" lang="en">' + esc(a) + '</p>'; }).join('') + '</div>');
      } else {
        h.push('<p class="muted small">Câu này chưa có đáp án mẫu.</p>');
      }
    } else if (lvl === 'wrong' && answers.length) {
      h.push('<button type="button" class="btn ghost reveal-btn" data-act="popup-reveal">Xem đáp án gợi ý</button>');
    }

    h.push('<div class="pop-actions">');
    if (canRetry) {
      h.push('<button type="button" class="btn ghost" data-act="popup-retry">Thử lại (còn ' + (MAX_ATTEMPTS - r.attempts) + ' lượt)</button>');
    }
    h.push('<button type="button" id="popup-next" class="btn primary" data-act="popup-next">' +
           (isLast ? 'Xem kết quả' : 'Câu tiếp theo') + '</button>');
    h.push('</div>');

    $('#popup-body').innerHTML = h.join('');
  }

  function focusPopupNext() {
    var n = $('#popup-next');
    if (n) n.focus();
  }
  function openPopup(qid) {
    renderPopup(qid);
    $('#popup-root').hidden = false;
    state.popupOpen = true;
    state.popupOpenedAt = Date.now();
    focusPopupNext();
  }
  function closePopup() {
    var root = $('#popup-root');
    if (root) root.hidden = true;
    state.popupOpen = false;
    state.popupCtx = null;
    var body = $('#popup-body');
    if (body) body.innerHTML = '';
  }
  function retryCurrent() {
    if (!state.popupCtx || !state.popupCtx.canRetry) return;
    closePopup();
    var inp = $('#answer');
    if (inp) { inp.focus(); inp.select(); }
  }
  function revealCurrent() {
    var s = state.session;
    var qid = state.popupCtx && state.popupCtx.qid;
    if (!s || !qid) return;
    s.results[qid].revealed = true;
    renderPopup(qid);
    focusPopupNext();
  }
  function goNext() {
    var s = state.session;
    if (!s) return;
    closePopup();
    if (s.index >= s.ids.length - 1) return finishSession();
    s.index += 1;
    render();
  }

  /* Phím trong popup: Enter = Câu tiếp theo (hoặc nút đang focus), Esc = Thử lại nếu còn lượt, Tab = focus trap */
  function popupKey(e) {
    if (e.key === 'Tab') { trapFocus(e); return; }
    if (e.key === 'Escape') {
      e.preventDefault();
      if (state.popupCtx && state.popupCtx.canRetry) retryCurrent();
      return;
    }
    if (e.key === 'Enter') {
      e.preventDefault();          // chặn click mặc định, tự xử lý bên dưới
      if (e.isComposing || e.repeat) return;
      if (Date.now() - state.popupOpenedAt < ENTER_LOCK_MS) return;
      var active = document.activeElement;
      var root = $('#popup-root');
      var target = (active && active.tagName === 'BUTTON' && root.contains(active)) ? active : $('#popup-next');
      if (target) target.click();
    }
  }
  function trapFocus(e) {
    var sheet = $('#popup-sheet');
    var f = [].slice.call(sheet.querySelectorAll('button:not([disabled])'));
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1], a = document.activeElement;
    if (e.shiftKey && (a === first || !sheet.contains(a))) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && (a === last || !sheet.contains(a))) { e.preventDefault(); first.focus(); }
  }

  /* ================= Điều hướng vai trò ================= */
  function goSelect() {
    state.view = 'select';
    state.session = null;
    closePopup();
    render();
  }
  function goBack() {
    if (state.view === 'practice' && !window.confirm('Thoát bài này? Tiến độ hiện tại sẽ mất.')) return;
    goSelect();
  }
  function setRole(role) {
    if (role === 'admin') {
      state.view = 'admin';
      state.session = null;
      closePopup();
      render();
    } else if (state.view === 'admin') {
      goSelect();
    }
  }

  /* ================= Render ================= */
  function render() {
    var v = state.view;
    $('#brand-title').textContent = state.data.meta && state.data.meta.title ? state.data.meta.title : 'Luyện chuyển câu';
    $('#back-btn').hidden = v === 'select';
    document.querySelector('[data-act="role-user"]').setAttribute('aria-pressed', String(v !== 'admin'));
    document.querySelector('[data-act="role-admin"]').setAttribute('aria-pressed', String(v === 'admin'));

    if (v === 'select') renderSelect();
    else if (v === 'practice') renderPractice();
    else if (v === 'summary') renderSummary();
    else renderAdmin();

    if (v !== state.lastView) { window.scrollTo(0, 0); state.lastView = v; }
  }

  function cardHtml(o) {
    var best = o.best
      ? '<span class="small muted">Cao nhất: ' + o.best.score + '/' + o.best.total + '</span>'
      : '<span class="small muted">Chưa làm lần nào</span>';
    return '<button type="button" class="card-btn' + (o.review ? ' review' : '') + '" data-act="start-' + o.kind +
      '" data-id="' + esc(o.id) + '"' + (o.disabled ? ' disabled' : '') + '>' +
      '<span class="tag' + (o.review ? ' review' : '') + '">' + o.tag + '</span>' +
      '<strong>' + esc(o.title) + '</strong>' +
      '<span class="small muted">' + esc(o.desc || '') + '</span>' +
      '<span class="small">' + esc(o.meta) + '</span>' + best + '</button>';
  }

  function renderSelect() {
    var best = getBest();
    var h = ['<section class="intro"><h1>Chọn bài luyện</h1>',
      '<p class="muted">Đọc câu tiếng Việt, viết câu tiếng Anh theo cấu trúc, rồi nhấn Enter để chấm.</p></section>',
      '<h2 class="section-title">Theo phần</h2><div class="grid">'];
    state.data.parts.filter(Boolean).forEach(function (p) {
      var n = questionsOfPart(p.id).length;
      h.push(cardHtml({ kind: 'part', id: p.id, title: p.name, desc: p.description,
        meta: n + ' câu hiện có', tag: 'Phần', best: best['part:' + p.id], disabled: n === 0 }));
    });
    h.push('</div><h2 class="section-title">Bài ôn</h2><div class="grid">');
    state.data.reviews.filter(Boolean).forEach(function (r) {
      h.push(cardHtml({ kind: 'review', id: r.id, title: r.name,
        desc: 'Mỗi lượt bốc ngẫu nhiên, không trùng câu trong cùng lượt.',
        meta: 'Mỗi lượt: ' + (r.count || 0) + ' câu', tag: 'Bài ôn', review: true, best: best['review:' + r.id] }));
    });
    h.push('</div>');
    $('#app').innerHTML = h.join('');
  }

  function structBody(st) {
    if (!st) return '<p class="muted">Câu này chưa được gắn cấu trúc.</p>';
    var ex = Array.isArray(st.examples) ? st.examples.filter(Boolean) : [];
    return '<p class="formula">' + esc(st.formula || '(chưa có công thức)') + '</p>' +
      '<p>' + esc(st.usage || '') + '</p>' +
      (ex.length ? '<p class="muted small"><span class="label">Ví dụ</span>' + ex.map(esc).join('<br>') + '</p>' : '');
  }

  function renderPractice() {
    var s = state.session;
    var total = s.ids.length;
    var qid = s.ids[s.index];
    var q = findQuestion(qid);
    if (!q) {
      // câu đã bị xóa giữa chừng: bỏ qua
      if (s.index < total - 1) { s.index += 1; return render(); }
      return finishSession();
    }
    var r = s.results[qid];
    var st = findStructure(q);
    var pct = Math.round((s.index / total) * 100);

    $('#app').innerHTML = [
      '<section class="practice" aria-label="Làm bài">',
      '<div class="progress-head"><span class="pill">Câu ' + (s.index + 1) + ' / ' + total + '</span>',
      '<span class="muted truncate">' + esc(s.title) + '</span>',
      '<span class="pill">Điểm: ' + s.score + '</span></div>',
      '<div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="' + total +
        '" aria-valuenow="' + (s.index + 1) + '"><div class="progress-bar" style="width:' + pct + '%"></div></div>',
      '<div class="practice-grid">',
      '<article class="card question-card"><span class="label">Câu tiếng Việt</span>',
      '<p class="vi-text" lang="vi">' + esc(q.vi || '(Chưa có nội dung câu)') + '</p>',
      '<label class="label" for="answer">Nhập câu tiếng Anh</label>',
      '<input id="answer" class="answer-input" type="text" lang="en" autocomplete="off" ' +
        'autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="Viết câu tiếng Anh..."' +
        (r.done ? ' disabled' : '') + '>',
      '<p class="hint-desktop muted small">Nhấn Enter để nộp</p>',
      '<p id="input-msg" class="msg" role="status" aria-live="polite"></p>',
      '<div class="actions"><button type="button" class="btn primary" data-act="submit"' +
        (r.done ? ' disabled' : '') + '>Nộp bài</button></div>',
      '</article>',
      '<aside class="card struct-card"><details id="struct-details">',
      '<summary><span class="label">Cấu trúc</span><strong>' + esc(st ? st.name : 'Chưa gắn cấu trúc') + '</strong></summary>',
      '<div class="struct-body">' + structBody(st) + '</div></details></aside>',
      '</div></section>'
    ].join('');

    var det = $('#struct-details');
    if (det) det.open = window.matchMedia('(min-width: 900px)').matches;
    var inp = $('#answer');
    if (inp) {
      inp.addEventListener('focus', function () {
        if (window.innerWidth < 768) inp.scrollIntoView({ block: 'center', behavior: 'smooth' });
      });
      if (!r.done) inp.focus();
    }
  }

  function renderSummary() {
    var s = state.session;
    if (!s) return goSelect();
    var total = s.ids.length;
    var pct = total ? Math.round((s.score / total) * 100) : 0;
    var missed = s.ids.filter(function (id) { return !s.results[id].scored; });
    var retryable = missed.filter(function (id) { return s.results[id].level !== 'none'; });
    var best = s.key ? getBest()[s.key] : null;

    var h = ['<section class="summary">',
      '<article class="card score-card">',
      '<span class="label">Kết quả · ' + esc(s.title) + '</span>',
      '<p class="big-score">' + s.score + ' <span>/ ' + total + '</span></p>',
      '<p class="muted">' + pct + '% số câu đúng ngay ở lần nộp đầu tiên</p>',
      best ? '<p class="small muted">Điểm cao nhất của mục này: ' + best.score + ' / ' + best.total + '</p>' : '',
      '<div class="actions wrap center">',
      '<button type="button" class="btn primary" data-act="restart">Làm lại</button>',
      retryable.length ? '<button type="button" class="btn ghost" data-act="retry-wrong">Chỉ làm lại các câu sai (' + retryable.length + ')</button>' : '',
      '<button type="button" class="btn ghost" data-act="select">Chọn bài khác</button>',
      '</div></article>'];

    if (missed.length) {
      h.push('<h2 class="section-title">Câu chưa đạt ngay</h2>');
      missed.forEach(function (id) {
        var q = findQuestion(id), r = s.results[id];
        if (!q) return;
        h.push('<article class="card miss-card"><p class="vi-text small" lang="vi">' + esc(q.vi) + '</p>' +
          '<p><span class="label">Bạn đã nhập</span>' + esc(r.input || '(chưa nộp)') + '</p>' +
          '<p><span class="label">Đáp án mẫu</span>' + esc((q.answers || [])[0] || '(chưa có)') + '</p></article>');
      });
    }
    h.push('</section>');
    $('#app').innerHTML = h.join('');
  }

  /* ================= Admin ================= */
  function renderAdmin() {
    $('#app').innerHTML = [
      '<section class="admin">',
      '<div class="admin-head"><div><h1>Quản lý câu hỏi</h1>',
      '<p class="muted small">Dữ liệu lưu trên trình duyệt này. Hãy Xuất JSON để sao lưu hoặc chuyển sang máy khác.</p></div>',
      '<div class="admin-tools">',
      '<button type="button" class="btn ghost small" data-act="admin-export">Xuất JSON</button>',
      '<button type="button" class="btn ghost small" data-act="admin-import">Nhập JSON</button>',
      '<button type="button" class="btn ghost small" data-act="admin-restore">Khôi phục dữ liệu gốc</button>',
      '<button type="button" class="btn ghost small danger-text" data-act="admin-clear">Xóa dữ liệu đã lưu</button>',
      '</div></div>',
      '<article class="card">',
      '<h2 id="form-title" class="card-title">Thêm câu hỏi mới</h2>',
      '<div class="form-grid">',
      '<label class="field"><span>Phần</span><select id="f-part" data-change="part"></select></label>',
      '<label class="field"><span>Cấu trúc</span><select id="f-struct"></select></label>',
      '</div>',
      '<label class="field"><span>Câu tiếng Việt</span><input id="f-vi" type="text" lang="vi" placeholder="Ví dụ: Tôi sống ở đây được ba năm rồi."></label>',
      '<label class="field"><span>Đáp án mẫu (mỗi dòng một đáp án)</span><textarea id="f-answers" rows="3" lang="en" spellcheck="false"></textarea></label>',
      '<label class="field"><span>Nhóm từ khóa (mỗi dòng một nhóm, các biến thể cách nhau bằng dấu /)</span><textarea id="f-keywords" rows="2" lang="en" spellcheck="false" placeholder="have/has"></textarea></label>',
      '<label class="field"><span>Ghi chú</span><textarea id="f-note" rows="2"></textarea></label>',
      '<p id="f-msg" class="msg" role="status" aria-live="polite"></p>',
      '<div class="actions wrap">',
      '<button type="button" class="btn primary" data-act="admin-save">Lưu câu hỏi</button>',
      '<button type="button" class="btn ghost" id="f-cancel" data-act="admin-cancel" hidden>Hủy sửa</button>',
      '</div></article>',
      '<div class="admin-filter">',
      '<label class="field inline"><span>Lọc theo phần</span><select id="flt-part" data-change="filter-part"></select></label>',
      '<label class="field inline"><span>Lọc theo cấu trúc</span><select id="flt-struct" data-change="filter-struct"></select></label>',
      '<span id="admin-count" class="muted small"></span></div>',
      '<div id="admin-list" class="list"></div>',
      '</section>'
    ].join('');
    adminReset();
    populateFormParts('');
    populateFilters();
    renderAdminList();
  }

  function renderAdminList() {
    var list = $('#admin-list');
    if (!list) return;
    var qs = state.data.questions.filter(function (q) {
      return q && (!state.adminFilterPart || q.partId === state.adminFilterPart) &&
        (!state.adminFilterStruct || q.structureId === state.adminFilterStruct);
    });
    var cnt = $('#admin-count');
    if (cnt) cnt.textContent = qs.length + ' / ' + state.data.questions.length + ' câu';
    if (!qs.length) { list.innerHTML = '<p class="muted">Không có câu nào khớp bộ lọc.</p>'; return; }

    list.innerHTML = qs.map(function (q) {
      var p = findPart(q.partId), s = findStructure(q);
      var confirming = state.adminConfirmId === q.id;
      return '<article class="row-card"><div class="row-main">' +
        '<div class="row-meta"><span class="chip">' + esc(q.id) + '</span>' +
        '<span class="chip">' + esc(p ? p.name : 'Chưa gắn phần') + '</span>' +
        '<span class="chip">' + esc(s ? s.name : 'Chưa gắn cấu trúc') + '</span></div>' +
        '<p class="row-vi" lang="vi">' + esc(q.vi || '(trống)') + '</p>' +
        '<p class="muted small">Đáp án mẫu: ' + (q.answers ? q.answers.length : 0) +
        ' · Nhóm từ khóa: ' + (q.keywords ? q.keywords.length : 0) + '</p></div>' +
        '<div class="row-actions">' +
        '<button type="button" class="btn ghost small" data-act="admin-edit" data-id="' + esc(q.id) + '">Sửa</button>' +
        '<button type="button" class="btn danger small" data-act="admin-delete" data-id="' + esc(q.id) + '">' +
        (confirming ? 'Xác nhận xóa' : 'Xóa') + '</button></div></article>';
    }).join('');
  }

  function populateFormParts(selected) {
    var sel = $('#f-part');
    if (!sel) return;
    sel.innerHTML = '<option value="">-- Chọn phần --</option>' + state.data.parts.filter(Boolean).map(function (p) {
      return '<option value="' + esc(p.id) + '">' + esc(p.name) + '</option>';
    }).join('');
    sel.value = selected || '';
    populateFormStructs(sel.value, '');
  }
  function populateFormStructs(partId, selected) {
    var sel = $('#f-struct');
    if (!sel) return;
    var p = findPart(partId);
    var list = p && Array.isArray(p.structures) ? p.structures : [];
    sel.innerHTML = '<option value="">-- Chọn cấu trúc --</option>' + list.filter(Boolean).map(function (s) {
      return '<option value="' + esc(s.id) + '">' + esc(s.name) + '</option>';
    }).join('');
    sel.value = selected || '';
  }
  function populateFilters() {
    var p = $('#flt-part'), s = $('#flt-struct');
    if (!p || !s) return;
    p.innerHTML = '<option value="">Tất cả phần</option>' + state.data.parts.filter(Boolean).map(function (part) {
      return '<option value="' + esc(part.id) + '">' + esc(part.name) + '</option>';
    }).join('');
    p.value = state.adminFilterPart;
    var list = [];
    state.data.parts.filter(Boolean).forEach(function (part) {
      if (!state.adminFilterPart || part.id === state.adminFilterPart) list = list.concat(part.structures || []);
    });
    s.innerHTML = '<option value="">Tất cả cấu trúc</option>' + list.filter(Boolean).map(function (x) {
      return '<option value="' + esc(x.id) + '">' + esc(x.name) + '</option>';
    }).join('');
    s.value = state.adminFilterStruct;
  }

  function adminEdit(id) {
    var q = findQuestion(id);
    if (!q) return;
    state.adminEditId = id;
    populateFormParts(q.partId);
    populateFormStructs(q.partId, q.structureId);
    $('#f-vi').value = q.vi || '';
    $('#f-answers').value = (q.answers || []).join('\n');
    $('#f-keywords').value = (q.keywords || []).map(function (g) { return g.join('/'); }).join('\n');
    $('#f-note').value = q.note || '';
    $('#form-title').textContent = 'Sửa câu ' + id;
    $('#f-cancel').hidden = false;
    $('#f-msg').textContent = '';
    $('#f-vi').scrollIntoView({ block: 'center', behavior: 'smooth' });
    $('#f-vi').focus();
  }

  function adminReset() {
    state.adminEditId = null;
    ['#f-vi', '#f-answers', '#f-keywords', '#f-note'].forEach(function (sel) {
      var el = $(sel); if (el) el.value = '';
    });
    var t = $('#form-title'); if (t) t.textContent = 'Thêm câu hỏi mới';
    var c = $('#f-cancel'); if (c) c.hidden = true;
    var m = $('#f-msg'); if (m) { m.textContent = ''; m.className = 'msg'; }
  }

  function parseLines(text) {
    return String(text || '').split(/\r?\n/).map(function (s) { return s.trim(); }).filter(Boolean);
  }
  function parseKeywords(text) {
    return parseLines(text)
      .map(function (line) { return line.split('/').map(function (s) { return s.trim().toLowerCase(); }).filter(Boolean); })
      .filter(function (g) { return g.length; });
  }
  function nextQuestionId() {
    var max = 0;
    state.data.questions.forEach(function (q) {
      var m = /^q(\d+)$/.exec(String(q && q.id || ''));
      if (m) max = Math.max(max, Number(m[1]));
    });
    var n = max + 1, id;
    do { id = 'q' + String(n).padStart(3, '0'); n++; } while (findQuestion(id));
    return id;
  }

  function adminSave() {
    var msg = $('#f-msg');
    function fail(text) { msg.textContent = text; msg.className = 'msg'; }

    var partId = $('#f-part').value, structId = $('#f-struct').value;
    var vi = $('#f-vi').value.trim();
    if (!vi) return fail('Câu tiếng Việt không được để trống.');
    var part = findPart(partId);
    if (!part) return fail('Hãy chọn phần.');
    var okStruct = (part.structures || []).some(function (s) { return s && s.id === structId; });
    if (!okStruct) return fail('Hãy chọn cấu trúc thuộc phần đã chọn.');

    var q = {
      id: '', partId: partId, structureId: structId, vi: vi,
      answers: parseLines($('#f-answers').value),
      keywords: parseKeywords($('#f-keywords').value),
      note: $('#f-note').value.trim()
    };
    if (state.adminEditId) {
      var idx = state.data.questions.findIndex(function (x) { return x && x.id === state.adminEditId; });
      if (idx < 0) return fail('Không tìm thấy câu cần sửa.');
      q.id = state.adminEditId;
      state.data.questions[idx] = q;
    } else {
      q.id = nextQuestionId();
      state.data.questions.push(q);
    }
    persistData();
    showBanner(validateData(state.data).errors);
    var savedId = q.id;
    adminReset();
    populateFilters();
    renderAdminList();
    notify('Đã lưu câu ' + savedId + '.');
  }

  function adminDelete(id) {
    if (state.adminConfirmId !== id) {
      state.adminConfirmId = id;
      renderAdminList();
      return;
    }
    state.data.questions = state.data.questions.filter(function (q) { return q && q.id !== id; });
    state.adminConfirmId = null;
    if (state.adminEditId === id) adminReset();
    persistData();
    showBanner(validateData(state.data).errors);
    renderAdminList();
    notify('Đã xóa câu ' + id + '.');
  }

  function exportJSON() {
    try {
      var blob = new Blob([JSON.stringify(state.data, null, 2)], { type: 'application/json' });
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = 'vien-exercise-data.json';
      document.body.appendChild(a);
      a.click();
      setTimeout(function () { URL.revokeObjectURL(url); a.remove(); }, 0);
      notify('Đã xuất file JSON.');
    } catch (e) {
      notify('Trình duyệt không cho phép xuất file.', 'err');
    }
  }

  function onImportFile(input) {
    var file = input.files && input.files[0];
    input.value = '';
    if (!file) return;
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var obj = JSON.parse(String(reader.result));
        if (!obj || !Array.isArray(obj.parts) || !Array.isArray(obj.questions)) {
          return notify('File không đúng cấu trúc (thiếu parts hoặc questions).', 'err');
        }
        var candidate = normalizeShape(obj);
        var v = validateData(candidate);
        if (v.errors.length) return notify('File có lỗi: ' + v.errors[0], 'err');
        state.data = candidate;
        persistData();
        showBanner([]);
        adminReset();
        populateFilters();
        renderAdminList();
        notify('Đã nhập ' + candidate.questions.length + ' câu.');
      } catch (err) {
        notify('Không đọc được file JSON.', 'err');
      }
    };
    reader.onerror = function () { notify('Không đọc được file.', 'err'); };
    reader.readAsText(file);
  }

  function adminRestore() {
    if (!window.confirm('Khôi phục dữ liệu gốc từ data.js? Mọi thêm/sửa/xóa đã lưu trên trình duyệt này sẽ mất.')) return;
    storageRemove(KEYS.data);
    state.data = baseData();
    afterDataReplaced();
    notify('Đã khôi phục dữ liệu gốc.');
  }
  function adminClear() {
    if (!window.confirm('Xóa dữ liệu đã chỉnh sửa và điểm cao nhất lưu trên trình duyệt này?')) return;
    storageRemove(KEYS.data);
    storageRemove(KEYS.best);
    state.data = baseData();
    afterDataReplaced();
    notify('Đã xóa dữ liệu đã lưu.');
  }
  function afterDataReplaced() {
    showBanner(validateData(state.data).errors);
    state.adminFilterPart = '';
    state.adminFilterStruct = '';
    if (state.view === 'admin') {
      adminReset();
      populateFormParts('');
      populateFilters();
      renderAdminList();
    }
  }

  /* ================= Sự kiện ================= */
  function onAction(act, el) {
    switch (act) {
      case 'start-part': startPart(el.getAttribute('data-id')); break;
      case 'start-review': startReview(el.getAttribute('data-id')); break;
      case 'submit': submitCurrent(); break;
      case 'retry-wrong': startWrongOnly(); break;
      case 'restart': restartSession(); break;
      case 'select': goSelect(); break;
      case 'back': goBack(); break;
      case 'role-user': if (state.view === 'admin') setRole('user'); break;
      case 'role-admin': setRole('admin'); break;
      case 'theme': toggleTheme(); break;
      case 'popup-next': goNext(); break;
      case 'popup-retry': retryCurrent(); break;
      case 'popup-reveal': revealCurrent(); break;
      case 'admin-save': adminSave(); break;
      case 'admin-cancel': adminReset(); break;
      case 'admin-edit': adminEdit(el.getAttribute('data-id')); break;
      case 'admin-delete': adminDelete(el.getAttribute('data-id')); break;
      case 'admin-export': exportJSON(); break;
      case 'admin-import': $('#import-file').click(); break;
      case 'admin-restore': adminRestore(); break;
      case 'admin-clear': adminClear(); break;
    }
  }

  function onChange(e) {
    var t = e.target;
    if (t && t.id === 'import-file') return onImportFile(t);
    var kind = t && t.getAttribute ? t.getAttribute('data-change') : null;
    if (kind === 'part') populateFormStructs(t.value, '');
    else if (kind === 'filter-part') {
      state.adminFilterPart = t.value;
      state.adminFilterStruct = '';
      populateFilters();
      renderAdminList();
    } else if (kind === 'filter-struct') {
      state.adminFilterStruct = t.value;
      renderAdminList();
    }
  }

  function onKeydown(e) {
    if (state.popupOpen) return popupKey(e);
    if (e.key === 'Enter' && e.target && e.target.id === 'answer' && !e.isComposing && !e.repeat) {
      e.preventDefault();
      if (e.target.value.trim()) submitCurrent();   // ô trống: không làm gì
    }
  }

  function init() {
    state.data = loadData();
    var report = validateData(state.data);
    report.errors.concat(report.warnings).forEach(function (m) { console.warn('[VIEN] ' + m); });
    showBanner(report.errors);
    applyTheme(currentTheme());

    document.addEventListener('click', function (e) {
      var el = e.target && e.target.closest ? e.target.closest('[data-act]') : null;
      if (el) onAction(el.getAttribute('data-act'), el);
    });
    document.addEventListener('change', onChange);
    document.addEventListener('keydown', onKeydown);
    render();
  }

  window.VIEN = {
    normalize: normalize,
    expandVariants: expandVariants,
    gradeAnswer: gradeAnswer,
    validateData: validateData,
    buildSessionIds: buildSessionIds,
    shuffle: shuffle
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();