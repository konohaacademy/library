// 大学入試 全レベル問題集 数学（旺文社）のタブ。index.html の switchTab('zenlevel') が初めて開いたときに読む。
// polaris.js を写して作った（中身の形を同じにしてある：章→units→items。数学は units が1つだけ）。
//
// 中身は zenlevel/data.js（tools/zenlevel/build_data.py が作る）と zenlevel/<冊>/<番号>-q|k.png（q 問題 / k 解答・解説）。
// 問題だけを見せ、解答・解説は押したときに出す。印刷用の PDF はブラウザの中で組む（1対1対応の演習と同じ作り）。
// ⚠ 画面の作り直し（render）は検索欄を作り直さない（日本語の変換が切れるため。一覧の側だけ書き換える）。
(function () {
  'use strict';
  const BASE = 'zenlevel/';
  const LS = 'zenlevel.v1';
  const st = { book: null, chap: '', unit: '', tag: '', grp: '', q: '', open: {}, sel: [], rnd: null, rndCfg: { chaps: [], tags: [], n: 10 }, pdf: null, paper: 'B5' };
  const PAPERS = { B5: { mm: [182, 257], name: 'B5（ノート）' }, A4: { mm: [210, 297], name: 'A4' }, A5: { mm: [148, 210], name: 'A5（ノート半分）' } };

  function load() {
    try { const v = JSON.parse(localStorage.getItem(LS) || '{}'); if (v.sel) st.sel = v.sel; if (v.book) st.book = v.book; if (v.rndCfg) st.rndCfg = Object.assign(st.rndCfg, v.rndCfg); if (PAPERS[v.paper]) st.paper = v.paper; } catch (e) {}
  }
  function save() {
    try { localStorage.setItem(LS, JSON.stringify({ sel: st.sel, book: st.book, rndCfg: st.rndCfg, paper: st.paper })); } catch (e) {}
  }
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const norm = s => String(s || '').normalize('NFKC').toLowerCase().replace(/\s+/g, '');
  const books = () => window.ZENLEVEL_DATA || [];
  const bookOf = id => books().find(b => b.id === id) || books()[0];
  const img = (b, k, part) => BASE + b + '/' + k + '-' + part + '.png';
  const key = (b, k) => b + ':' + k;
  const inst = it => '';
  const chapShort = c => c.name;
  const label = (c, u, it) => '問題' + it.n + '　' + it.title;

  function itemOk(it) {
    if (st.tag && it.tags.indexOf(st.tag) < 0) return false;
    if (st.grp && (it.g || []).indexOf(st.grp) < 0) return false;
    return true;
  }
  function itemMatches(c, u, it, q) {
    if (!q) return true;
    const hay = norm(c.name + it.title + it.tags.join('') + it.t + it.src + (it.u || []).join('') + 'unit' + String(u.no).padStart(2, '0'));
    return q.split(/[\s　]+/).filter(Boolean).every(w => hay.indexOf(norm(w)) >= 0);
  }
  function visibleEntries() {
    const q = st.q.trim(), b = bookOf(st.book), out = [];
    b.chapters.forEach(c => {
      if (st.chap && c.name !== st.chap) return;
      c.units.forEach(u => {
        if (st.unit && String(u.no) !== st.unit) return;
        u.items.forEach(it => { if (itemOk(it) && itemMatches(c, u, it, q)) out.push({ b, c, u, it }); });
      });
    });
    return out;
  }

  // ---------- 画面 ----------
  function css() {
    if (document.getElementById('zl-css')) return;
    const s = document.createElement('style');
    s.id = 'zl-css';
    s.textContent = `
#zl-root{overflow-anchor:none;max-width:980px;margin:0 auto;padding:16px 16px 60px}
.zl-head{background:#fff;border-radius:12px;box-shadow:0 2px 8px rgba(0,0,0,.08);padding:14px 16px;margin-bottom:12px}
.zl-head h2{font-size:1.1rem;color:#2e7d32;margin-bottom:4px}
.zl-head p{font-size:.82rem;color:#4a5568;line-height:1.6}
.zl-row{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-top:10px}
.zl-lab{font-size:.75rem;color:#718096;min-width:3.5em}
.zl-chip{border:1px solid #cbd5e0;background:#fff;border-radius:16px;padding:5px 12px;font-size:.82rem;cursor:pointer;font-family:inherit;color:#2d3748}
.zl-chip.on{background:#2e7d32;border-color:#2e7d32;color:#fff}
.zl-chip small{opacity:.75;margin-left:3px}
.zl-search{flex:1;min-width:180px;border:1px solid #cbd5e0;border-radius:8px;padding:8px 10px;font-size:.9rem;font-family:inherit}
.zl-bar{position:sticky;top:calc(var(--header-h,64px) + var(--tab-h,48px) + 2px);z-index:20;background:#f0f4f8;padding:6px 0;display:flex;flex-wrap:wrap;gap:6px}
.zl-btn{border:none;border-radius:8px;padding:8px 12px;font-size:.84rem;cursor:pointer;font-family:inherit;background:#2e7d32;color:#fff;font-weight:600}
.zl-btn.sub{background:#fff;color:#2e7d32;border:1px solid #a5d6a7}
.zl-btn.warm{background:#ef6c00}
.zl-btn:disabled{opacity:.45;cursor:default}
.zl-chap{font-size:1rem;font-weight:700;color:#2e7d32;margin:18px 2px 8px;border-left:5px solid #2e7d32;padding-left:8px}
.zl-card{background:#fff;border-radius:12px;box-shadow:0 2px 8px rgba(0,0,0,.08);margin-bottom:12px;padding:12px 14px}
.zl-ttl{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:6px}
.zl-no{font-size:.72rem;font-weight:700;border-radius:6px;padding:2px 8px;color:#fff;background:#37474f}
.zl-gen{border:none;background:#e8f5e9;color:#1b5e20;border-radius:6px;padding:2px 8px;font-size:.74rem;cursor:pointer;font-family:inherit;font-weight:700}
.zl-inst{font-size:.8rem;color:#4a5568;background:#f7fafc;border-radius:6px;padding:6px 10px;margin-bottom:8px;line-height:1.5}
.zl-unis{display:flex;flex-wrap:wrap;gap:4px;align-items:center;font-size:.75rem;color:#718096;margin:2px 0 8px}
.zl-uni{border:1px solid #cbd5e0;background:#f7fafc;border-radius:6px;padding:1px 7px;font-size:.74rem;cursor:pointer;font-family:inherit;color:#2d3748}
.zl-grp{border:none;background:#ede7f6;color:#5e35b1;border-radius:6px;padding:2px 7px;font-size:.7rem;cursor:pointer;font-family:inherit;font-weight:700}
.zl-pick{margin-left:auto;font-size:.8rem;color:#4a5568;display:flex;align-items:center;gap:4px;cursor:pointer;user-select:none}
.zl-pick input{width:18px;height:18px}
.zl-img{display:block;width:100%;max-width:820px;height:auto;margin:0 auto;background:#fff}
.zl-acts{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}
.zl-tg{border:1px solid #cbd5e0;background:#fff;border-radius:8px;padding:7px 12px;font-size:.84rem;cursor:pointer;font-family:inherit}
.zl-tg.on{background:#fff8e1;border-color:#ffb300}
.zl-tg.kai.on{background:#e8f5e9;border-color:#66bb6a}
.zl-reveal{margin-top:10px;border-radius:10px;padding:10px;border:2px solid #ffe082;background:#fffdf5}
.zl-reveal.kai{border-color:#a5d6a7;background:#f7fcf7}
.zl-reveal .zl-rl{font-size:.75rem;font-weight:700;color:#795548;margin-bottom:6px}
.zl-reveal.kai .zl-rl{color:#1b5e20}
.zl-empty{text-align:center;color:#718096;padding:30px 0}
.zl-panel{background:#fff;border-radius:12px;box-shadow:0 2px 8px rgba(0,0,0,.08);padding:14px 16px;margin:8px 0 12px;border:2px solid #ffcc80}
.zl-panel h3{font-size:.98rem;margin-bottom:6px;color:#e65100}
.zl-panel .zl-note{font-size:.78rem;color:#718096;margin-top:6px;line-height:1.6}
.zl-list{margin:10px 0 0;padding:0;list-style:none;font-size:.86rem}
.zl-list li{padding:5px 0;border-bottom:1px solid #f1f1f1;display:flex;gap:6px;align-items:baseline}
.zl-list li b{color:#e65100;min-width:1.6em}
.zl-pdf{background:#e8f5e9;border:2px solid #81c784;border-radius:12px;padding:12px 14px;margin:8px 0 12px;font-size:.88rem}
.zl-pdf a{display:inline-block;margin:6px 8px 0 0;padding:8px 14px;border-radius:8px;background:#2e7d32;color:#fff;text-decoration:none;font-weight:700}
.zl-pdf a.sub{background:#fff;color:#2e7d32;border:1px solid #81c784}
.zl-prog{height:6px;background:#e2e8f0;border-radius:3px;overflow:hidden;margin-top:8px}
.zl-prog i{display:block;height:100%;background:#43a047;width:0;transition:width .2s}
.zl-src{font-size:.72rem;color:#a0aec0;margin-top:14px;text-align:center}
.zl-zoom{display:block;cursor:zoom-in}
.zl-ans{display:flex;flex-wrap:wrap;gap:10px;align-items:flex-start}
.zl-ans .zl-img{width:auto;max-width:100%;margin:0}
@media (max-width:640px){#zl-root{padding:10px 10px 50px}.zl-card{padding:10px}.zl-pick span{display:none}.zl-bar{position:static}.zl-btn{padding:7px 10px;font-size:.8rem}.zl-tg{padding:6px 10px;font-size:.8rem}}
`;
    document.head.appendChild(s);
  }

  function mount() {
    css();
    load();
    const root = document.getElementById('zl-root');
    if (!root) return;
    if (!books().length) { root.innerHTML = '<div class="zl-empty">読み込めませんでした。上の「↺ 更新」を押してください。</div>'; return; }
    if (!books().some(b => b.id === st.book)) st.book = books()[0].id;
    root.innerHTML = '<div id="zl-top"></div><div id="zl-bar" class="zl-bar"></div><div id="zl-extra"></div><div id="zl-list"></div>' +
      '<div class="zl-src">問題・解説：『大学入試 全レベル問題集 数学』（旺文社）より。塾の生徒の学習用です。</div>';
    renderTop();
    renderBar();
    renderList();
  }

  function renderTop() {
    const b = bookOf(st.book);
    const cnt = { tag: {}, g: {}, all: 0 };
    b.chapters.forEach(c => {
      if (st.chap && c.name !== st.chap) return;
      c.units.forEach(u => {
        if (st.unit && String(u.no) !== st.unit) return;
        u.items.forEach(it => {
          cnt.all++;
          it.tags.forEach(t => { cnt.tag[t] = (cnt.tag[t] || 0) + 1; });
          (it.g || []).forEach(g => { cnt.g[g] = (cnt.g[g] || 0) + 1; });
        });
      });
    });
    let h = '<div class="zl-head"><h2>📐 全レベル問題集 数学</h2>' +
      '<p>問題だけを見て解き、解き終わったら「解答・解説を見る」を押します。章・科目（数Ⅰ〜数C）・大学で絞り込めます。' +
      'チェックを付けた問題や「ランダムセット」を、印刷用のPDFにできます（問題のPDFと解答のPDFは別々）。</p>';
    if (books().length > 1) h += '<div class="zl-row"><span class="zl-lab">冊</span>' + books().map(x =>
      '<button class="zl-chip' + (x.id === b.id ? ' on' : '') + '" data-zl="book" data-v="' + esc(x.id) + '">' + esc(x.name) + '</button>').join('') + '</div>';
    h += '<div class="zl-row"><span class="zl-lab">章</span><button class="zl-chip' + (!st.chap ? ' on' : '') + '" data-zl="chap" data-v="">すべて</button>' +
      b.chapters.map(c => '<button class="zl-chip' + (st.chap === c.name ? ' on' : '') + '" data-zl="chap" data-v="' + esc(c.name) + '">' + esc(chapShort(c)) +
        '<small>' + c.units.reduce((s, u) => s + u.items.length, 0) + '</small></button>').join('') + '</div>';
    if (st.chap && b.chapters.find(x => x.name === st.chap).units.length > 1) {
      const c = b.chapters.find(x => x.name === st.chap);
      h += '<div class="zl-row"><span class="zl-lab">UNIT</span><button class="zl-chip' + (!st.unit ? ' on' : '') + '" data-zl="unit" data-v="">すべて</button>' +
        c.units.map(u => '<button class="zl-chip' + (st.unit === String(u.no) ? ' on' : '') + '" data-zl="unit" data-v="' + u.no + '">' + String(u.no).padStart(2, '0') + '</button>').join('') + '</div>';
    }
    const tags = (window.ZENLEVEL_TAGS || []).filter(t => cnt.tag[t] || st.tag === t);
    h += '<div class="zl-row"><span class="zl-lab">科目</span><button class="zl-chip' + (!st.tag ? ' on' : '') + '" data-zl="tag" data-v="">すべて<small>' + cnt.all + '</small></button>' +
      tags.map(t => '<button class="zl-chip' + (st.tag === t ? ' on' : '') + '" data-zl="tag" data-v="' + esc(t) + '">' + esc(t) + '<small>' + (cnt.tag[t] || 0) + '</small></button>').join('') + '</div>';
    const gs = (window.ZENLEVEL_GROUPS || []).filter(g => cnt.g[g] || st.grp === g);
    h += '<div class="zl-row"><span class="zl-lab">大学</span><button class="zl-chip' + (!st.grp ? ' on' : '') + '" data-zl="grp" data-v="">すべて</button>' +
      gs.map(g => '<button class="zl-chip' + (st.grp === g ? ' on' : '') + '" data-zl="grp" data-v="' + esc(g) + '">' + esc(g) + '<small>' + (cnt.g[g] || 0) + '</small></button>').join('') + '</div>';
    h += '<div class="zl-row"><span class="zl-lab">検索</span><input class="zl-search" id="zl-q" type="search" placeholder="例：仮定法　関係代名詞　advice　中京大学" value="' + esc(st.q) + '"></div></div>';
    document.getElementById('zl-top').innerHTML = h;
    const q = document.getElementById('zl-q');
    let comp = false;
    q.addEventListener('compositionstart', () => { comp = true; });
    q.addEventListener('compositionend', () => { comp = false; st.q = q.value; renderList(); });
    q.addEventListener('input', () => { if (!comp) { st.q = q.value; renderList(); } });
  }

  function renderBar() {
    const n = st.sel.length;
    const vis = visibleEntries().map(e => key(e.b.id, e.it.k));
    const allOn = vis.length > 0 && vis.every(k => st.sel.indexOf(k) >= 0);
    document.getElementById('zl-bar').innerHTML =
      '<button class="zl-btn warm" data-zl="rnd-open">🎲 ランダムセットを作る</button>' +
      (vis.length ? '<button class="zl-btn sub" data-zl="sel-all" data-v="' + (allOn ? 'off' : 'on') + '">' +
        (allOn ? '☐ 表示中のチェックを外す' : '☑ すべて選択（' + vis.length + '問）') + '</button>' : '') +
      '<button class="zl-btn" data-zl="sel-pdf" data-v="q"' + (n ? '' : ' disabled') + '>🖨 選んだ問題' + (n ? '（' + n + '）' : '') + 'の問題PDF</button>' +
      '<button class="zl-btn sub" data-zl="sel-pdf" data-v="a"' + (n ? '' : ' disabled') + '>📖 解答・解説PDF</button>' +
      (n ? '<button class="zl-btn sub" data-zl="sel-clear">選んだのを外す</button>' : '') +
      '<button class="zl-btn sub" data-zl="view-pdf" data-v="q">🖨 いま表示している問題を全部PDFに</button>' +
      paperRow();
  }
  function paperRow() {
    return '<div class="zl-row" style="width:100%"><span class="zl-lab">用紙</span>' + Object.keys(PAPERS).map(k =>
      '<button class="zl-chip' + (st.paper === k ? ' on' : '') + '" data-zl="paper" data-v="' + k + '">' + PAPERS[k].name + '</button>').join('') + '</div>';
  }

  function uniHtml(it) {
    if (!it.src) return '';
    return '<div class="zl-unis">🏫 ' + (it.u || []).map(u => '<button class="zl-uni" data-zl="uq" data-v="' + esc(u) + '" title="この大学の問題をさがす">' + esc(u) + '</button>').join('') +
      '<span>' + esc(it.src.replace(/^[^　]*　?/, '')) + '</span>' +
      (it.g || []).map(g => '<button class="zl-grp" data-zl="grp" data-v="' + esc(g) + '" title="このくくりで絞り込む">' + esc(g) + '</button>').join('') + '</div>';
  }
  function cardHtml(b, c, u, it) {
    const k = key(b.id, it.k);
    const on = st.sel.indexOf(k) >= 0;
    const o = st.open[k] || {};
    let h = '<div class="zl-card" id="zl-' + esc(k.replace(/:/g, '-')) + '"><div class="zl-ttl">' +
      '<span class="zl-no">' + esc(label(c, u, it)) + '</span>' +
      it.tags.map(t => '<button class="zl-gen" data-zl="tag" data-v="' + esc(t) + '" title="この科目で絞り込む">' + esc(t) + '</button>').join('') +
      '<label class="zl-pick"><input type="checkbox" data-zl="pick" data-v="' + esc(k) + '"' + (on ? ' checked' : '') + '><span>PDFに入れる</span></label></div>' +
      uniHtml(it);
    if (inst(it)) h += '<div class="zl-inst">' + esc(inst(it)) + '</div>';
    const q = it.sq;
    h += '<a class="zl-zoom" href="' + img(b.id, it.k, 'q') + '" target="_blank" rel="noopener" title="押すと大きく開きます"><img class="zl-img" loading="lazy" alt="' + esc(label(c, u, it)) + '" src="' + img(b.id, it.k, 'q') + '"' +
      (q ? ' width="' + q[0] + '" height="' + q[1] + '"' : '') + '></a>';
    h += '<div class="zl-acts">';
    if (it.tbl) h += '<button class="zl-tg' + (o.t ? ' on' : '') + '" data-zl="tg" data-v="' + esc(k) + '" data-p="t">📊 ' + (o.t ? '正規分布表を閉じる' : '正規分布表（p.48）') + '</button>';
    if (it.sk) h += '<button class="zl-tg kai' + (o.k ? ' on' : '') + '" data-zl="tg" data-v="' + esc(k) + '" data-p="k">📖 ' + (o.k ? '解答・解説を閉じる' : '解答・解説を見る') + '</button>';
    h += '<button class="zl-tg" data-zl="one-pdf" data-v="' + esc(k) + '">🖨 この問題を印刷</button></div>';
    if (o.t && it.tbl) h += '<div class="zl-reveal"><div class="zl-rl">📊 正規分布表（本の p.48）</div><img class="zl-img" src="' + BASE + b.id + '/table-normal.png" style="max-width:923px"></div>';
    if (o.k) {
      const src = img(b.id, it.k, 'k');
      h += '<div class="zl-reveal kai"><div class="zl-rl">📖 解答・解説' + (it.title ? '：' + esc(it.title) : '') + '（押すと大きく開きます）</div><a class="zl-zoom" href="' + src + '" target="_blank" rel="noopener"><img class="zl-img" src="' +
        src + '"' + (it.sk ? ' width="' + it.sk[0] + '" height="' + it.sk[1] + '"' : '') + '></a></div>';
    }
    return h + '</div>';
  }

  function renderList() {
    const es = visibleEntries();
    let h = '', last = '';
    es.forEach(e => {
      const head = chapShort(e.c);
      if (head !== last) { h += '<div class="zl-chap">' + esc(head) + '</div>'; last = head; }
      h += cardHtml(e.b, e.c, e.u, e.it);
    });
    document.getElementById('zl-list').innerHTML = es.length ? h : '<div class="zl-empty">当てはまる問題がありません。</div>';
    renderBar();
  }

  function find(k) {
    const [bid, ik] = k.split(':');
    const b = books().find(x => x.id === bid);
    if (!b) return null;
    for (const c of b.chapters) for (const u of c.units) for (const it of u.items) if (it.k === ik) return { b, c, u, it };
    return null;
  }
  // 解答などを開け閉めしたとき、押したボタンを画面の同じ位置に残す（カードを描き直すとブラウザがページを下へずらすため）
  function keepPlace(btn, fn) {
    const sel = '[data-zl="tg"][data-v="' + btn.getAttribute('data-v') + '"][data-p="' + btn.getAttribute('data-p') + '"]';
    const top = btn.getBoundingClientRect().top;
    fn();
    const nb = document.querySelector(sel);
    if (nb) window.scrollBy(0, nb.getBoundingClientRect().top - top);
  }

  function reCard(k) {
    const e = find(k);
    const el = document.getElementById('zl-' + k.replace(/:/g, '-'));
    if (el && e) el.outerHTML = cardHtml(e.b, e.c, e.u, e.it);
  }

  // ---------- ランダムセット ----------
  function renderRnd() {
    const cfg = st.rndCfg, b = bookOf(st.book);
    const chs = cfg.chaps.filter(n => b.chapters.some(c => c.name === n));
    const tags = (window.ZENLEVEL_TAGS || []);
    let h = '<div class="zl-panel"><h3>🎲 ランダムセット（' + esc(b.name) + '）</h3>' +
      '<div class="zl-row"><span class="zl-lab">章</span>' + b.chapters.map(c =>
        '<button class="zl-chip' + (chs.indexOf(c.name) >= 0 ? ' on' : '') + '" data-zl="rnd-chap" data-v="' + esc(c.name) + '">' + esc(chapShort(c)) + '</button>').join('') + '</div>' +
      '<div class="zl-row"><span class="zl-lab">科目</span>' + tags.map(t =>
        '<button class="zl-chip' + (cfg.tags.indexOf(t) >= 0 ? ' on' : '') + '" data-zl="rnd-tag" data-v="' + esc(t) + '">' + esc(t) + '</button>').join('') + '</div>' +
      '<div class="zl-row"><span class="zl-lab">問題数</span>' + [5, 10, 15, 20, 30].map(n =>
        '<button class="zl-chip' + (cfg.n === n ? ' on' : '') + '" data-zl="rnd-n" data-v="' + n + '">' + n + '問</button>').join('') + '</div>' +
      '<div class="zl-row"><button class="zl-btn warm" data-zl="rnd-make">🎲 ' + (st.rnd ? '作り直す' : 'セットを作る') + '</button>' +
      '<button class="zl-btn sub" data-zl="rnd-close">閉じる</button></div>' +
      (st.grp ? '<div class="zl-note" style="color:#e65100">上の絞り込み（' + esc(st.grp) + '）に合う問題から選びます。</div>' : '') +
      '<div class="zl-note">章・科目を選ばなければ全部から選びます。科目は複数選べます（どれかに当たる問題から選びます）。</div>';
    if (st.rnd && st.rnd.length) {
      h += '<ol class="zl-list">' + st.rnd.map((e, i) => '<li><b>' + (i + 1) + '</b><span>' + esc(chapShort(e.c)) + '　' + esc(label(e.c, e.u, e.it)) + '　' + esc(e.it.tags.join('・')) + '</span></li>').join('') + '</ol>' +
        '<div class="zl-row"><button class="zl-btn" data-zl="rnd-pdf" data-v="q">🖨 問題PDF</button><button class="zl-btn sub" data-zl="rnd-pdf" data-v="a">📖 解答・解説PDF</button>' +
        '<button class="zl-btn sub" data-zl="rnd-pick">この問題を「選んだ問題」に入れる</button></div>' + paperRow();
    }
    h += '</div>';
    document.getElementById('zl-extra').innerHTML = h + pdfBox();
  }
  function order(e) { return books().indexOf(e.b) * 1e6 + e.b.chapters.indexOf(e.c) * 1e4 + e.c.units.indexOf(e.u) * 100 + e.u.items.indexOf(e.it); }
  function makeRandom() {
    const cfg = st.rndCfg, b = bookOf(st.book);
    const chs = cfg.chaps.filter(n => b.chapters.some(c => c.name === n));
    const pool = [];
    b.chapters.forEach(c => {
      if (chs.length && chs.indexOf(c.name) < 0) return;
      c.units.forEach(u => u.items.forEach(it => {
        if (st.grp && (it.g || []).indexOf(st.grp) < 0) return;
        if (cfg.tags.length && !it.tags.some(t => cfg.tags.indexOf(t) >= 0)) return;
        pool.push({ b, c, u, it });
      }));
    });
    for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
    st.rnd = pool.slice(0, cfg.n).sort((x, y) => order(x) - order(y));
  }

  // ---------- PDF ----------
  function pdfBox() {
    const p = st.pdf;
    if (!p) return '';
    if (p.busy) return '<div class="zl-pdf">PDFを作っています…<div class="zl-prog"><i style="width:' + Math.round(p.pct * 100) + '%"></i></div></div>';
    if (p.err) return '<div class="zl-pdf" style="background:#ffebee;border-color:#ef9a9a">PDFを作れませんでした：' + esc(p.err) + '</div>';
    return '<div class="zl-pdf">✅ ' + esc(p.label) + '（' + p.pages + 'ページ）ができました。<br>' +
      '<a href="' + p.url + '" target="_blank" rel="noopener">開く・印刷する</a><a class="sub" href="' + p.url + '" download="' + esc(p.name) + '">保存する</a></div>';
  }
  function showPdf() {
    const ex = document.getElementById('zl-extra');
    if (!ex) return;
    const old = ex.querySelector('.zl-pdf');
    const html = pdfBox();
    if (old) { if (html) old.outerHTML = html; else old.remove(); } else if (html) ex.insertAdjacentHTML('beforeend', html);
  }
  function entriesFromKeys(keys) {
    return keys.map(find).filter(Boolean).sort((x, y) => order(x) - order(y));
  }
  function loadImg(src) {
    return new Promise((res, rej) => { const im = new Image(); im.onload = () => res(im); im.onerror = () => rej(new Error('画像を読めません：' + src)); im.src = src; });
  }

  let PW = 1654, PH = 2339, CW = PW - 95 * 2;
  const M = 95;
  const FONT = '"Noto Sans JP", "Hiragino Sans", "Yu Gothic", sans-serif';
  function whiteRow(data, w, y) {
    const row = y * w * 4;
    for (let x = 0; x < w; x += 2) if (data[row + x * 4] < 200) return false;
    return true;
  }
  // 文字を幅に合わせて折り返す（指示文）
  function wrapText(ctx, text, w) {
    const lines = [];
    let cur = '';
    for (const ch of text) {
      if (ctx.measureText(cur + ch).width > w && cur) { lines.push(cur); cur = ch; } else cur += ch;
    }
    if (cur) lines.push(cur);
    return lines;
  }

  async function buildPdf(entries, part, title, fileName) {
    const paper = PAPERS[st.paper] || PAPERS.B5;
    PW = Math.round(paper.mm[0] / 25.4 * 200); PH = Math.round(paper.mm[1] / 25.4 * 200); CW = PW - M * 2;
    const PTW = paper.mm[0] / 25.4 * 72, PTH = paper.mm[1] / 25.4 * 72;
    st.pdf = { busy: true, pct: 0 };
    showPdf();
    try {
      if (typeof ensurePdfLib === 'function') await ensurePdfLib();
      try { await document.fonts.load('bold 30px "Noto Sans JP"'); } catch (e) {}
      const pages = [];
      let cv, ctx, y, pageTop;
      const newPage = () => {
        cv = document.createElement('canvas'); cv.width = PW; cv.height = PH;
        ctx = cv.getContext('2d'); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, PW, PH);
        pages.push(cv); y = M; pageTop = M;
      };
      newPage();
      ctx.fillStyle = '#000';
      ctx.font = 'bold 40px ' + FONT;
      ctx.fillText(title, M, y + 38);
      ctx.font = '26px ' + FONT;
      const d = new Date();
      const right = (part === 'q' ? '名前（　　　　　　　　）　' : '') + (d.getMonth() + 1) + '月' + d.getDate() + '日';
      ctx.fillText(right, PW - M - ctx.measureText(right).width, y + 38);
      y += 62;
      ctx.fillRect(M, y, CW, 3);
      y += 26;
      pageTop = y;
      const FULL = () => PH - M - pageTop;
      let lastInst = '';
      for (let i = 0; i < entries.length; i++) {
        const e = entries[i];
        st.pdf.pct = i / entries.length; showPdf();
        const parts = part === 'q' ? ['q'] : ['a', 'w', 'k'].filter(p => e.it['s' + p]);
        const ims = [];
        for (const p of parts) ims.push(await loadImg(img(e.b.id, e.it.k, p)));
        // 見出し（と、問題のPDFでは指示文が変わったときだけ指示文）
        const head = '【' + (i + 1) + '】 ' + chapShort(e.c) + '　' + label(e.c, e.u, e.it) + (e.it.tags.length ? '　〔' + e.it.tags.join('・') + '〕' : '');
        ctx.font = '24px ' + FONT;
        const instLines = part === 'q' && inst(e.it) !== lastInst ? wrapText(ctx, inst(e.it), CW) : [];
        lastInst = part === 'q' ? inst(e.it) : lastInst;
        const headH = 46 + instLines.length * 34;
        const firstH = Math.min(ims[0].height * Math.min(1, CW / ims[0].width), FULL());
        if (y + headH + firstH > PH - M && y > pageTop) newPage();
        ctx.fillStyle = '#1b5e20';
        ctx.font = 'bold 28px ' + FONT;
        let hd = head;
        while (ctx.measureText(hd).width > CW && hd.length > 8) hd = hd.slice(0, -2);
        ctx.fillText(hd, M, y + 30);
        y += 46;
        ctx.fillStyle = '#37474f';
        ctx.font = '24px ' + FONT;
        instLines.forEach(l => { ctx.fillText(l, M, y + 24); y += 34; });
        for (let j = 0; j < ims.length; j++) {
          const im = ims[j];
          // 解答の小さな画像（番号と答えだけ）は小さいまま。問題は1ページに入らなければ縮める
          let sc = Math.min(1, CW / im.width);
          if (im.height * sc > FULL() && part === 'q') sc = FULL() / im.height;
          const w = Math.round(im.width * sc), h = Math.round(im.height * sc);
          const off = document.createElement('canvas'); off.width = w; off.height = h;
          const oc = off.getContext('2d'); oc.fillStyle = '#fff'; oc.fillRect(0, 0, w, h); oc.drawImage(im, 0, 0, w, h);
          const data = oc.getImageData(0, 0, w, h).data;
          let sy = 0;
          while (sy < h) {
            const room = PH - M - y;
            let take = h - sy;
            if (take > room) {
              let cut = sy + room;
              for (let yy = sy + room; yy > sy + room - 260 && yy > sy + 40; yy--) {
                if (whiteRow(data, w, yy)) { cut = yy; break; }
              }
              take = cut - sy;
              if (take < 60) { newPage(); continue; }
            }
            ctx.drawImage(off, 0, sy, w, take, M, y, w, take);
            y += take;
            sy += take;
            if (sy < h) newPage();
          }
          y += 14;
        }
        y += part === 'q' ? 60 : 30;
        if (i < entries.length - 1 && y < PH - M - 10) { ctx.fillStyle = '#cfd8dc'; ctx.fillRect(M, y - 26, CW, 2); }
      }
      // 正規分布表を使う問題があれば、問題のPDFの終わりに表を付ける
      if (part === 'q' && entries.some(e => e.it.tbl)) {
        const tb = await loadImg(BASE + entries[0].b.id + '/table-normal.png');
        newPage();
        const sc = Math.min(CW / tb.width, (PH - 2 * M) / tb.height);
        ctx.drawImage(tb, M, M, tb.width * sc, tb.height * sc);
      }
      pages.forEach((c, i) => {
        const g = c.getContext('2d');
        g.fillStyle = '#90a4ae'; g.font = '22px ' + FONT;
        g.fillText((i + 1) + ' / ' + pages.length, M, PH - 40);
        const s = '『全レベル問題集 数学』（旺文社）より・このはライブラリ';
        g.fillText(s, PW - M - g.measureText(s).width, PH - 40);
      });
      const { PDFDocument } = PDFLib;
      const pdf = await PDFDocument.create();
      for (let i = 0; i < pages.length; i++) {
        st.pdf.pct = 0.9 + 0.1 * i / pages.length; showPdf();
        const png = await pdf.embedPng(pages[i].toDataURL('image/png'));
        const pg = pdf.addPage([PTW, PTH]);
        pg.drawImage(png, { x: 0, y: 0, width: PTW, height: PTH });
      }
      pdf.setTitle(title);
      const bytes = await pdf.save();
      if (st.pdf && st.pdf.url) { try { URL.revokeObjectURL(st.pdf.url); } catch (e) {} }
      const url = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' }));
      st.pdf = { url, name: fileName, label: title + '・' + st.paper, pages: pages.length };
    } catch (err) {
      st.pdf = { err: (err && err.message) || String(err) };
    }
    showPdf();
    const box = document.querySelector('#zl-extra .zl-pdf');
    if (box && box.scrollIntoView) box.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }
  function pdfFor(entries, part, what) {
    if (!entries.length) return;
    const b = entries[0].b;
    const title = '全レベル数学' + b.name.replace(/[・（].*/, '') + '　' + what + (part === 'q' ? '　問題' : '　解答・解説') + '（' + entries.length + '問）';
    const d = new Date();
    const name = '全レベル数学_' + b.id + '_' + what + '_' + (part === 'q' ? '問題' : '解答') + '_' + st.paper + '_' + (d.getMonth() + 1) + d.getDate() + '.pdf';
    if (!document.querySelector('#zl-extra .zl-panel') && !document.querySelector('#zl-extra .zl-pdf')) document.getElementById('zl-extra').innerHTML = '';
    buildPdf(entries, part, title, name);
  }

  // ---------- 操作 ----------
  document.addEventListener('click', ev => {
    const t = ev.target.closest('[data-zl]');
    if (!t || !document.getElementById('zl-root') || !document.getElementById('zl-root').contains(t)) return;
    const a = t.getAttribute('data-zl'), v = t.getAttribute('data-v');
    if (a === 'book') { st.book = v; st.chap = ''; st.unit = ''; st.rnd = null; save(); renderTop(); renderList(); }
    else if (a === 'chap') { st.chap = v; st.unit = ''; renderTop(); renderList(); }
    else if (a === 'unit') { st.unit = v; renderTop(); renderList(); }
    else if (a === 'tag' || a === 'grp') {
      st[a] = st[a] === v && v ? '' : v;
      renderTop(); renderList();
      if (document.querySelector('#zl-extra .zl-panel')) renderRnd();
      if (t.classList.contains('zl-gen') || t.classList.contains('zl-grp')) document.getElementById('zl-top').scrollIntoView({ block: 'start', behavior: 'smooth' });
    }
    else if (a === 'uq') { st.q = v; renderTop(); renderList(); document.getElementById('zl-top').scrollIntoView({ block: 'start', behavior: 'smooth' }); }
    else if (a === 'tg') {
      const p = t.getAttribute('data-p');
      st.open[v] = st.open[v] || {};
      st.open[v][p] = !st.open[v][p];
      keepPlace(t, () => reCard(v));
    } else if (a === 'one-pdf') {
      const e = entriesFromKeys([v]);
      if (e.length) pdfFor(e, 'q', label(e[0].c, e[0].u, e[0].it).replace(/　/g, ''));
    } else if (a === 'sel-pdf') pdfFor(entriesFromKeys(st.sel), v, '選んだ問題');
    else if (a === 'sel-all') {
      const ks = visibleEntries().map(e => key(e.b.id, e.it.k));
      if (v === 'on') ks.forEach(k => { if (st.sel.indexOf(k) < 0) st.sel.push(k); });
      else st.sel = st.sel.filter(k => ks.indexOf(k) < 0);
      save(); renderList();
    } else if (a === 'sel-clear') { st.sel = []; save(); renderList(); }
    else if (a === 'view-pdf') {
      const es = visibleEntries();
      if (es.length > 40 && !confirm(es.length + '問あります。PDFにするのに少し時間がかかります。続けますか？')) return;
      pdfFor(es, 'q', st.tag || (st.chap ? chapShort(bookOf(st.book).chapters.find(c => c.name === st.chap)) : '全問'));
    } else if (a === 'rnd-open') { renderRnd(); document.getElementById('zl-extra').scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
    else if (a === 'rnd-close') { st.rnd = null; document.getElementById('zl-extra').innerHTML = pdfBox(); }
    else if (a === 'rnd-chap' || a === 'rnd-tag') {
      const arr = a === 'rnd-chap' ? st.rndCfg.chaps : st.rndCfg.tags;
      const i = arr.indexOf(v);
      if (i >= 0) arr.splice(i, 1); else arr.push(v);
      save(); renderRnd();
    } else if (a === 'rnd-n') { st.rndCfg.n = Number(v); save(); renderRnd(); }
    else if (a === 'paper') { if (PAPERS[v]) { st.paper = v; save(); renderBar(); if (document.querySelector('#zl-extra .zl-panel')) renderRnd(); } }
    else if (a === 'rnd-make') { makeRandom(); st.pdf = null; renderRnd(); }
    else if (a === 'rnd-pdf') { if (st.rnd) pdfFor(st.rnd, v, 'ランダムセット'); }
    else if (a === 'rnd-pick') {
      (st.rnd || []).forEach(e => { const k = key(e.b.id, e.it.k); if (st.sel.indexOf(k) < 0) st.sel.push(k); });
      save(); renderList();
    }
  });
  document.addEventListener('change', ev => {
    const t = ev.target;
    if (!t.matches || !t.matches('[data-zl="pick"]')) return;
    const k = t.getAttribute('data-v');
    const i = st.sel.indexOf(k);
    if (t.checked && i < 0) st.sel.push(k);
    if (!t.checked && i >= 0) st.sel.splice(i, 1);
    save(); renderBar();
  });

  window.ZenlevelApp = { mount, _st: st, _entriesFromKeys: entriesFromKeys, _makeRandom: makeRandom };
})();
