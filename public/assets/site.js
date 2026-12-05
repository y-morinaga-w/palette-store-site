/* ぱれっとすとあ 公式サイト — トップ(日本語・英語)の動き。外の物は何も読み込まない。
   小さなパレット(まぜて、お渡しする遊び)の、色の番号・名前・まぜ方・ことばは、ゲームと同じ。 */
(function () {
  'use strict';
  var root = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };
  var clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; };
  var wait = function (ms) { return new Promise(function (r) { setTimeout(r, reduce ? Math.min(ms, 120) : ms); }); };
  var el = function (tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };

  // 0〜2 原色、3〜5 二次色、6〜11 三次色、12 にごり、13 くろ、14〜16 くろ + 原色
  var EN = root.lang === 'en';   // ページの言語(日本語か英語)
  var NAMES = EN
    ? ['Red', 'Blue', 'Yellow', 'Purple', 'Orange', 'Green', 'Red-Purple', 'Blue-Purple', 'Red-Orange', 'Yellow-Orange', 'Blue-Green', 'Yellow-Green', 'Mud', 'Black', 'Maroon', 'Navy', 'Olive']
    : ['あか', 'あお', 'き', 'むらさき', 'だいだい', 'みどり', 'あかむらさき', 'あおむらさき', 'あかみのだいだい', 'きみのだいだい', 'あおみどり', 'きみどり', 'にごり', 'くろ', 'えんじ', 'こん', 'おりーぶ'];
  // 絵の具の上の 2 行の名前(ゲームと同じ分け方)
  var LINES = EN
    ? { 6: ['Red', 'Purple'], 7: ['Blue', 'Purple'], 8: ['Red', 'Orange'], 9: ['Yellow', 'Orange'], 10: ['Blue', 'Green'], 11: ['Yellow', 'Green'] }
    : { 6: ['あか', 'むらさき'], 7: ['あお', 'むらさき'], 8: ['あかみの', 'だいだい'], 9: ['きみの', 'だいだい'], 10: ['あお', 'みどり'] };
  // 画面の小さな字
  var L = EN
    ? { score: 'Score', next: 'Next', again: 'Play again', tryit: 'Try it', col: function (i) { return 'Drop in column ' + i; }, ok: ' (tap to deliver)', rush: '⚡ Rush', mixed: function (n) { return n + '!'; }, mud: 'Mud!', thanks: 'Thanks! ', chain: function (n) { return n + ' CHAIN! '; } }
    : { score: 'スコア', next: 'つぎ', again: 'もういちど', tryit: 'やってみる', col: function (i) { return i + ' 列めに ぽとり'; }, ok: '(タップで お渡し)', rush: '⚡ おいそぎ', mixed: function (n) { return n + '！'; }, mud: 'にごった…', thanks: 'まいど！ ', chain: function (n) { return n + ' れんさ！ '; } };
  var FILL = ['#e24b4a', '#378add', '#f2c037', '#7f77dd', '#e8853c', '#63b22f', '#b05085', '#5e55c9', '#d85a30', '#efa827', '#1d9e75', '#97c459', '#8a7b66', '#26211c', '#7c1f2e', '#1f3d6e', '#77741f'];
  var COMP = { 3: [0, 1], 4: [0, 2], 5: [1, 2], 6: [0, 0, 1], 7: [0, 1, 1], 8: [0, 0, 2], 9: [0, 2, 2], 10: [1, 1, 2], 11: [1, 2, 2] };   // 何をまぜると できるか(MixTable.Components)
  function points(c) { return c === 13 ? 1000 : c > 13 ? 800 : c > 5 && c < 12 ? 500 : 200; }   // ColorIds.BasePoints

  // ゲームの MixTable.Mix と同じ。まざらないときは -1
  function mix(a, b) {
    if (a === 12 && b === 12) return 13;
    if (a === 12 || b === 12 || a === b) return -1;
    if (a === 13 && b < 3) return 14 + b;
    if (b === 13 && a < 3) return 14 + a;
    if (a === 13 || b === 13) return -1;
    if (a > 13 || b > 13) return 12;
    if (a < 3 && b < 3) return a + b + 2;
    if (a > b) { var t = a; a = b; b = t; }
    // 二次色に、その成分の原色を足すと三次色。ほかは にごり
    return a > 2 || b > 5 ? 12 : a === (b === 5 ? 1 : 0) ? b * 2 : a === (b === 3 ? 1 : 2) ? b * 2 + 1 : 12;
  }

  function paint(e, c) {
    e.setAttribute('data-c', c);
    var s = e.firstElementChild || e.appendChild(document.createElement('span'));
    s.innerHTML = (LINES[c] || [NAMES[c]]).join('<br>');
    var len = Math.max.apply(null, (LINES[c] || [NAMES[c]]).map(function (x) { return x.length; }));
    s.style.fontSize = EN ? (len < 5 ? '.22em' : len < 7 ? '.18em' : '.16em') : (len < 3 ? '.27em' : len < 4 ? '.23em' : '');
    return e;
  }
  function chip(c, tag) { return paint(el(tag || 'i', 'pc'), c); }

  var TUBE = '<svg viewBox="0 0 46 96" aria-hidden="true" focusable="false"><rect x="6" y="1" width="34" height="10" rx="3" fill="#bdb9c9" stroke="#8d889b" stroke-width="1.5"/><path d="M9 11h28l1.5 46-10 17h-11l-10-17z" fill="#f3f1f8" stroke="#8d889b" stroke-width="1.5" stroke-linejoin="round"/><path class="tb" d="M8.3 38h29.4l.6 17H7.7z"/><rect x="13.5" y="16" width="4" height="17" rx="2" fill="#fff" opacity=".8"/><rect class="tb" x="16.5" y="73" width="13" height="11" rx="3.5" stroke="#8d889b" stroke-width="1.2"/><rect x="19.5" y="84" width="7" height="9" rx="1.5" fill="#bdb9c9" stroke="#8d889b" stroke-width="1.2"/></svg>';

  /* ---- 小さなパレット ----
     opts: { cols, rows, auto: 台本(勝手に動く), play: true(さわって遊ぶ), orders: 同時に出す ちゅうもん の数 } */
  function Board(host, opts) {
    var self = this;
    this.host = host; this.o = opts || {};
    this.n = this.o.cols || 4; this.rows = this.o.rows || 4;
    this.play = !!this.o.play;
    host.innerHTML = '';
    host.style.setProperty('--n', this.n); host.style.setProperty('--rows', this.rows); host.style.setProperty('--cw', (100 / this.n) + '%');
    if (this.play) {
      var hud = host.appendChild(el('div', 'pb__hud'));
      this.scoreEl = hud.appendChild(el('p', 'pb__score', '<span>' + L.score + '</span><b>0</b>')).lastChild;
      this.nextEl = hud.appendChild(el('p', 'pb__next', '<span>' + L.next + '</span>')).appendChild(chip(0));
    }
    this.ordersEl = host.appendChild(el('div', 'pb__orders'));
    var stage = this.stage = host.appendChild(el('div', 'pb__stage'));
    this.tube = stage.appendChild(el('div', 'pb__tube')).appendChild(el('div', 'tube', TUBE));
    var board = stage.appendChild(el('div', 'pb__board'));
    this.colsEl = board.appendChild(el('div', 'pb__cols'));
    this.colEls = [];
    for (var i = 0; i < this.n; i++) (function (i) {
      var c = self.colsEl.appendChild(el(self.play ? 'button' : 'div', 'pb__col'));
      if (self.play) {
        c.type = 'button'; c.setAttribute('aria-label', L.col(i + 1));
        c.addEventListener('click', function () { self.drop(i); });
        c.addEventListener('pointerenter', function () { if (!self.busy && !self.attract) self.aim(i); });
        c.addEventListener('focus', function () { if (!self.busy && !self.attract) self.aim(i); });
      }
      self.colEls.push(c);
    })(i);
    this.chipsEl = this.colsEl.appendChild(el('div', 'pb__chips'));
    this.fx = stage.appendChild(el('div', 'pb__fx'));
    if (this.play) {
      this.coachEl = host.appendChild(el('p', 'pb__coach')); this.coachEl.setAttribute('aria-live', 'polite');
      this.againEl = host.appendChild(el('button', 'gbtn pb__again', L.again)); this.againEl.type = 'button';
      this.againEl.addEventListener('click', function () { if (self.attract) self.begin(); else self.start(); });
    } else { host.setAttribute('aria-hidden', 'true'); }
    var fit = function () { host.style.setProperty('--cwpx', (self.colsEl.clientWidth / self.n) + 'px'); host.style.setProperty('--rhpx', (self.colsEl.clientHeight / self.rows) + 'px'); };
    fit(); window.addEventListener('resize', fit);
    this.visible = true;
    if ('IntersectionObserver' in window) new IntersectionObserver(function (l) { self.visible = l[0].isIntersecting; if (self.visible && self.wake) { var w = self.wake; self.wake = null; w(); } }, { threshold: .15 }).observe(host);
    this.gen = 0;
    this.reset();
    if (this.play && this.o.attract) {
      // 見本: 押すまでは、ひとりでに動く。「やってみる」を押すと、自分で遊べる
      this.attract = true; host.classList.add('is-attract');
      this.againEl.textContent = L.tryit; this.say(T.tryit);
      // 見本は、少し待ってから動かし始める(シャッターが上がってから)。待っている間に「やってみる」を押されたら、見本は始めない
      var me = this; this.runP = wait(this.o.delay || 0).then(function () { if (me.attract) return me.run(me.o.attract); });
    } else if (this.play) this.start(); else if (this.o.auto) this.run(this.o.auto);
  }
  var P = Board.prototype;
  P.reset = function () {
    this.cols = []; for (var i = 0; i < this.n; i++) this.cols.push([]);
    this.orders = []; this.queue = []; this.score = 0; this.chain = 0; this.done = 0; this.busy = false; this.col = Math.floor((this.n - 1) / 2);
    this.chipsEl.innerHTML = ''; this.ordersEl.innerHTML = ''; this.fx.innerHTML = '';
    this.host.classList.remove('is-over');
    if (this.scoreEl) this.scoreEl.textContent = '0';
    this.aim(this.col);
  };
  P.whenVisible = function () { var s = this; return s.visible ? Promise.resolve() : new Promise(function (r) { s.wake = r; }); };
  P.aim = function (i) { this.col = i; this.tube.style.setProperty('--col', i); this.colEls.forEach(function (c, k) { c.classList.toggle('is-on', k === i); }); };
  P.load = function () {
    var c = this.queue[0];
    this.tube.style.setProperty('--f', FILL[c]);
    if (this.nextEl && this.queue.length > 1) paint(this.nextEl, this.queue[1]);
  };
  P.center = function (e) { var a = e.getBoundingClientRect(), b = this.stage.getBoundingClientRect(); return { x: a.left + a.width / 2 - b.left, y: a.top + a.height / 2 - b.top }; };
  P.splash = function (x, y, color, n) {
    if (reduce || !this.fx.animate) return;
    for (var i = 0; i < n; i++) {
      var d = this.fx.appendChild(el('i', 'pb__drop')), ang = Math.random() * 6.283, sp = 26 + Math.random() * 46, s = .6 + Math.random() * .9;
      d.style.left = x + 'px'; d.style.top = y + 'px'; d.style.background = color;
      d.animate([{ transform: 'translate(0,0) scale(' + s + ')', opacity: 1 }, { transform: 'translate(' + (Math.cos(ang) * sp) + 'px,' + (Math.sin(ang) * sp + 22) + 'px) scale(' + (s * .4) + ')', opacity: 0 }], { duration: 520 + Math.random() * 260, easing: 'cubic-bezier(.2,.7,.4,1)' }).onfinish = (function (d) { return function () { d.remove(); }; })(d);
    }
  };
  P.word = function (x, y, text, color) {
    var w = this.fx.appendChild(el('b', 'pb__word')); w.textContent = text;
    w.style.left = clamp(x, 56, this.stage.clientWidth - 56) + 'px'; w.style.top = y + 'px'; if (color) w.style.setProperty('--c', color);
    setTimeout(function () { w.remove(); }, reduce ? 1600 : 1300);
  };
  P.say = function (t) { if (!this.coachEl || this.coachEl.textContent === t) return; this.coachEl.textContent = t; this.coachEl.classList.remove('is-bump'); void this.coachEl.offsetWidth; this.coachEl.classList.add('is-bump'); };
  P.addOrder = function (c, rush) {
    var o = { c: c, el: el('div', 'ord is-new' + (rush ? ' ord--rush' : '')) };
    if (rush) o.el.appendChild(el('em', '', L.rush));
    o.el.appendChild(chip(c)); o.el.appendChild(el('b', '', NAMES[c])); o.el.appendChild(el('small', '', '+' + points(c) * (rush ? 2 : 1)));
    o.rush = !!rush;
    this.ordersEl.appendChild(o.el); this.orders.push(o);
    return o;
  };
  P.markOk = function () {
    var s = this, any = false;
    this.cols.forEach(function (col) { col.forEach(function (k) {
      var ok = s.orders.some(function (o) { return o.c === k.c; });
      k.el.classList.toggle('is-ok', ok); any = any || ok;
      if (s.play) { k.el.tabIndex = ok ? 0 : -1; k.el.setAttribute('aria-label', NAMES[k.c] + (ok ? L.ok : '')); }
    }); });
    return any;
  };
  // 列のいちばん上の 2 つが まざるなら、まぜる(まざった色が、さらに下と まざることもある)
  P.settle = async function (ci) {
    var col = this.cols[ci], m;
    while (col.length > 1 && (m = mix(col[col.length - 2].c, col[col.length - 1].c)) >= 0) {
      var top = col.pop(), low = col[col.length - 1];
      top.el.style.setProperty('--r', col.length - 1); top.el.style.zIndex = 2;
      await wait(170);
      top.el.remove(); low.c = m; paint(low.el, m);
      low.el.classList.remove('is-land', 'is-pop', 'is-mud'); void low.el.offsetWidth; low.el.classList.add(m === 12 ? 'is-mud' : 'is-pop');
      var p = this.center(low.el);
      this.splash(p.x, p.y, FILL[m], m === 12 ? 5 : 10);
      this.word(p.x, p.y - 44, m === 12 ? L.mud : L.mixed(NAMES[m]), FILL[m]);
      if (this.onMix) this.onMix(m);
      await wait(430);
    }
  };
  P.put = async function (ci, c) {
    var col = this.cols[ci];
    if (col.length >= this.rows) return false;
    this.aim(ci); this.tube.style.setProperty('--f', FILL[c]);
    await wait(this.play ? 60 : 340);
    this.tube.classList.remove('is-squeeze'); void this.tube.offsetWidth; this.tube.classList.add('is-squeeze');
    var k = { c: c, el: chip(c, this.play ? 'button' : 'i') };
    if (this.play) { var s = this; k.el.type = 'button'; k.el.tabIndex = -1; k.el.addEventListener('click', function () { s.deliver(k); }); }
    k.el.style.setProperty('--c', ci); k.el.style.setProperty('--r', this.rows + .25);
    this.chipsEl.appendChild(k.el); void k.el.offsetWidth;
    k.el.style.setProperty('--r', col.length); col.push(k);
    await wait(300);
    k.el.classList.add('is-land');
    await wait(150);
    await this.settle(ci);
    return true;
  };
  P.ship = async function (k) {
    var o = this.orders.filter(function (o) { return o.c === k.c; })[0];
    if (!o) return false;
    var ci = -1, ri = -1;
    this.cols.forEach(function (col, i) { var j = col.indexOf(k); if (j >= 0) { ci = i; ri = j; } });
    if (ci < 0) return false;
    this.chain++;
    var pts = points(k.c) * (o.rush ? 2 : 1) * this.chain;
    var a = this.center(k.el), b = this.center(o.el.querySelector('.pc'));
    k.el.classList.remove('is-ok'); k.el.style.zIndex = 4; k.el.style.transition = 'none';
    this.splash(a.x, a.y, FILL[k.c], 6);
    if (k.el.animate && !reduce) k.el.animate([{ transform: 'none' }, { transform: 'translate(' + (b.x - a.x) * .5 + 'px,' + ((b.y - a.y) * .5 - 40) + 'px) scale(1.15) rotate(-12deg)', offset: .5 }, { transform: 'translate(' + (b.x - a.x) + 'px,' + (b.y - a.y) + 'px) scale(.5) rotate(8deg)' }], { duration: 460, easing: 'cubic-bezier(.4,0,.5,1)', fill: 'forwards' });
    this.cols[ci].splice(ri, 1);
    this.orders.splice(this.orders.indexOf(o), 1);
    await wait(440);
    k.el.remove(); o.el.classList.remove('is-new'); o.el.classList.add('is-done');
    this.splash(b.x, b.y, FILL[k.c], 10);
    this.word(b.x, b.y + 62, (this.chain > 1 ? L.chain(this.chain) : L.thanks) + '+' + pts, '#f7bd47');
    this.score += pts; this.done++;
    if (this.scoreEl) this.scoreEl.textContent = this.score;
    // 上の絵の具が落ちてくる
    this.cols[ci].forEach(function (x, j) { x.el.style.setProperty('--r', j); });
    await wait(330);
    o.el.remove();
    await this.settle(ci);
    return true;
  };

  /* -- 勝手に動く(見せるだけ) -- 台本: ['o', 色] ちゅうもん / ['d', 列, 色] おとす / ['s'] お渡し / ['w', ミリ秒] 待つ */
  P.run = async function (script) {
    var g = ++this.gen;
    if (reduce) {   // 動きを減らす設定: できあがった場面を 1 つ見せるだけ
      this.addOrder(3); this.addOrder(5);
      var s = this; [[0, 3], [1, 2], [1, 1], [2, 0]].forEach(function (p) { var k = { c: p[1], el: chip(p[1]) }; k.el.style.setProperty('--c', p[0]); k.el.style.setProperty('--r', s.cols[p[0]].length); s.chipsEl.appendChild(k.el); s.cols[p[0]].push(k); });
      this.markOk(); this.tube.style.setProperty('--f', FILL[1]); this.aim(2); return;
    }
    for (;;) {
      this.reset();
      for (var i = 0; i < script.length; i++) {
        await this.whenVisible();
        if (this.gen !== g) return;
        var st = script[i];
        if (st[0] === 'o') { this.addOrder(st[1], st[2]); this.markOk(); await wait(500); }
        else if (st[0] === 'd') { this.chain = 0; await this.put(st[1], st[2]); this.markOk(); await wait(380); }
        else if (st[0] === 's') { var k = null; this.cols.forEach(function (col) { col.forEach(function (x) { if (!k && x.el.classList.contains('is-ok')) k = x; }); }); if (k) { await this.ship(k); this.markOk(); await wait(420); } }
        else await wait(st[1]);
      }
      if (this.gen !== g) return;
      await wait(1400);
      if (this.gen !== g) return;
    }
  };
  // 見本をやめて、自分で遊ぶ
  P.begin = async function () {
    if (!this.attract) return;
    this.attract = false; this.gen++; this.againEl.disabled = true;
    if (this.wake) { var w = this.wake; this.wake = null; w(); }
    await this.runP;
    this.againEl.disabled = false; this.againEl.textContent = L.again; this.host.classList.remove('is-attract');
    this.start();
  };

  /* -- さわって遊ぶ -- */
  // ふきだしの ことば(ゲームのチュートリアルの文)
  var T = EN ? {
    first: 'Drop Red in any empty column', second: 'Stack Blue on top…\nPurple!', stack: 'Stack it on the paint\nyou just dropped', tap: 'Tap to deliver',
    self: 'Your turn!\nYellow + Blue = Green', ready: 'Ready!\nHave fun!', mud: 'Some colors mix into Mud.\nBut Mud + Mud = Black!', black: 'Mud + Mud = Black!\nBlack scores big',
    third: 'Stack another color on your mix.\nIt changes color again!', chain: 'Deliver one more!\nGet a chain bonus!', full: 'Palette full, shop closed…', tryit: 'Try it yourself?', rush: 'Rush order!'
  } : {
    first: 'あか を 好きな列に ぽとり', second: 'その上に あお を かさねると…\nむらさき！', stack: 'さっきの 絵の具の 上に\nかさねよう', tap: 'タップで お渡し',
    self: 'こんどは じぶんで。\nき と あお で みどり', ready: 'じゅんび OK！\nたのしんでね！', mud: 'あわない色をまぜると「にごり」に。\nでも にごり＋にごり＝くろ！', black: 'にごり＋にごり＝くろ！\nくろは高得点',
    third: 'まざった色に もう1つ かさねると、\nまた べつの色になるよ。', chain: 'つづけて もう1つ！\nれんさで ボーナス', full: 'パレットが いっぱいで 閉店…', tryit: 'じっさいに やってみる？', rush: 'おいそぎ が きたよ。'
  };
  P.start = function () {
    var s = this;
    this.reset();
    this.step = 0;   // 0: あか を落とす前、1: あお を重ねる前、2: むらさき を渡す前、3: みどり を作る、4: 自由
    this.queue = [0, 1, 0, 1];
    this.addOrder(3); this.load(); this.say(T.first);
    this.onMix = function (m) {
      if (m === 12) s.say(T.mud); else if (m === 13) { s.say(T.black); if (!s.orders.some(function (o) { return o.c === 13; })) s.addOrder(13); }
    };
  };
  P.refill = function () {
    // 次に出す絵の具: いま出ている ちゅうもん に要る色から選ぶ(かならず作れるように)
    var bag = [];
    this.orders.forEach(function (o) { (COMP[o.c] || []).forEach(function (c) { bag.push(c); }); });
    if (!bag.length) bag = [0, 1, 2];
    for (var i = bag.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = bag[i]; bag[i] = bag[j]; bag[j] = t; }
    this.queue = this.queue.concat(bag);
  };
  P.fillOrders = function () {
    var want = this.o.orders || 2, s = this;
    while (this.orders.filter(function (o) { return o.c !== 13; }).length < want) {
      var pool = this.done < 3 ? [3, 4, 5] : this.done < 6 ? [3, 4, 5, 6, 7, 8, 9, 10, 11] : [6, 7, 8, 9, 10, 11, 3, 4, 5, 6, 7, 8, 9, 10, 11];
      pool = pool.filter(function (c) { return !s.orders.some(function (o) { return o.c === c; }); });
      // おいそぎ は、二次色(3〜5)の ちゅうもん にだけ付く。同時に 1 つまで(ゲームと同じ)
      var c = pool[Math.floor(Math.random() * pool.length)], rush = c < 6 && this.done >= 4 && !this.orders.some(function (o) { return o.rush; });
      this.addOrder(c, rush);
      if (c > 5 && !this.saidThird) { this.saidThird = true; this.say(T.third); } else if (rush) this.say(T.rush);
    }
  };
  P.after = function () {
    // おとした後・渡した後の、次の用意
    if (this.step >= 4) { this.fillOrders(); if (this.queue.length < 3) this.refill(); }
    this.load();
    var any = this.markOk(), s = this;
    if (this.step < 4 && any) this.say(T.tap);
    var full = this.cols.every(function (c) { return c.length >= s.rows; });
    if (full && !any) { this.host.classList.add('is-over'); this.say(T.full); this.busy = true; return; }
    this.busy = false;
  };
  P.drop = async function (ci) {
    if (this.attract) return this.begin();
    if (this.busy) return;
    if (this.cols[ci].length >= this.rows) { this.colEls[ci].animate && this.colEls[ci].animate([{ transform: 'translateX(-4px)' }, { transform: 'translateX(4px)' }, { transform: 'none' }], { duration: 220 }); return; }
    this.busy = true; this.chain = 0;
    var c = this.queue.shift();
    await this.put(ci, c);
    if (this.step === 0) { this.step = 1; this.say(T.second); }
    else if (this.step === 1) { this.say(this.markOk() ? T.tap : T.stack); if (this.queue.length < 2) this.queue = this.queue.concat([0, 1]); }
    else if (this.step === 3 && this.queue.length < 2) this.queue = this.queue.concat([2, 1]);
    this.after();
  };
  P.deliver = async function (k) {
    if (this.attract) return this.begin();
    if (this.busy || !k.el.classList.contains('is-ok')) return;
    this.busy = true;
    await this.ship(k);
    if (this.step < 3) { this.step = 3; this.queue = [2, 1, 2, 1]; this.addOrder(5); this.say(T.self); }
    else if (this.step === 3) { this.step = 4; this.say(T.ready); }
    else if (this.markOk()) this.say(T.chain);
    this.after();
  };

  /* ---- スクロールで出す ---- */
  function watch() {
    var els = $$('[data-rv]');
    if (!('IntersectionObserver' in window) || reduce) { els.forEach(function (e) { e.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function (list) { list.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }); }, { rootMargin: '0px 0px -8% 0px', threshold: .08 });
    els.forEach(function (e) { io.observe(e); });
  }

  window.PS = { $: $, $$: $$, clamp: clamp, wait: wait, el: el, reduce: reduce, NAMES: NAMES, FILL: FILL, mix: mix, chip: chip, paint: paint, points: points, Board: Board, watch: watch,
    ready: function () { window.__psReady = true; root.classList.add('is-in'); } };
})();

