/* ==========================================================================
   Agentic AI Engineering Framework · 演示脚本（所有章节共用）
   - CHAPTERS：章节文件的播放顺序。新增 / 重命名章节文件时只需修改这里。
   - ← → 翻页；到章节末尾会自动进入下一个章节文件。O 总览，? 帮助。
   ========================================================================== */
(function () {
  'use strict';

  var CHAPTERS = [
    { file: 'index.html',               no: '00', title: '封面 · 目录' },
    { file: '01-challenges.html',       no: '01', title: '现状与挑战' },
    { file: '02-solution.html',         no: '02', title: '核心方案' },
    { file: '03-governance.html',       no: '03', title: '工程治理' },
    { file: '04-defect-loop.html',      no: '04', title: '缺陷闭环' },
    { file: '05-quality-security.html', no: '05', title: '质量与安全' },
    { file: '06-pilot.html',            no: '06', title: '落地计划' }
  ];
  var DECK_TITLE = 'Agentic AI Engineering Framework';
  if (/[?&]static\b/.test(location.search)) document.documentElement.classList.add('static');

  /* ---------- 图标与箭头（所有页面共用） ---------- */
  var MARK = function (id, color) {
    return '<marker id="' + id + '" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="' + color + '"/></marker>';
  };
  var SPRITE =
    '<svg class="deck-sprite" aria-hidden="true"><defs>' +
    MARK('ah', '#7a89a3') + MARK('ahb', '#5b9bff') + MARK('ahr', '#f87171') + MARK('ahg', '#4ade80') +
    MARK('aha', '#fbbf24') + MARK('aht', '#34d3bd') + MARK('ahp', '#a78bfa') +
    '<symbol id="i-check" viewBox="0 0 24 24"><polyline points="4 12.5 9.5 18 20 6.5"/></symbol>' +
    '<symbol id="i-x" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></symbol>' +
    '<symbol id="i-alert" viewBox="0 0 24 24"><path d="M12 3.5 22 20.5H2z"/><path d="M12 10v4.5"/><circle cx="12" cy="17.6" r=".7" fill="currentColor"/></symbol>' +
    '<symbol id="i-shield" viewBox="0 0 24 24"><path d="M12 3 20 6v6c0 4.6-3.4 8-8 9-4.6-1-8-4.4-8-9V6z"/><polyline points="8.5 12 11 14.5 15.5 9.5"/></symbol>' +
    '<symbol id="i-doc" viewBox="0 0 24 24"><path d="M6 3h8l5 5v13H6z"/><path d="M14 3v5h5"/><path d="M9 13h7M9 17h7"/></symbol>' +
    '<symbol id="i-layers" viewBox="0 0 24 24"><path d="M12 3 21 8l-9 5-9-5z"/><path d="M3 12.5l9 5 9-5"/><path d="M3 16.5l9 5 9-5"/></symbol>' +
    '<symbol id="i-chip" viewBox="0 0 24 24"><rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/></symbol>' +
    '<symbol id="i-bug" viewBox="0 0 24 24"><rect x="7" y="8" width="10" height="12" rx="5"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/><path d="M3 13h4M17 13h4M4 7l3 2.5M20 7l-3 2.5M4 19l3-2.5M20 19l-3-2.5M12 11v8"/></symbol>' +
    '<symbol id="i-users" viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6"/><circle cx="17.5" cy="9" r="2.5"/><path d="M16.5 14.2c3 .2 5 2.3 5 5.3"/></symbol>' +
    '<symbol id="i-lock" viewBox="0 0 24 24"><rect x="4.5" y="10.5" width="15" height="10" rx="2"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/></symbol>' +
    '<symbol id="i-target" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/></symbol>' +
    '<symbol id="i-loop" viewBox="0 0 24 24"><path d="M20 12a8 8 0 0 1-13.7 5.6"/><path d="M4 12A8 8 0 0 1 17.7 6.4"/><polyline points="18 2.5 18 6.5 14 6.5"/><polyline points="6 21.5 6 17.5 10 17.5"/></symbol>' +
    '<symbol id="i-eye" viewBox="0 0 24 24"><path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></symbol>' +
    '<symbol id="i-flag" viewBox="0 0 24 24"><path d="M5 21V4"/><path d="M5 4h12l-2.5 4L17 12H5"/></symbol>' +
    '<symbol id="i-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></symbol>' +
    '<symbol id="i-git" viewBox="0 0 24 24"><circle cx="6" cy="5.5" r="2.2"/><circle cx="6" cy="18.5" r="2.2"/><circle cx="18" cy="8" r="2.2"/><path d="M6 7.7v8.6"/><path d="M18 10.2c0 4-6 3-11 6.5"/></symbol>' +
    '<symbol id="i-chart" viewBox="0 0 24 24"><path d="M4 4v16h16"/><path d="M8 16v-4M12 16V8M16 16v-6M20 16V5"/></symbol>' +
    '<symbol id="i-zap" viewBox="0 0 24 24"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></symbol>' +
    '<symbol id="i-search" viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.3-4.3"/></symbol>' +
    '<symbol id="i-sliders" viewBox="0 0 24 24"><path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/></symbol>' +
    '<symbol id="i-book" viewBox="0 0 24 24"><path d="M4 4.5A1.5 1.5 0 0 1 5.5 3H20v15H5.5A1.5 1.5 0 0 0 4 19.5z"/><path d="M4 19.5A1.5 1.5 0 0 0 5.5 21H20"/></symbol>' +
    '<symbol id="i-user" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/></symbol>' +
    '<symbol id="i-compass" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5z"/></symbol>' +
    '<symbol id="i-terminal" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/><polyline points="7 9 10 12 7 15"/><path d="M12.5 15h4.5"/></symbol>' +
    '<symbol id="i-monitor" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></symbol>' +
    '<symbol id="i-gauge" viewBox="0 0 24 24"><path d="M4 18a8 8 0 1 1 16 0"/><path d="M12 18l4-6"/><circle cx="12" cy="18" r="1" fill="currentColor"/></symbol>' +
    '<symbol id="i-tag" viewBox="0 0 24 24"><path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.4"/></symbol>' +
    '<symbol id="i-play" viewBox="0 0 24 24"><polygon points="7 4 20 12 7 20 7 4"/></symbol>' +
    '<symbol id="i-code" viewBox="0 0 24 24"><polyline points="8 7 3 12 8 17"/><polyline points="16 7 21 12 16 17"/><path d="M13.5 5l-3 14"/></symbol>' +
    '<symbol id="i-key" viewBox="0 0 24 24"><circle cx="7.5" cy="15.5" r="3.5"/><path d="M10 13l9-9M16 7l3 3"/></symbol>' +
    '<symbol id="i-globe" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.2 3 14.8 0 18M12 3c-3 3.2-3 14.8 0 18"/></symbol>' +
    '<symbol id="i-grid" viewBox="0 0 24 24"><rect x="4" y="4" width="6.5" height="6.5" rx="1.2"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.2"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.2"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.2"/></symbol>' +
    '<symbol id="i-bot" viewBox="0 0 24 24"><rect x="4.5" y="8" width="15" height="11" rx="3"/><path d="M12 8V4.8"/><circle cx="12" cy="3.6" r="1.2"/><circle cx="9.3" cy="13.2" r="1.3" fill="currentColor"/><circle cx="14.7" cy="13.2" r="1.3" fill="currentColor"/><path d="M2 12.5v3M22 12.5v3M9.5 16.6h5"/></symbol>' +
    '<symbol id="i-spark" viewBox="0 0 24 24"><path d="M12 2.5l2.2 6.3 6.3 2.2-6.3 2.2L12 19.5l-2.2-6.3L3.5 11l6.3-2.2z"/><path d="M19 17v4M17 19h4"/></symbol>' +
    '<symbol id="i-md" viewBox="0 0 24 24"><path d="M6 3h8l5 5v13H6z"/><path d="M14 3v5h5"/><path d="M8.5 18v-5l2 2.4 2-2.4v5"/><path d="M16 13v5M14.4 16.4 16 18l1.6-1.6"/></symbol>' +
    '<symbol id="i-up" viewBox="0 0 24 24"><path d="M12 19V5"/><polyline points="6 11 12 5 18 11"/></symbol>' +
    '<symbol id="i-down" viewBox="0 0 24 24"><path d="M12 5v14"/><polyline points="6 13 12 19 18 13"/></symbol>' +
    '<symbol id="i-msg" viewBox="0 0 24 24"><path d="M4 5h16v11H10l-5 4v-4H4z"/></symbol>' +
    '<symbol id="i-folder" viewBox="0 0 24 24"><path d="M3 6.5A1.5 1.5 0 0 1 4.5 5H9l2 2.5h8.5A1.5 1.5 0 0 1 21 9v9.5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5z"/></symbol>' +
    '<symbol id="i-ruler" viewBox="0 0 24 24"><rect x="2.5" y="8" width="19" height="8" rx="1.5"/><path d="M6.5 8v3M10 8v4.5M13.5 8v3M17 8v4.5"/></symbol>' +
    '<symbol id="i-db" viewBox="0 0 24 24"><ellipse cx="12" cy="5.5" rx="7.5" ry="2.8"/><path d="M4.5 5.5v13c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8v-13"/><path d="M4.5 12c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8"/></symbol>' +
    '<symbol id="i-ban" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M5.6 5.6l12.8 12.8"/></symbol>' +
    '<symbol id="i-link" viewBox="0 0 24 24"><path d="M10 14a4.5 4.5 0 0 0 6.4 0l3-3a4.5 4.5 0 0 0-6.4-6.4l-1.2 1.2"/><path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3 3a4.5 4.5 0 0 0 6.4 6.4l1.2-1.2"/></symbol>' +
    '<symbol id="i-box" viewBox="0 0 24 24"><path d="M12 2.8 20.5 7.5v9L12 21.2 3.5 16.5v-9z"/><path d="M3.5 7.5 12 12l8.5-4.5M12 12v9.2"/></symbol>' +
    '<symbol id="i-camera" viewBox="0 0 24 24"><path d="M3 8.5A1.5 1.5 0 0 1 4.5 7h3L9 4.5h6L16.5 7h3A1.5 1.5 0 0 1 21 8.5v10a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5z"/><circle cx="12" cy="13" r="3.6"/></symbol>' +
    '<symbol id="i-puzzle" viewBox="0 0 24 24"><path d="M10 3.5a2 2 0 0 1 4 0V5h4a1 1 0 0 1 1 1v4h-1.5a2 2 0 0 0 0 4H19v4a1 1 0 0 1-1 1h-4v-1.5a2 2 0 0 0-4 0V19H6a1 1 0 0 1-1-1v-4h1.5a2 2 0 0 0 0-4H5V6a1 1 0 0 1 1-1h4z"/></symbol>' +
    '<symbol id="i-swap" viewBox="0 0 24 24"><path d="M4 8h15"/><polyline points="15 4 19 8 15 12"/><path d="M20 16H5"/><polyline points="9 12 5 16 9 20"/></symbol>' +
    '<symbol id="i-hub" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><circle cx="4.5" cy="5" r="1.8"/><circle cx="19.5" cy="5" r="1.8"/><circle cx="4.5" cy="19" r="1.8"/><circle cx="19.5" cy="19" r="1.8"/><path d="M9.8 9.9 5.8 6.3M14.2 9.9l4-3.6M9.8 14.1l-4 3.6M14.2 14.1l4 3.6"/></symbol>' +
    '<symbol id="i-home" viewBox="0 0 24 24"><path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v10h13V10"/><path d="M10 20v-5h4v5"/></symbol>' +
    '<symbol id="i-coin" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M14.8 9.2c-.6-1-1.7-1.5-2.8-1.5-1.6 0-2.8.9-2.8 2.1 0 2.9 5.8 1.5 5.8 4.4 0 1.3-1.3 2.2-3 2.2-1.3 0-2.4-.6-3-1.6M12 6v1.7M12 16.4V18"/></symbol>' +
    '<symbol id="i-ext" viewBox="0 0 24 24"><path d="M14 4h6v6M20 4l-9 9"/><path d="M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></symbol>' +
    '<symbol id="i-full" viewBox="0 0 24 24"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></symbol>' +
    '<symbol id="i-left" viewBox="0 0 24 24"><polyline points="15 5 8 12 15 19"/></symbol>' +
    '<symbol id="i-right" viewBox="0 0 24 24"><polyline points="9 5 16 12 9 19"/></symbol>' +
    '</defs></svg>';
  document.body.insertAdjacentHTML('afterbegin', SPRITE);

  /* ---------- 当前章节与幻灯片 ---------- */
  var deck = document.getElementById('deck');
  var slides = [].slice.call(deck.children).filter(function (n) { return n.classList && n.classList.contains('slide'); });
  var N = slides.length, cur = -1;
  var fileName = decodeURIComponent(location.pathname.split('/').pop() || 'index.html');
  var fi = -1;
  for (var k = 0; k < CHAPTERS.length; k++) { if (CHAPTERS[k].file === fileName) { fi = k; break; } }
  var CH = fi >= 0 ? CHAPTERS[fi] : { no: '', title: document.title };
  var chapterLabel = (CH.no && CH.no !== '00' ? CH.no + '  ·  ' : '') + CH.title;
  function pad(n) { return (n < 10 ? '0' : '') + n; }

  slides.forEach(function (s, i) {
    if (s.classList.contains('cover')) return;
    var f = document.createElement('footer');
    f.className = 'ft';
    f.innerHTML = '<span></span><span></span><span class="pg"></span>';
    f.children[0].textContent = chapterLabel;
    f.children[1].textContent = DECK_TITLE;
    f.children[2].textContent = pad(i + 1) + ' / ' + pad(N);
    s.appendChild(f);
  });

  document.body.insertAdjacentHTML('beforeend',
    '<div id="progress"><i></i></div>' +
    '<div id="nav">' +
      '<button type="button" data-act="prev" title="上一页（←）"><svg class="ic"><use href="#i-left"/></svg></button>' +
      '<span id="nav-pg"></span>' +
      '<button type="button" data-act="next" title="下一页（→）"><svg class="ic"><use href="#i-right"/></svg></button>' +
      '<button type="button" data-act="overview" title="总览（O）"><svg class="ic"><use href="#i-grid"/></svg></button>' +
      '<button type="button" data-act="full" title="全屏（F）"><svg class="ic"><use href="#i-full"/></svg></button>' +
      '<button type="button" data-act="help" title="快捷键（?）">?</button>' +
    '</div>' +
    '<div id="overview"><div class="ov-tabs"></div><div class="ov-grid"></div></div>' +
    '<div id="help"><div class="help-box"><h3>快捷键</h3><dl>' +
      '<dt>→ / ↓ / 空格 / PageDown</dt><dd>下一页（章节末尾自动进入下一章节）</dd>' +
      '<dt>← / ↑ / PageUp</dt><dd>上一页（章节开头自动回到上一章节）</dd>' +
      '<dt>Home / End</dt><dd>本章节第一页 / 最后一页</dd>' +
      '<dt>数字 + Enter</dt><dd>跳转到本章节第 N 页</dd>' +
      '<dt>O</dt><dd>总览：切换章节、点击缩略图跳转</dd>' +
      '<dt>F</dt><dd>全屏 / 退出全屏（仅当前文件）</dd>' +
      '<dt>Ctrl + P</dt><dd>打印 / 导出本章节 PDF</dd>' +
      '<dt>Esc</dt><dd>关闭总览 / 帮助</dd>' +
    '</dl><p>演示建议：按 <b>F11</b> 使用浏览器全屏，跨章节文件翻页时会保持全屏。<br>每个章节是一个独立 HTML 文件，样式与脚本共用 assets/ 目录。</p></div></div>');

  var bar = document.querySelector('#progress i');
  var pgEl = document.getElementById('nav-pg');

  function fit() {
    var s = Math.min(window.innerWidth / 1920, window.innerHeight / 1080);
    deck.style.transform = 'scale(' + s + ')';
  }
  function gotoFile(idx, where) {
    if (idx < 0 || idx >= CHAPTERS.length) return;
    location.href = CHAPTERS[idx].file + (where === 'last' ? '#last' : '#1');
  }
  function go(i) {
    if (i < 0) { if (fi > 0) gotoFile(fi - 1, 'last'); return; }
    if (i >= N) { if (fi >= 0 && fi < CHAPTERS.length - 1) gotoFile(fi + 1, 'first'); return; }
    if (i === cur) return;
    if (cur >= 0) slides[cur].classList.remove('active');
    cur = i;
    slides[cur].classList.add('active');
    var whole = fi >= 0 ? (fi + (cur + 1) / N) / CHAPTERS.length : (cur + 1) / N;
    bar.style.width = (whole * 100) + '%';
    pgEl.textContent = (CH.no && CH.no !== '00' ? CH.no + ' · ' : '') + (cur + 1) + ' / ' + N;
    var h = '#' + (cur + 1);
    if (location.hash !== h) { try { history.replaceState(null, '', h); } catch (e) { /* file:// 下可能受限 */ } }
  }
  function fromHash() {
    var h = (location.hash || '').slice(1);
    if (h === 'last') return N - 1;
    var n = parseInt(h, 10);
    return isNaN(n) ? 0 : Math.max(0, Math.min(N - 1, n - 1));
  }

  /* ---------- 总览 ---------- */
  var ov = document.getElementById('overview'), ovOpen = false, built = false;
  var ovTabs = ov.querySelector('.ov-tabs'), ovGrid = ov.querySelector('.ov-grid');
  function buildOv() {
    if (built) return;
    built = true;
    CHAPTERS.forEach(function (c, i) {
      var a = document.createElement('a');
      a.href = c.file + '#1';
      a.textContent = (c.no === '00' ? '' : c.no + ' ') + c.title;
      if (i === fi) a.className = 'cur';
      ovTabs.appendChild(a);
    });
    slides.forEach(function (s, i) {
      var t = document.createElement('div');
      t.className = 'thumb';
      t.setAttribute('role', 'button');
      var w = document.createElement('div');
      w.className = 'tw';
      var c = s.cloneNode(true);
      c.classList.add('active');
      c.setAttribute('inert', '');
      [].forEach.call(c.querySelectorAll('[id]'), function (x) { x.removeAttribute('id'); });
      w.appendChild(c);
      t.appendChild(w);
      var cap = document.createElement('span');
      cap.className = 'ov-cap';
      cap.textContent = (i + 1) + '. ' + (s.getAttribute('data-title') || '');
      t.appendChild(cap);
      t.addEventListener('click', function () { toggleOv(false); go(i); });
      ovGrid.appendChild(t);
    });
  }
  function scaleThumbs() {
    [].forEach.call(ovGrid.querySelectorAll('.tw'), function (w) {
      w.firstChild.style.transform = 'scale(' + (w.clientWidth / 1920) + ')';
    });
  }
  function toggleOv(on) {
    ovOpen = (on === undefined) ? !ovOpen : on;
    if (ovOpen) {
      buildOv();
      ov.classList.add('open');
      scaleThumbs();
      [].forEach.call(ovGrid.children, function (c, i) { c.classList.toggle('cur', i === cur); });
      var el = ovGrid.children[cur];
      if (el) el.scrollIntoView({ block: 'center' });
    } else {
      ov.classList.remove('open');
    }
  }

  /* ---------- 帮助 / 全屏 ---------- */
  var help = document.getElementById('help'), helpOpen = false;
  function toggleHelp(on) { helpOpen = (on === undefined) ? !helpOpen : on; help.classList.toggle('open', helpOpen); }
  help.addEventListener('click', function () { toggleHelp(false); });
  function toggleFull() {
    if (!document.fullscreenElement) { if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen(); }
    else if (document.exitFullscreen) { document.exitFullscreen(); }
  }

  /* ---------- 键盘 / 鼠标 / 触摸 ---------- */
  var numBuf = '', numTimer = null;
  document.addEventListener('keydown', function (e) {
    var t = e.target, tag = (t && t.tagName) || '';
    if (tag === 'SELECT' || tag === 'INPUT' || tag === 'TEXTAREA') return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    var key = e.key;
    if (helpOpen) { if (key === 'Escape' || key === '?' || key === 'h' || key === 'H') { toggleHelp(false); e.preventDefault(); } return; }
    if (ovOpen) { if (key === 'Escape' || key === 'o' || key === 'O') { toggleOv(false); e.preventDefault(); } return; }
    if (/^[0-9]$/.test(key)) { numBuf += key; clearTimeout(numTimer); numTimer = setTimeout(function () { numBuf = ''; }, 1600); return; }
    switch (key) {
      case 'Enter':
        if (numBuf) { go(Math.min(N, Math.max(1, parseInt(numBuf, 10))) - 1); numBuf = ''; e.preventDefault(); return; }
        if (tag === 'BUTTON' || tag === 'A') return;
        go(cur + 1); e.preventDefault(); break;
      case ' ': case 'Spacebar':
        if (tag === 'BUTTON' || tag === 'A') return;
        go(cur + 1); e.preventDefault(); break;
      case 'ArrowRight': case 'ArrowDown': case 'PageDown': go(cur + 1); e.preventDefault(); break;
      case 'ArrowLeft': case 'ArrowUp': case 'PageUp': case 'Backspace': go(cur - 1); e.preventDefault(); break;
      case 'Home': go(0); e.preventDefault(); break;
      case 'End': go(N - 1); e.preventDefault(); break;
      case 'f': case 'F': toggleFull(); break;
      case 'o': case 'O': toggleOv(true); break;
      case '?': case 'h': case 'H': toggleHelp(true); break;
    }
  });

  var nav = document.getElementById('nav'), hideT = null;
  function showNav() { nav.classList.add('show'); clearTimeout(hideT); hideT = setTimeout(function () { nav.classList.remove('show'); }, 2200); }
  window.addEventListener('mousemove', showNav);
  nav.addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b) return;
    var a = b.getAttribute('data-act');
    if (a === 'prev') go(cur - 1);
    else if (a === 'next') go(cur + 1);
    else if (a === 'overview') toggleOv(true);
    else if (a === 'full') toggleFull();
    else if (a === 'help') toggleHelp(true);
    b.blur();
  });

  var tx = null, ty = null;
  window.addEventListener('touchstart', function (e) { var p = e.changedTouches[0]; tx = p.clientX; ty = p.clientY; }, { passive: true });
  window.addEventListener('touchend', function (e) {
    if (tx === null || ovOpen) return;
    var p = e.changedTouches[0], dx = p.clientX - tx, dy = p.clientY - ty;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) go(cur + (dx < 0 ? 1 : -1));
    tx = null;
  }, { passive: true });

  fit();
  go(fromHash());
  window.addEventListener('resize', function () { fit(); if (ovOpen) scaleThumbs(); });
  window.addEventListener('hashchange', function () { go(fromHash()); });
})();
