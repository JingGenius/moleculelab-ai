/* MoleculeLab AI: shared script. Basic/Professional mode switch and the spotlight tour. No data leaves the browser. */
/* Public edition: index.html?edition=public opens English, Basic mode with the mode and language switches hidden (for sharing a link to the three basic tools). It lasts for this browser tab only; ?edition=full turns it off. */
(function () {
  var ed = null;
  try { var q = /[?&]edition=(public|full)\b/.exec(location.search); if (q) { if (q[1] === 'public') sessionStorage.setItem('ml-ed', 'public'); else sessionStorage.removeItem('ml-ed'); } ed = sessionStorage.getItem('ml-ed'); } catch (e) {}
  if (ed !== 'public') return;
  try {
    var need = localStorage.getItem('ml-lang') !== 'en' || localStorage.getItem('ml-mode') !== 'basic';
    localStorage.setItem('ml-lang', 'en'); localStorage.setItem('ml-mode', 'basic');
    var pg = location.pathname.split('/').pop();
    if (pg === 'design.html' || pg === 'functional.html') { location.replace('index.html'); return; }
    if (need && !sessionStorage.getItem('ml-ed-r')) { sessionStorage.setItem('ml-ed-r', '1'); location.reload(); return; }
  } catch (e) {}
  var st = document.createElement('style');
  st.textContent = '.mlm,.lang{display:none!important}';
  document.head.appendChild(st);
  document.documentElement.setAttribute('data-ed', 'public');
})();
(function () {
  var MK = 'ml-mode', TK = 'ml-tour2', SEEN = 'ml-toured';
  function gm() { try { return localStorage.getItem(MK) === 'pro' ? 'pro' : 'basic'; } catch (e) { return 'basic'; } }
  function page() { return location.pathname.split('/').pop() || 'index.html'; }
  function get() { try { var v = sessionStorage.getItem(TK); return v == null ? null : +v; } catch (e) { return null; } }
  function set(n) { try { if (n == null) sessionStorage.removeItem(TK); else sessionStorage.setItem(TK, String(n)); } catch (e) {} }

  /* ---------- styles ---------- */
  var st = document.createElement('style');
  st.textContent =
    '.mlm{margin-left:auto;display:inline-flex;flex:0 0 auto;width:max-content;align-self:center;border:1px solid var(--line,#ccd);border-radius:999px;overflow:hidden;font-size:12px}' +
    '.mlm button{flex:0 0 auto;width:92px;min-width:0;font:inherit;padding:5px 0;border:0;border-radius:0;background:transparent;color:var(--ink,#111);cursor:pointer;text-align:center;white-space:nowrap}' +
    '.mlm button[aria-pressed=true]{background:var(--acc,#2340ff);color:#fff}' +
    'body.ml-basic nav a[href="design.html"],body.ml-basic nav a[href="functional.html"],body.ml-basic .mode[data-m="design"],body.ml-basic .mode[data-m="mat"]{display:none!important}' +
    'body.ml-pro #tourb{display:none!important}' +
    '.mlt-b{position:fixed;z-index:1000;background:transparent}' +
    '.mlt-d{position:fixed;inset:0;z-index:1000;background:rgba(10,18,28,.6)}' +
    '.mlt-r{position:fixed;z-index:1001;border:2px solid var(--acc,#2340ff);border-radius:10px;box-shadow:0 0 0 9999px rgba(10,18,28,.6);pointer-events:none}' +
    '.mlt-c{position:fixed;z-index:1002;width:min(400px,calc(100vw - 24px));background:var(--panel,#fff);color:var(--ink,#111);border:1px solid var(--acc,#2340ff);border-radius:14px;padding:14px 16px;box-shadow:0 10px 36px rgba(0,0,0,.4);line-height:1.5;font-size:14px}' +
    '.mlt-c b.t{display:block;font-size:15px;margin-bottom:4px}.mlt-c p{margin:0 0 8px}.mlt-c .h{font-size:12px;opacity:.7}' +
    '.mlt-c .f{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:8px}.mlt-c .f span{font-size:12px;opacity:.7}' +
    '.mlt-c button{font:inherit;padding:6px 14px;border-radius:10px;border:1px solid var(--line,#ccd);background:var(--panel,#fff);color:var(--ink,#111);cursor:pointer}' +
    '.mlt-c button.p{border-color:var(--acc,#2340ff);background:var(--acc,#2340ff);color:#fff}';
  document.head.appendChild(st);

  /* ---------- mode ---------- */
  function applyMode() {
    var m = gm();
    document.body.classList.toggle('ml-pro', m === 'pro');
    document.body.classList.toggle('ml-basic', m !== 'pro');
    [].forEach.call(document.querySelectorAll('.mlm button'), function (b) { b.setAttribute('aria-pressed', String(b.dataset.md === m)); });
    if (m !== 'pro' && typeof window.mode !== 'undefined' && (window.mode === 'design' || window.mode === 'mat')) {
      var e = document.querySelector('.mode[data-m="explore"]'); if (e) e.click();
    }
  }
  var hd = document.querySelector('header');
  if (hd) {
    var sw = document.createElement('span');
    sw.className = 'mlm'; sw.setAttribute('role', 'group'); sw.setAttribute('aria-label', 'Mode');
    sw.innerHTML = '<button type="button" data-md="basic"></button><button type="button" data-md="pro"></button>';
    var lbl = function () {
      var z = zh(), b = sw.querySelectorAll('button');
      b[0].textContent = z ? '基础' : 'Basic'; b[0].title = z ? '分子探索、分子性质、反应与合成，带引导' : 'Molecular Exploration, Molecular Properties and Reactions & Synthesis, with a guided tour';
      b[1].textContent = z ? '专业' : 'Professional'; b[1].title = z ? '全部五个工具，没有引导' : 'All five tools, no tour';
    };
    lbl();
    try { new MutationObserver(lbl).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] }); } catch (x) {}
    var lg = hd.querySelector('.lang');
    if (lg) hd.insertBefore(sw, lg); else hd.appendChild(sw);
    sw.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      try { localStorage.setItem(MK, b.dataset.md); } catch (x) {}
      stop(); applyMode();
    });
  }
  applyMode();

  /* ---------- tour ---------- */
  var S = [
    { p: 'index.html', c: 1, t: 'Welcome to MoleculeLab AI', x: 'Take a one-minute tour with aspirin as the example. You will click through the real pages. You can leave at any time.', nx: 'Start tour' },
    { p: 'index.html', sel: '#modes', t: '1. Choose a tool', x: 'Each button is a tool. Molecular Exploration is selected. It looks up one molecule and shows its structure, description and functional groups.', pre: function () { var e = document.querySelector('.mode[data-m="explore"]'); if (e && e.getAttribute('aria-checked') !== 'true') e.click(); } },
    { p: 'index.html', sel: '.search', act: '#go', t: '2. Search a molecule', x: 'We typed aspirin for you. You can enter a name, a formula or a SMILES string. Press Search.', pre: function () { var q = document.getElementById('q'); if (q && !q.value) { q.value = 'aspirin'; q.dispatchEvent(new Event('input', { bubbles: true })); } } },
    { p: 'explorer.html', u: 'explorer.html?q=aspirin&t=name', sel: '#zmb', up: '.card', t: '3. The structure', x: 'This is the 2D structure of aspirin. Enlarge zooms it, and the buttons below download it or show atom numbers.' },
    { p: 'explorer.html', sel: '[data-g]', up: '.card', act: '[data-g]', t: '4. Functional groups', x: 'These are the functional groups found in the molecule. Click one, for example the carboxylic acid, and its atoms light up in the structure above.' },
    { p: 'explorer.html', sel: '#simgo', up: '.card', t: '5. Similar molecules', x: 'Search PubChem for molecules with a similar structure, then narrow them by functional group. A high similarity score helps you find candidates to compare. It does not prove the molecules behave alike.' },
    { p: 'explorer.html', sel: '#sv', t: '6. Save it', x: 'Save to library keeps the molecule in My Molecules. It is stored only in this browser, not in an account. Click it again to remove it. We will not save anything during this tour.' },
    { p: 'explorer.html', u: 'explorer.html?q=aspirin&t=name', sel: '#res .bar a[href^="property.html"]', act: '#res .bar a[href^="property.html"]', t: '7. Next tool', x: 'Every result page links to the other tools with the same molecule. Click Molecular Properties.' },
    { p: 'property.html', u: 'property.html?q=aspirin&t=name', sel: '#out .grid3', t: '8. Properties', x: 'Each tile is a property with its value and the method used. Click a tile, such as LogP, to read what it means and find related papers.' },
    { p: 'property.html', sel: '#out details.card', t: '9. Rule check', x: 'Lipinski and Veber rules are screening guides, not verdicts. Many marketed drugs break them. Open this card to see each rule.' },
    { p: 'property.html', u: 'property.html?q=aspirin&t=name', sel: '#out .bar a[href^="reaction.html"]', act: '#out .bar a[href^="reaction.html"]', t: '10. Reactions', x: 'The same molecule opens in Reactions & Synthesis. Click it.' },
    { p: 'reaction.html', u: 'reaction.html?q=aspirin&t=name', sel: function () { var b = [].filter.call(document.querySelectorAll('button'), function (x) { return /Reaction Transformations|反应转化/.test(x.textContent); })[0]; return b && b.parentElement; }, t: '11. Three views', x: 'Search a reaction by name, see transformations that fit this molecule, or read textbook retrosynthesis ideas. This is a reference edition, not a route predictor.' },
    { p: 'reaction.html', sel: function () { return [].filter.call(document.querySelectorAll('#out .card'), function (x) { return /^\s*(Reactions|反应)\s*\d+/.test(x.textContent); })[0]; }, t: '12. Reactions for this molecule', x: 'These reactions fit the functional groups found in aspirin. Open a card to read the details and its encyclopedia entry.' },
    { p: 'reaction.html', c: 1, t: 'That is the basics', x: 'You can restart this tour from Guide at any time. Switch to Professional at the top right to add Molecular Screening and Functional Molecules; Professional hides the Guide.', nx: 'Finish' }
  ];
  var ZH = [
    ['欢迎使用 MoleculeLab AI', '用阿司匹林做例子，花一分钟走一遍。你会点击真实的页面，随时可以退出。', '开始引导'],
    ['1. 选择工具', '每个按钮是一个工具。当前选中的是分子探索：查找一个分子，显示它的结构、说明和官能团。'],
    ['2. 搜索分子', '我们替你输入了 aspirin。你可以输入名称、分子式或 SMILES。点“搜索”。'],
    ['3. 结构', '这是阿司匹林的二维结构。“放大”可以放大它，下面的按钮可以下载图片或显示原子编号。'],
    ['4. 官能团', '这些是分子里找到的官能团。点一个，例如羧酸，它的原子会在上面的结构里亮起来。'],
    ['5. 相似分子', '在 PubChem 里搜索结构相似的分子，再按官能团缩小范围。相似度高有助于找到可以比较的候选分子，但不能证明分子的行为相同。'],
    ['6. 保存', '“加入分子库”会把分子保存到“我的分子库”。它只存在这个浏览器里，没有账号。再点一次可以移除。这次引导不会保存任何东西。'],
    ['7. 下一个工具', '每个结果页都用同一个分子链接到其他工具。点“分子性质”。'],
    ['8. 性质', '每个方块是一个性质，写着数值和计算方法。点一个方块，例如 LogP，可以读它的含义并查找相关论文。'],
    ['9. 规则检查', 'Lipinski 和 Veber 规则只是筛选的参考，不是结论。很多已上市的药物也不符合。打开这张卡片可以看到每条规则。'],
    ['10. 反应', '同一个分子会在“反应与合成”里打开。点它。'],
    ['11. 三个视图', '按名称搜索反应、查看适用于这个分子的转化，或阅读教科书层面的逆合成思路。这是一个参考版本，不是合成路线预测器。'],
    ['12. 这个分子的反应', '这些反应适用于阿司匹林里的官能团。打开一张卡片可以读到详细说明和百科条目。'],
    ['基础操作到这里', '随时可以从顶部的“引导”重新开始。在右上角切换到“专业”可以加入分子筛选和功能小分子；专业模式不显示“引导”。', '完成']
  ];
  if (document.documentElement.getAttribute('data-ed') === 'public') { S[S.length - 1].x = 'You can restart this tour from Guide at any time.'; ZH[ZH.length - 1][1] = '随时可以从顶部的“引导”重新开始。'; }
  function zh() { return /^zh/i.test(document.documentElement.lang || ''); }
  var clean = null;
  function stop() { set(null); if (clean) { clean(); clean = null; } }
  function pick(s) {
    var e = typeof s.sel === 'function' ? s.sel() : document.querySelector(s.sel);
    if (e && s.up) e = e.closest(s.up);
    return e;
  }
  function go(n) {
    if (clean) { clean(); clean = null; }
    if (n < 0) n = 0;
    if (n >= S.length) { stop(); return; }
    set(n);
    var s = S[n];
    if (s.p !== page()) { location.href = s.u || s.p; return; }
    show(n);
  }
  function show(n) {
    var s = S[n], t0 = Date.now(), el = null, timer = null, root = null, tick = null, off = [];
    function find() {
      if (s.c) return true;
      if (s.pre) { try { s.pre(); } catch (e) {} }
      el = pick(s);
      return !!el;
    }
    function ready() {
      if (find()) { build(); return; }
      if (Date.now() - t0 > 25000) { /* element never appeared: skip this step */ if (n + 1 < S.length && S[n + 1].p === s.p) go(n + 1); else stop(); return; }
      timer = setTimeout(ready, 300);
    }
    function build() {
      try { localStorage.setItem(SEEN, '1'); } catch (e) {}
      root = document.createElement('div');
      var card = document.createElement('div'); card.className = 'mlt-c'; card.setAttribute('role', 'dialog'); card.setAttribute('aria-label', 'Guided tour');
      var last = n === S.length - 1;
      var zz = zh() ? ZH[n] : null;
      card.innerHTML = '<b class="t">' + (zz ? zz[0] : s.t) + '</b><p>' + (zz ? zz[1] : s.x) + '</p>' + (s.act ? '<p class="h">' + (zz ? '点亮起的项目，或点“下一步”。' : 'Click the highlighted item, or press Next.') + '</p>' : '') +
        '<div class="f"><button type="button" id="mltk">' + (zz ? '跳过引导' : 'Skip tour') + '</button><span>' + (s.c ? '' : zz ? n + ' / ' + (S.length - 2) : (n) + ' of ' + (S.length - 2)) + '</span><span style="display:flex;gap:6px">' + (n > 1 ? '<button type="button" id="mltb">' + (zz ? '上一步' : 'Back') + '</button>' : '') + '<button type="button" class="p" id="mltn">' + (zz ? (zz[2] || '下一步') : (s.nx || 'Next')) + '</button></span></div>';
      var ring = null, bl = [];
      if (s.c) { var d = document.createElement('div'); d.className = 'mlt-d'; root.appendChild(d); }
      else {
        ring = document.createElement('div'); ring.className = 'mlt-r'; root.appendChild(ring);
        for (var i = 0; i < 4; i++) { var b = document.createElement('div'); b.className = 'mlt-b'; root.appendChild(b); bl.push(b); }
        var r0 = el.getBoundingClientRect();
        el.scrollIntoView({ block: (r0.height > innerHeight * 0.6 ? 'start' : 'center') });
      }
      root.appendChild(card); document.body.appendChild(root);
      function pos() {
        if (s.c) { card.style.left = Math.max(12, (innerWidth - card.offsetWidth) / 2) + 'px'; card.style.top = Math.max(12, (innerHeight - card.offsetHeight) / 2) + 'px'; return; }
        if (!el.isConnected) { var e2 = pick(s); if (e2) el = e2; else return; }
        var r = el.getBoundingClientRect(), p = 6, vw = innerWidth, vh = innerHeight;
        var top = Math.max(0, r.top - p), left = Math.max(0, r.left - p), bot = Math.min(vh, r.bottom + p), rt = Math.min(vw, r.right + p);
        ring.style.cssText = 'left:' + left + 'px;top:' + top + 'px;width:' + (rt - left) + 'px;height:' + (bot - top) + 'px';
        var set4 = [[0, 0, vw, top], [0, bot, vw, vh - bot], [0, top, left, bot - top], [rt, top, vw - rt, bot - top]];
        bl.forEach(function (b, i) { b.style.cssText = 'left:' + set4[i][0] + 'px;top:' + set4[i][1] + 'px;width:' + Math.max(0, set4[i][2]) + 'px;height:' + Math.max(0, set4[i][3]) + 'px'; });
        var ch = card.offsetHeight, cw = card.offsetWidth, cx = Math.min(Math.max(12, r.left), Math.max(12, vw - cw - 12));
        if (vh - bot >= ch + 14) { card.style.left = cx + 'px'; card.style.top = (bot + 10) + 'px'; card.style.bottom = ''; }
        else if (top >= ch + 14) { card.style.left = cx + 'px'; card.style.top = (top - ch - 10) + 'px'; }
        else { card.style.left = Math.max(12, (vw - cw) / 2) + 'px'; card.style.top = (vh - ch - 12) + 'px'; }
      }
      pos();
      /* Keep the spotlight hidden until the target has stopped moving (scrolling, late-loading content), so it appears once, in place. */
      if (!s.c) {
        root.style.visibility = 'hidden';
        var lastR = '', still = 0, t1 = Date.now(), shown = false;
        (function settle() {
          if (shown || !root.isConnected) return;
          var e3 = el.isConnected ? el : pick(s), rr = e3 ? e3.getBoundingClientRect() : null, key = rr ? [rr.top, rr.left, rr.width, rr.height].map(Math.round).join(',') : '';
          still = key && key === lastR ? still + 1 : 0; lastR = key;
          if (still >= 12 || Date.now() - t1 > 1500) { shown = true; pos(); root.style.visibility = ''; return; }
          requestAnimationFrame(settle);
        })();
      }
      var raf = 0; function sched() { if (!raf) raf = requestAnimationFrame(function () { raf = 0; pos(); }); }
      addEventListener('scroll', sched, true); addEventListener('resize', sched); tick = setInterval(pos, 500);
      off.push(function () { removeEventListener('scroll', sched, true); removeEventListener('resize', sched); clearInterval(tick); });
      function adv() { var nx = n + 1; set(nx); setTimeout(function () { if (get() === nx && S[nx] && S[nx].p === page()) go(nx); }, 350); }
      if (s.act) {
        var h = function (e) { if (e.target.closest && e.target.closest(s.act)) { if (clean) { clean(); clean = null; } adv(); } };
        document.addEventListener('click', h, true); off.push(function () { document.removeEventListener('click', h, true); });
      }
      card.querySelector('#mltn').onclick = function () {
        if (s.act) { var a = document.querySelector(s.act); if (a) { a.click(); return; } }
        go(n + 1);
      };
      var bk = card.querySelector('#mltb'); if (bk) bk.onclick = function () { go(n - 1); };
      card.querySelector('#mltk').onclick = stop;
      var esc = function (e) { if (e.key === 'Escape') stop(); }; document.addEventListener('keydown', esc); off.push(function () { document.removeEventListener('keydown', esc); });
    }
    clean = function () { clearTimeout(timer); off.forEach(function (f) { f(); }); if (root) root.remove(); };
    ready();
  }

  /* ---------- start / resume ---------- */
  function start() { if (gm() === 'pro') return; if (page() !== 'index.html') { set(0); location.href = 'index.html'; return; } go(0); }
  var tb = document.getElementById('tourb');
  if (tb) tb.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); start(); }, true);
  var n0 = get();
  if (gm() === 'pro') { set(null); }
  else if (n0 != null) {
    if (S[n0] && S[n0].p === page()) go(n0); else set(null);
  } else if (page() === 'index.html') {
    var seen = false; try { seen = localStorage.getItem(SEEN) === '1'; } catch (e) {}
    if (!seen) go(0);
  }

  /* ---------- fold long explanations ---------- */
  (function () {
    var MIN = 200, busy = false, timer = 0;
    var css = document.createElement('style');
    css.textContent = 'details.mlx-fold{margin:10px 0 0}details.mlx-fold>summary{cursor:pointer;font-size:13px;color:var(--mute,#667085);list-style-position:inside;margin:0}details.mlx-fold>summary:hover{color:var(--ink,#101828)}details.mlx-fold>.note,details.mlx-fold>.mlx-body{margin-top:6px!important}';
    document.head.appendChild(css);
    function zh() { return (document.documentElement.lang || '').indexOf('zh') === 0; }
    function prev(t) {
      var s = t.replace(/\s+/g, ' ').trim(), cut = s.search(/[.。!?](\s|$)/);
      if (cut < 0 || cut > 90) { cut = 90; if (s.length <= cut) return s; return s.slice(0, cut).replace(/\s+\S*$/, '') + ' …'; }
      return s.slice(0, cut + 1) + ' …';
    }
    function ok(el) {
      if (el.hidden || el.style.display === 'none') return false;
      if (el.closest('details,table,.ov,.mlt-c,.mlt-card,.mlt-r,#tourb')) return false;
      if (el.querySelector('input,button,select,textarea')) return false;
      return true;
    }
    function sweep() {
      busy = true;
      try {
        document.querySelectorAll('.note').forEach(function (el) {
          if (el.tagName === 'SUMMARY') return;
          var d = el.parentNode && el.parentNode.classList && el.parentNode.classList.contains('mlx-fold') ? el.parentNode : null, t = el.textContent || '';
          if (d) { d.hidden = !t.trim(); var s = d.firstChild, p = prev(t); if (s && s.textContent !== p) s.textContent = p; return; }
          var tt = t.trim(); if (tt.length < (/[\u4e00-\u9fff]/.test(tt) ? 110 : MIN) || !ok(el)) return;
          var nd = document.createElement('details'); nd.className = 'mlx-fold';
          var sm = document.createElement('summary'); sm.textContent = prev(t); nd.appendChild(sm);
          el.parentNode.insertBefore(nd, el); nd.appendChild(el);
        });
      } catch (e) {}
      busy = false;
    }
    function later() { if (busy) return; clearTimeout(timer); timer = setTimeout(sweep, 120); }
    sweep();
    var mo = new MutationObserver(function () { later(); }); mo.observe(document.body, { childList: true, subtree: true, characterData: true });
    var sw0 = sweep; sweep = function () { sw0(); mo.takeRecords(); };
  })();
})();