/* ---- トップのページ ---- */
(function () {
  'use strict';
  var PS = window.PS;
  // ロゴの字を、1 字ずつ順に出す
  PS.$$('.hero__logo .pslogo i').forEach(function (e, i) { e.style.setProperty('--i', i); });
  // 小さなパレット: はじめは見本(ひとりでに動く)。「やってみる」を押すと、自分で遊べる。
  // 台本: ['o', 色] ちゅうもん / ['d', 列, 色] おとす / ['s'] お渡し / ['w', ミリ秒] 待つ。色の番号は 0 あか・1 あお・2 き・3 むらさき・4 だいだい・5 みどり・6 あかむらさき・11 きみどり
  var host = PS.$('#play');
  // パレットは、すぐに作る(あとから作ると、ページの高さが変わって、下の節が動いてしまう)。見本が動き出すのは、シャッターが上がってから
  if (host) new PS.Board(host, { cols: 4, rows: 4, play: true, orders: 2, delay: 1500, attract: [
      ['w', 400], ['o', 3], ['d', 1, 0], ['d', 1, 1], ['w', 300], ['s'],
      ['o', 5], ['o', 4], ['d', 0, 2], ['d', 0, 1], ['d', 3, 0], ['d', 3, 2], ['w', 300], ['s'], ['s'], ['w', 700],
      ['o', 6], ['o', 11], ['d', 2, 0], ['d', 2, 1], ['d', 2, 0], ['d', 1, 2], ['d', 1, 1], ['d', 1, 2], ['w', 300], ['s'], ['s'], ['w', 800]
  ] });
  PS.watch();
  requestAnimationFrame(function () { requestAnimationFrame(PS.ready); });
})();
