// 1対1対応の演習（東京出版）のタブ。index.html の switchTab('ichitai') が初めて開いたときに読む。
//
// 中身は ichitai/data.js（tools/ichitai/build_data.py が作る）と ichitai/<本>/*.png（切り抜いた画像）。
//   ex01-q 例題の問題 / ex01-k 例題の考え方と解答 / en01-q 演習題の問題 / en01-h 演習題のヒント / en01-a 演習題の解答
// 問題だけを見せ、解説・解答・ヒントは押したときに出す。印刷用の PDF はブラウザの中で組む（canvas に並べて pdf-lib で1つに）。
// ⚠ 画面の作り直し（render）は検索欄を作り直さない（日本語の変換が切れるため。一覧の側だけ書き換える）。
(function () {
  'use strict';
  const BASE = 'ichitai/';
  const LS = 'ichitai.v1';
  const st = { book: null, chap: '', type: 'all', lv: '', grp: '', q: '', open: {}, sel: [], rnd: null, rndCfg: { chaps: [], bks: [], type: 'both', n: 6 }, pdf: null, paper: 'B5' };

  // 用紙の大きさ（2026-12-05・塾長「ノートに貼るので B5 を選べるように」）。ふつうのノートは B5
  const PAPERS = { B5: { mm: [182, 257], name: 'B5（ノート）' }, A4: { mm: [210, 297], name: 'A4' }, A5: { mm: [148, 210], name: 'A5（ノート半分）' } };
  function load() {
    try { const v = JSON.parse(localStorage.getItem(LS) || '{}'); if (v.sel) st.sel = v.sel; if (v.book) st.book = v.book; if (v.rndCfg) st.rndCfg = Object.assign(st.rndCfg, v.rndCfg); if (PAPERS[v.paper]) st.paper = v.paper; } catch (e) {}
  }
  function save() {
    try { localStorage.setItem(LS, JSON.stringify({ sel: st.sel, book: st.book, rndCfg: st.rndCfg, paper: st.paper })); } catch (e) {}
  }
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const norm = s => String(s || '').normalize('NFKC').toLowerCase().replace(/\s+/g, '');
  const books = () => window.ICHITAI_DATA || [];
  const bookOf = id => books().find(b => b.id === id) || books()[0];
  // 分野「すべて」：全冊をまとめて見る・ランダムセットを全分野から作る（2026-12-03・塾長）
  const ALL = 'all';
  const curBooks = () => st.book === ALL ? books() : [bookOf(st.book)];
  const img = (b, kind, f, part) => BASE + b + '/' + kind + f + '-' + part + '.png';
  const key = (b, kind, f) => b + ':' + kind + ':' + f;
  const fullTitle = it => it.title + (it.sub ? '／' + it.sub : '');
  // 難易度の印（A*o など）：A 基本・B 標準・C 発展、* と o の数で手間の目安
  const LV_NAME = { A: '基本', B: '標準', C: '発展' };
  const lvLetters = lv => Array.from(new Set(String(lv || '').replace(/[^ABC]/g, '').split(''))).filter(Boolean);
  function lvHtml(lv) {
    if (!lv) return '';
    const ls = lvLetters(lv);
    return '<span class="ich-lv lv' + (ls[ls.length - 1] || '') + '" title="難易度（本の印）：A 基本・B 標準・C 発展。＊やoが多いほど手間がかかる。小問ごとに印が並ぶこともある">' +
      esc(ls.map(l => l + ' ' + LV_NAME[l]).join('・')) + '<small>' + esc(lv) + '</small></span>';
  }
  const partOf = (it, kind) => kind === 'ex' ? it.ex : it.en;
  // 種類・難易度・大学のくくりの絞り込みに合う問題か（難易度の印は演習題にしかない）
  function partOk(it, kind, type) {
    if (!partOf(it, kind).q) return false;   // 例題の無い演習題（数学C の総合問題 7〜20）
    if (type === 'ex' && kind !== 'ex') return false;
    if (type === 'en' && kind !== 'en') return false;
    if (st.lv && (kind !== 'en' || lvLetters(it.en.lv).indexOf(st.lv) < 0)) return false;
    if (st.grp && (partOf(it, kind).g || []).indexOf(st.grp) < 0) return false;
    return true;
  }
  function uniHtml(p) {
    const us = p.u || [];
    if (!us.length) return '';
    return '<div class="ich-unis">🏫 ' + us.map(u => '<button class="ich-uni" data-ich="uq" data-v="' + esc(u) + '" title="この大学の問題をさがす">' + esc(u) + '</button>').join('') +
      (p.g || []).map(g => '<button class="ich-grp" data-ich="grp" data-v="' + esc(g) + '" title="このくくりで絞り込む">' + esc(g) + '</button>').join('') + '</div>';
  }

  // ---------- 画面 ----------
  function css() {
    if (document.getElementById('ich-css')) return;
    const s = document.createElement('style');
    s.id = 'ich-css';
    s.textContent = `
#ich-root{overflow-anchor:none;max-width:980px;margin:0 auto;padding:16px 16px 60px}
.ich-head{background:#fff;border-radius:12px;box-shadow:0 2px 8px rgba(0,0,0,.08);padding:14px 16px;margin-bottom:12px}
.ich-head h2{font-size:1.1rem;color:#1565C0;margin-bottom:4px}
.ich-head p{font-size:.82rem;color:#4a5568;line-height:1.6}
.ich-row{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-top:10px}
.ich-lab{font-size:.75rem;color:#718096;min-width:3.5em}
.ich-chip{border:1px solid #cbd5e0;background:#fff;border-radius:16px;padding:5px 12px;font-size:.82rem;cursor:pointer;font-family:inherit;color:#2d3748}
.ich-chip.on{background:#1565C0;border-color:#1565C0;color:#fff}
.ich-chip small{opacity:.75;margin-left:3px}
.ich-search{flex:1;min-width:180px;border:1px solid #cbd5e0;border-radius:8px;padding:8px 10px;font-size:.9rem;font-family:inherit}
.ich-bar{position:sticky;top:calc(var(--header-h,64px) + var(--tab-h,48px) + 2px);z-index:20;background:#f0f4f8;padding:6px 0;display:flex;flex-wrap:wrap;gap:6px}
.ich-btn{border:none;border-radius:8px;padding:8px 12px;font-size:.84rem;cursor:pointer;font-family:inherit;background:#1565C0;color:#fff;font-weight:600}
.ich-btn.sub{background:#fff;color:#1565C0;border:1px solid #90caf9}
.ich-btn.warm{background:#ef6c00}
.ich-btn:disabled{opacity:.45;cursor:default}
.ich-chap{font-size:1rem;font-weight:700;color:#1565C0;margin:18px 2px 8px;border-left:5px solid #1565C0;padding-left:8px}
.ich-card{background:#fff;border-radius:12px;box-shadow:0 2px 8px rgba(0,0,0,.08);margin-bottom:12px;overflow:hidden}
.ich-part{padding:12px 14px}
.ich-part+.ich-part{border-top:2px dashed #e2e8f0;background:#fbfdff}
.ich-ttl{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px}
.ich-tag{font-size:.72rem;font-weight:700;border-radius:6px;padding:2px 8px;color:#fff;background:#1565C0}
.ich-tag.en{background:#2e7d32}
.ich-name{font-weight:700;font-size:.95rem}
.ich-lv{font-size:.72rem;border:1px solid #a5d6a7;color:#2e7d32;border-radius:6px;padding:1px 6px;font-weight:700}
.ich-lv small{font-family:monospace;font-weight:400;margin-left:4px;opacity:.75}
.ich-lv.lvB{border-color:#ffcc80;color:#e65100}.ich-lv.lvC{border-color:#ef9a9a;color:#c62828}
.ich-unis{display:flex;flex-wrap:wrap;gap:4px;align-items:center;font-size:.75rem;color:#718096;margin:-2px 0 8px}
.ich-uni{border:1px solid #cbd5e0;background:#f7fafc;border-radius:6px;padding:1px 7px;font-size:.74rem;cursor:pointer;font-family:inherit;color:#2d3748}
.ich-grp{border:none;background:#ede7f6;color:#5e35b1;border-radius:6px;padding:2px 7px;font-size:.7rem;cursor:pointer;font-family:inherit;font-weight:700}
.ich-pick{margin-left:auto;font-size:.8rem;color:#4a5568;display:flex;align-items:center;gap:4px;cursor:pointer;user-select:none}
.ich-pick input{width:18px;height:18px}
.ich-img{display:block;width:100%;max-width:820px;height:auto;margin:0 auto;background:#fff}
.ich-acts{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}
.ich-tg{border:1px solid #cbd5e0;background:#fff;border-radius:8px;padding:7px 12px;font-size:.84rem;cursor:pointer;font-family:inherit}
.ich-tg.on{background:#fff8e1;border-color:#ffb300}
.ich-tg.kai.on{background:#e3f2fd;border-color:#1e88e5}
.ich-reveal{margin-top:10px;border-radius:10px;padding:10px;border:2px solid #ffe082;background:#fffdf5}
.ich-reveal.kai{border-color:#90caf9;background:#f7fbff}
.ich-reveal .ich-rl{font-size:.75rem;font-weight:700;color:#795548;margin-bottom:6px}
.ich-reveal.kai .ich-rl{color:#1565C0}
.ich-empty{text-align:center;color:#718096;padding:30px 0}
.ich-panel{background:#fff;border-radius:12px;box-shadow:0 2px 8px rgba(0,0,0,.08);padding:14px 16px;margin:8px 0 12px;border:2px solid #ffcc80}
.ich-panel h3{font-size:.98rem;margin-bottom:6px;color:#e65100}
.ich-panel .ich-note{font-size:.78rem;color:#718096;margin-top:6px;line-height:1.6}
.ich-list{margin:10px 0 0;padding:0;list-style:none;font-size:.86rem}
.ich-list li{padding:5px 0;border-bottom:1px solid #f1f1f1;display:flex;gap:6px;align-items:baseline}
.ich-list li b{color:#e65100;min-width:1.6em}
.ich-pdf{background:#e8f5e9;border:2px solid #81c784;border-radius:12px;padding:12px 14px;margin:8px 0 12px;font-size:.88rem}
.ich-pdf a{display:inline-block;margin:6px 8px 0 0;padding:8px 14px;border-radius:8px;background:#2e7d32;color:#fff;text-decoration:none;font-weight:700}
.ich-pdf a.sub{background:#fff;color:#2e7d32;border:1px solid #81c784}
.ich-prog{height:6px;background:#e2e8f0;border-radius:3px;overflow:hidden;margin-top:8px}
.ich-prog i{display:block;height:100%;background:#43a047;width:0;transition:width .2s}
.ich-src{font-size:.72rem;color:#a0aec0;margin-top:14px;text-align:center}
@media (max-width:640px){#ich-root{padding:10px 10px 50px}.ich-part{padding:10px}.ich-pick span{display:none}.ich-bar{position:static}.ich-btn{padding:7px 10px;font-size:.8rem}.ich-tg{padding:6px 10px;font-size:.8rem}}
.ich-zoom{display:block;cursor:zoom-in}
.ich-hint{max-width:300px!important}
`;
    document.head.appendChild(s);
  }

  function mount() {
    css();
    load();
    const root = document.getElementById('ich-root');
    if (!root) return;
    if (!books().length) { root.innerHTML = '<div class="ich-empty">読み込めませんでした。上の「↺ 更新」を押してください。</div>'; return; }
    if (st.book !== ALL && !books().some(b => b.id === st.book)) st.book = books()[0].id;
    root.innerHTML = '<div id="ich-top"></div><div id="ich-bar" class="ich-bar"></div><div id="ich-extra"></div><div id="ich-list"></div>' +
      '<div class="ich-src">問題・解説：『大学への数学 1対1対応の演習』（東京出版）より。塾の生徒の学習用です。</div>';
    renderTop();
    renderBar();
    renderList();
  }

  function renderTop() {
    const bs = curBooks(), all = st.book === ALL;
    const total = bs.reduce((s, b) => s + b.chapters.reduce((t, c) => t + c.items.length, 0), 0);
    let h = '<div class="ich-head"><h2>📘 1対1対応の演習</h2>' +
      '<p>問題だけを見て解き、解き終わったら「解説を見る」「解答を見る」を押します。演習題の「ヒント」は困ったときに。' +
      'チェックを付けた問題や、単元から選ぶ「ランダムセット」を、印刷用のPDFにできます（問題のPDFと解答のPDFは別々）。</p>';
    h += '<div class="ich-row"><span class="ich-lab">分野</span><button class="ich-chip' + (all ? ' on' : '') + '" data-ich="book" data-v="' + ALL + '">すべて</button>' + books().map(x =>
      '<button class="ich-chip' + (!all && x.id === bs[0].id ? ' on' : '') + '" data-ich="book" data-v="' + esc(x.id) + '">' + esc(x.name) + '</button>').join('') + '</div>';
    h += '<div class="ich-row"><span class="ich-lab">単元</span><button class="ich-chip' + (!st.chap ? ' on' : '') + '" data-ich="chap" data-v="">すべて<small>' + total + '</small></button>' +
      (all ? '<span class="ich-lab" style="min-width:0">（分野を1つ選ぶと単元で絞れます）</span>' :
        bs[0].chapters.map(c => '<button class="ich-chip' + (st.chap === c.name ? ' on' : '') + '" data-ich="chap" data-v="' + esc(c.name) + '">' + esc(c.name) + '<small>' + c.items.length + '</small></button>').join('')) + '</div>';
    h += '<div class="ich-row"><span class="ich-lab">種類</span>' + [['all', '例題と演習題'], ['ex', '例題だけ'], ['en', '演習題だけ']].map(t =>
      '<button class="ich-chip' + (st.type === t[0] ? ' on' : '') + '" data-ich="type" data-v="' + t[0] + '">' + t[1] + '</button>').join('') + '</div>';
    // 難易度（演習題の印）・大学のくくり：この分野・単元の中の数を添える
    const cnt = { lv: { A: 0, B: 0, C: 0 }, g: {} };
    bs.forEach(b => b.chapters.forEach(c => {
      if (st.chap && c.name !== st.chap) return;
      c.items.forEach(it => {
        lvLetters(it.en.lv).forEach(l => { cnt.lv[l]++; });
        ['ex', 'en'].forEach(k => (partOf(it, k).g || []).forEach(g => { cnt.g[g] = (cnt.g[g] || 0) + 1; }));
      });
    }));
    h += '<div class="ich-row"><span class="ich-lab">難易度</span><button class="ich-chip' + (!st.lv ? ' on' : '') + '" data-ich="lv" data-v="">すべて</button>' +
      ['A', 'B', 'C'].filter(l => cnt.lv[l]).map(l => '<button class="ich-chip' + (st.lv === l ? ' on' : '') + '" data-ich="lv" data-v="' + l + '">' + l + ' ' + LV_NAME[l] + '<small>' + cnt.lv[l] + '</small></button>').join('') +
      '<span class="ich-lab" style="min-width:0">（演習題の印）</span></div>';
    const gs = (window.ICHITAI_GROUPS || []).filter(g => cnt.g[g] || st.grp === g);
    h += '<div class="ich-row"><span class="ich-lab">大学</span><button class="ich-chip' + (!st.grp ? ' on' : '') + '" data-ich="grp" data-v="">すべて</button>' +
      gs.map(g => '<button class="ich-chip' + (st.grp === g ? ' on' : '') + '" data-ich="grp" data-v="' + esc(g) + '">' + esc(g) + '<small>' + (cnt.g[g] || 0) + '</small></button>').join('') + '</div>';
    h += '<div class="ich-row"><span class="ich-lab">検索</span><input class="ich-search" id="ich-q" type="search" placeholder="例：二重根号　内接円　箱ひげ図　京都産業大" value="' + esc(st.q) + '"></div></div>';
    document.getElementById('ich-top').innerHTML = h;
    const q = document.getElementById('ich-q');
    let comp = false;
    q.addEventListener('compositionstart', () => { comp = true; });
    q.addEventListener('compositionend', () => { comp = false; st.q = q.value; renderList(); });
    q.addEventListener('input', () => { if (!comp) { st.q = q.value; renderList(); } });
  }

  function renderBar() {
    const n = st.sel.length;
    // すべて選択：いま表示している問題（本・単元・例題/演習題・検索で絞ったもの）に一気にチェックを入れる
    const vis = visibleEntries().map(e => key(e.b.id, e.kind, e.it.f));
    const allOn = vis.length > 0 && vis.every(k => st.sel.indexOf(k) >= 0);
    document.getElementById('ich-bar').innerHTML =
      '<button class="ich-btn warm" data-ich="rnd-open">🎲 ランダムセットを作る</button>' +
      (vis.length ? '<button class="ich-btn sub" data-ich="sel-all" data-v="' + (allOn ? 'off' : 'on') + '">' +
        (allOn ? '☐ 表示中のチェックを外す' : '☑ すべて選択（' + vis.length + '問）') + '</button>' : '') +
      '<button class="ich-btn" data-ich="sel-pdf" data-v="q"' + (n ? '' : ' disabled') + '>🖨 選んだ問題' + (n ? '（' + n + '）' : '') + 'の問題PDF</button>' +
      '<button class="ich-btn sub" data-ich="sel-pdf" data-v="a"' + (n ? '' : ' disabled') + '>📖 解答PDF</button>' +
      (n ? '<button class="ich-btn sub" data-ich="sel-clear">選んだのを外す</button>' : '') +
      '<button class="ich-btn sub" data-ich="view-pdf" data-v="q">🖨 いま表示している問題を全部PDFに</button>' +
      paperRow();
  }
  function paperRow() {
    return '<div class="ich-row" style="width:100%"><span class="ich-lab">用紙</span>' + Object.keys(PAPERS).map(k =>
      '<button class="ich-chip' + (st.paper === k ? ' on' : '') + '" data-ich="paper" data-v="' + k + '">' + PAPERS[k].name + '</button>').join('') +
      '<span class="ich-lab" style="min-width:0">' + (st.paper === 'B5' ? '（B5の紙に印刷。余白を切るとB5ノートに貼れます）' : st.paper === 'A5' ? '（A5の紙に印刷。B5ノートの半分の大きさ）' : '') + '</span></div>';
  }

  function itemMatches(c, it, q) {
    if (!q) return true;
    const hay = norm(c.name + fullTitle(it) + it.ex.t + it.en.t + (it.ex.u || []).join('') + (it.en.u || []).join('') + '例題' + it.no + '演習題' + it.no);
    return q.split(/[\s　]+/).filter(Boolean).every(w => hay.indexOf(norm(w)) >= 0);
  }

  function visibleEntries() {
    const q = st.q.trim();
    const out = [];
    curBooks().forEach(b => b.chapters.forEach(c => {
      if (st.chap && c.name !== st.chap) return;
      c.items.forEach(it => {
        if (!itemMatches(c, it, q)) return;
        ['ex', 'en'].forEach(kind => { if (partOk(it, kind, st.type)) out.push({ b, c, it, kind }); });
      });
    }));
    return out;
  }

  function partHtml(b, c, it, kind) {
    const k = key(b.id, kind, it.f);
    const on = st.sel.indexOf(k) >= 0;
    const isEx = kind === 'ex';
    const o = st.open[k] || {};
    let h = '<div class="ich-part" id="ich-' + esc(k.replace(/:/g, '-')) + '"><div class="ich-ttl">' +
      '<span class="ich-tag' + (isEx ? '' : ' en') + '">' + (isEx ? '例題' : '演習題') + ' ' + it.no + '</span>' +
      '<span class="ich-name">' + esc(fullTitle(it)) + '</span>' + (isEx ? '' : lvHtml(it.en.lv)) +
      '<label class="ich-pick"><input type="checkbox" data-ich="pick" data-v="' + esc(k) + '"' + (on ? ' checked' : '') + '><span>PDFに入れる</span></label></div>' + uniHtml(partOf(it, kind));
    const q = isEx ? it.ex.q : it.en.q;
    h += '<a class="ich-zoom" href="' + img(b.id, kind, it.f, 'q') + '" target="_blank" rel="noopener" title="押すと大きく開きます"><img class="ich-img" loading="lazy" alt="' + (isEx ? '例題' : '演習題') + it.no + ' ' + esc(fullTitle(it)) + '" src="' + img(b.id, kind, it.f, 'q') + '"' + (q ? ' width="' + q[0] + '" height="' + q[1] + '"' : '') + '></a>';
    h += '<div class="ich-acts">';
    if (!isEx && it.en.h) h += '<button class="ich-tg' + (o.h ? ' on' : '') + '" data-ich="tg" data-v="' + esc(k) + '" data-p="h">💡 ' + (o.h ? 'ヒントを閉じる' : 'ヒント') + '</button>';
    h += '<button class="ich-tg kai' + (o.a ? ' on' : '') + '" data-ich="tg" data-v="' + esc(k) + '" data-p="a">📖 ' + (o.a ? (isEx ? '解説を閉じる' : '解答を閉じる') : (isEx ? '解説を見る' : '解答を見る')) + '</button>';
    h += '<button class="ich-tg" data-ich="one-pdf" data-v="' + esc(k) + '">🖨 この問題を印刷</button></div>';
    if (o.h && it.en.h) h += '<div class="ich-reveal"><div class="ich-rl">💡 ヒント</div><img class="ich-img ich-hint" src="' + img(b.id, 'en', it.f, 'h') + '"></div>';
    if (o.a) {
      const a = isEx ? it.ex.k : it.en.a;
      const src = img(b.id, kind, it.f, isEx ? 'k' : 'a');
      h += '<div class="ich-reveal kai"><div class="ich-rl">📖 ' + (isEx ? '考え方と解答' : '解答') + '（押すと大きく開きます）</div><a class="ich-zoom" href="' + src + '" target="_blank" rel="noopener"><img class="ich-img" src="' +
        src + '"' + (a ? ' width="' + a[0] + '" height="' + a[1] + '"' : '') + (a && a[0] < 820 ? ' style="max-width:' + a[0] + 'px"' : '') + '></a></div>';
    }
    return h + '</div>';
  }

  function renderList() {
    const q = st.q.trim();
    let h = '', any = false;
    curBooks().forEach(b => b.chapters.forEach(c => {
      if (st.chap && c.name !== st.chap) return;
      const items = c.items.filter(it => itemMatches(c, it, q) && ['ex', 'en'].some(k => partOk(it, k, st.type)));
      if (!items.length) return;
      any = true;
      h += '<div class="ich-chap">' + esc(b.name) + '　' + esc(c.name) + '</div>';
      items.forEach(it => {
        h += '<div class="ich-card">';
        ['ex', 'en'].forEach(k => { if (partOk(it, k, st.type)) h += partHtml(b, c, it, k); });
        h += '</div>';
      });
    }));
    document.getElementById('ich-list').innerHTML = any ? h : '<div class="ich-empty">当てはまる問題がありません。</div>';
    renderBar();   // 「すべて選択」は表示中の問題で決まるので、一覧が変わったら作り直す
  }

  // 解答などを開け閉めしたとき、押したボタンを画面の同じ位置に残す（カードを描き直すとブラウザがページを下へずらすため）
  function keepPlace(btn, fn) {
    const sel = '[data-ich="tg"][data-v="' + btn.getAttribute('data-v') + '"][data-p="' + btn.getAttribute('data-p') + '"]';
    const top = btn.getBoundingClientRect().top;
    fn();
    const nb = document.querySelector(sel);
    if (nb) window.scrollBy(0, nb.getBoundingClientRect().top - top);
  }

  function rePart(k) {
    const [bid, kind, f] = k.split(':');
    const b = bookOf(bid);
    let c0 = null, it0 = null;
    b.chapters.forEach(c => c.items.forEach(it => { if (it.f === f) { c0 = c; it0 = it; } }));
    const el = document.getElementById('ich-' + k.replace(/:/g, '-'));
    if (el && it0) el.outerHTML = partHtml(b, c0, it0, kind);
  }

  // ---------- ランダムセット ----------
  function renderRnd() {
    const cfg = st.rndCfg, all = st.book === ALL;
    const b = all ? null : bookOf(st.book);
    const chs = all ? [] : cfg.chaps.filter(n => b.chapters.some(c => c.name === n));
    const bks = (cfg.bks || []).filter(id => books().some(x => x.id === id));
    let h = '<div class="ich-panel"><h3>🎲 ランダムセット（' + (all ? 'すべての分野' : esc(b.name)) + '）</h3>' +
      (all ? '<div class="ich-row"><span class="ich-lab">分野</span>' + books().map(x =>
        '<button class="ich-chip' + (bks.indexOf(x.id) >= 0 ? ' on' : '') + '" data-ich="rnd-bk" data-v="' + esc(x.id) + '">' + esc(x.name) + '</button>').join('') + '</div>'
      : '<div class="ich-row"><span class="ich-lab">単元</span>' + b.chapters.map(c =>
        '<button class="ich-chip' + (chs.indexOf(c.name) >= 0 ? ' on' : '') + '" data-ich="rnd-chap" data-v="' + esc(c.name) + '">' + esc(c.name) + '</button>').join('') + '</div>') +
      '<div class="ich-row"><span class="ich-lab">種類</span>' + [['both', '例題と演習題'], ['ex', '例題だけ'], ['en', '演習題だけ']].map(t =>
        '<button class="ich-chip' + (cfg.type === t[0] ? ' on' : '') + '" data-ich="rnd-type" data-v="' + t[0] + '">' + t[1] + '</button>').join('') + '</div>' +
      '<div class="ich-row"><span class="ich-lab">問題数</span>' + [3, 4, 5, 6, 8, 10, 12].map(n =>
        '<button class="ich-chip' + (cfg.n === n ? ' on' : '') + '" data-ich="rnd-n" data-v="' + n + '">' + n + '問</button>').join('') + '</div>' +
      '<div class="ich-row"><button class="ich-btn warm" data-ich="rnd-make">🎲 ' + (st.rnd ? '作り直す' : 'セットを作る') + '</button>' +
      '<button class="ich-btn sub" data-ich="rnd-close">閉じる</button></div>' +
      ((st.lv || st.grp) ? '<div class="ich-note" style="color:#e65100">上の絞り込み（' + esc([st.lv ? '難易度 ' + st.lv + ' ' + LV_NAME[st.lv] : '', st.grp].filter(Boolean).join('・')) + '）に合う問題から選びます。' + (st.lv ? '難易度で絞ると演習題だけになります。' : '') + '</div>' : '') +
      '<div class="ich-note">' + (all ? '分野を選ばなければ、全分野（数学Ⅰ〜C）から選びます。複数選べます。' : '単元を選ばなければ、この分野の全部から選びます。') + '同じ番号の例題と演習題は同じセットに入れません（似た問題が並ばないように）。</div>';
    if (st.rnd && st.rnd.length) {
      h += '<ol class="ich-list">' + st.rnd.map((e, i) => '<li><b>' + (i + 1) + '</b><span>' + (all ? esc(e.b.name) + '・' : '') + esc(e.c.name) + '　' + (e.kind === 'ex' ? '例題' : '演習題') + e.it.no + '　' + esc(fullTitle(e.it)) + '</span></li>').join('') + '</ol>' +
        '<div class="ich-row"><button class="ich-btn" data-ich="rnd-pdf" data-v="q">🖨 問題PDF</button><button class="ich-btn sub" data-ich="rnd-pdf" data-v="a">📖 解答PDF</button>' +
        '<button class="ich-btn sub" data-ich="rnd-pick">この問題を「選んだ問題」に入れる</button></div>' + paperRow();
    }
    h += '</div>';
    document.getElementById('ich-extra').innerHTML = h + pdfBox();
  }

  function makeRandom() {
    const cfg = st.rndCfg, all = st.book === ALL;
    const bks = (cfg.bks || []).filter(id => books().some(x => x.id === id));
    const bs = all ? books().filter(x => !bks.length || bks.indexOf(x.id) >= 0) : [bookOf(st.book)];
    const chs = all ? [] : cfg.chaps.filter(n => bs[0].chapters.some(c => c.name === n));
    const pool = [];
    bs.forEach(b => b.chapters.forEach(c => {
      if (chs.length && chs.indexOf(c.name) < 0) return;
      c.items.forEach(it => {
        ['ex', 'en'].forEach(kind => { if (partOk(it, kind, cfg.type === 'both' ? 'all' : cfg.type)) pool.push({ b, c, it, kind }); });
      });
    }));
    for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
    const used = {}, out = [];
    for (const e of pool) {
      if (out.length >= cfg.n) break;
      if (used[e.b.id + e.it.f]) continue;   // 同じ番号の例題と演習題を並べない（分野ちがいの同じ番号は別もの）
      used[e.b.id + e.it.f] = 1;
      out.push(e);
    }
    // 本の順に並べる（易しい順に近い）
    const order = e => books().indexOf(e.b) * 100000 + e.b.chapters.indexOf(e.c) * 1000 + Number(e.it.f) * 2 + (e.kind === 'en' ? 1 : 0);
    out.sort((x, y) => order(x) - order(y));
    st.rnd = out;
  }

  // ---------- PDF ----------
  function pdfBox() {
    const p = st.pdf;
    if (!p) return '';
    if (p.busy) return '<div class="ich-pdf">PDFを作っています…<div class="ich-prog"><i style="width:' + Math.round(p.pct * 100) + '%"></i></div></div>';
    if (p.err) return '<div class="ich-pdf" style="background:#ffebee;border-color:#ef9a9a">PDFを作れませんでした：' + esc(p.err) + '</div>';
    return '<div class="ich-pdf">✅ ' + esc(p.label) + '（' + p.pages + 'ページ）ができました。<br>' +
      '<a href="' + p.url + '" target="_blank" rel="noopener">開く・印刷する</a><a class="sub" href="' + p.url + '" download="' + esc(p.name) + '">保存する</a></div>';
  }
  function showPdf() {
    const ex = document.getElementById('ich-extra');
    if (!ex) return;
    const old = ex.querySelector('.ich-pdf');
    const html = pdfBox();
    if (old) { if (html) old.outerHTML = html; else old.remove(); } else if (html) ex.insertAdjacentHTML('beforeend', html);
  }

  function entriesFromKeys(keys) {
    const out = [];
    keys.forEach(k => {
      const [bid, kind, f] = k.split(':');
      const b = books().find(x => x.id === bid);
      if (!b) return;
      b.chapters.forEach(c => c.items.forEach(it => { if (it.f === f) out.push({ b, c, it, kind }); }));
    });
    const order = e => books().indexOf(e.b) * 100000 + e.b.chapters.indexOf(e.c) * 1000 + Number(e.it.f) * 2 + (e.kind === 'en' ? 1 : 0);
    return out.sort((x, y) => order(x) - order(y));
  }

  function loadImg(src) {
    return new Promise((res, rej) => { const im = new Image(); im.onload = () => res(im); im.onerror = () => rej(new Error('画像を読めません：' + src)); im.src = src; });
  }

  // 1枚の紙（200dpi・A4／B5／A5）に、上から詰めて並べる。はみ出す画像は白い行で切って次のページへ
  let PW = 1654, PH = 2339, CW = PW - 95 * 2;
  const M = 95;   // 余白 約12mm
  const FONT = '"Noto Sans JP", "Hiragino Sans", "Yu Gothic", sans-serif';

  function whiteRow(data, w, y) {
    const row = y * w * 4;
    for (let x = 0; x < w; x += 2) if (data[row + x * 4] < 200) return false;
    return true;
  }

  async function buildPdf(entries, part, label, fileName) {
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
      // 1ページ目の頭：題と日付・名前の欄
      ctx.fillStyle = '#000';
      ctx.font = 'bold 40px ' + FONT;
      ctx.fillText(label, M, y + 38);
      ctx.font = '26px ' + FONT;
      const d = new Date();
      const right = (part === 'q' ? '名前（　　　　　　　　）　' : '') + (d.getMonth() + 1) + '月' + d.getDate() + '日';
      ctx.fillText(right, PW - M - ctx.measureText(right).width, y + 38);
      y += 62;
      ctx.fillRect(M, y, CW, 3);
      y += 26;
      pageTop = y;
      // 置き場：本の1段ぶんの幅の画像（演習題の解答など）は2段に流し、幅の広いものは1段で置く
      const GAP = 44, COLW = Math.floor((CW - GAP) / 2);
      let col = -1;            // -1＝1段の流れ、0/1＝2段の左右
      let top = y;             // 2段の区切りの上端
      let colBot = [y, y];     // 2段のそれぞれの下端
      const toWide = () => { if (col >= 0) { y = Math.max(colBot[0], colBot[1]); col = -1; } };
      const nextSlot = () => {  // 今の段が尽きた → 右の段へ、それも尽きたら次のページ
        if (col === 0) { colBot[0] = y; col = 1; y = top; }
        else { newPage(); top = y; colBot = [y, y]; if (col === 1) col = 0; }
      };
      for (let i = 0; i < entries.length; i++) {
        const e = entries[i];
        st.pdf.pct = i / entries.length; showPdf();
        const isEx = e.kind === 'ex';
        const p = part === 'q' ? 'q' : (isEx ? 'k' : 'a');
        const im = await loadImg(img(e.b.id, e.kind, e.it.f, p));
        const narrow = im.width <= COLW * 1.15;
        let boxW;
        if (narrow) {
          if (col < 0) { top = y; colBot = [y, y]; col = 0; }
          boxW = COLW;
        } else {
          toWide();
          boxW = CW;
        }
        // 問題は途中で切らない：1ページ（1段）に入らない高さなら縮めて入れる。
        // 解答は長いものがあるので、6割より小さくなるときだけ白い行で切って続ける
        const HEAD_H = 46, FULL = PH - 2 * M - HEAD_H;
        let sc = Math.min(1, boxW / im.width);
        if (im.height * sc > FULL) {
          const s2 = FULL / im.height;
          if (part === 'q' || s2 >= sc * 0.6) sc = s2;
        }
        const w = Math.round(im.width * sc), h = Math.round(im.height * sc);
        const head = '【' + (i + 1) + '】' + (narrow ? '' : ' ' + e.b.name + '・') + (narrow ? '' : e.c.name + '　') + (isEx ? '例題' : '演習題') + e.it.no + '　' + fullTitle(e.it) + (part === 'a' && !narrow ? '　の' + (isEx ? '考え方と解答' : '解答') : '');
        // 見出しと絵がまるごと入らなければ、入る段（右の段・次のページ）へ送る
        for (let g = 0; g < 3 && y + HEAD_H + Math.min(h, FULL) > PH - M && y > pageTop; g++) nextSlot();
        ctx.fillStyle = '#1a237e';
        ctx.font = 'bold ' + (narrow ? 24 : 28) + 'px ' + FONT;
        let hd = head;
        while (ctx.measureText(hd).width > boxW && hd.length > 8) hd = hd.slice(0, -2);
        if (hd !== head) hd += '…';
        ctx.fillText(hd, col === 1 ? M + COLW + GAP : M, y + 30);
        y += 46;
        // 画像を切りながら置く
        const off = document.createElement('canvas'); off.width = w; off.height = h;
        const oc = off.getContext('2d'); oc.fillStyle = '#fff'; oc.fillRect(0, 0, w, h); oc.drawImage(im, 0, 0, w, h);
        const data = oc.getImageData(0, 0, w, h).data;
        let sy = 0;
        while (sy < h) {
          const room = PH - M - y;
          let take = h - sy;
          if (take > room) {
            // 入るところまでで、いちばん下の白い行で切る
            let cut = sy + room;
            for (let yy = sy + room; yy > sy + room - 260 && yy > sy + 40; yy--) {
              if (whiteRow(data, w, yy)) { cut = yy; break; }
            }
            take = cut - sy;
            if (take < 60) { nextSlot(); continue; }
          }
          const xx = col === 1 ? M + COLW + GAP : M;
          ctx.drawImage(off, 0, sy, w, take, xx, y, w, take);
          y += take;
          sy += take;
          if (sy < h) { nextSlot(); if (window.__ichTest) (window.__ichCuts = window.__ichCuts || []).push(i + 1); }
        }
        y += part === 'q' ? 60 : 40;
        if (col >= 0) colBot[col] = y;
        if (i < entries.length - 1 && y < PH - M - 10) {
          ctx.fillStyle = '#cfd8dc'; ctx.fillRect(col === 1 ? M + COLW + GAP : M, y - 26, col >= 0 ? COLW : CW, 2);
        }
      }
      // ページ番号と出典
      pages.forEach((c, i) => {
        const g = c.getContext('2d');
        g.fillStyle = '#90a4ae'; g.font = '22px ' + FONT;
        const t = (i + 1) + ' / ' + pages.length;
        g.fillText(t, M, PH - 40);   // 左に置く（A5 だと真ん中では出典の文字と重なる）
        const s = '『1対1対応の演習』（東京出版）より・このはライブラリ';
        g.fillText(s, PW - M - g.measureText(s).width, PH - 40);
      });
      if (window.__ichTest) window.__ichPages = pages;   // 確かめ用（ふだんは使わない）
      const { PDFDocument } = PDFLib;
      const pdf = await PDFDocument.create();
      for (let i = 0; i < pages.length; i++) {
        st.pdf.pct = 0.9 + 0.1 * i / pages.length; showPdf();
        const url = pages[i].toDataURL('image/png');
        const png = await pdf.embedPng(url);
        const pg = pdf.addPage([PTW, PTH]);
        pg.drawImage(png, { x: 0, y: 0, width: PTW, height: PTH });
      }
      pdf.setTitle(label);
      const bytes = await pdf.save();
      if (st.pdf && st.pdf.url) { try { URL.revokeObjectURL(st.pdf.url); } catch (e) {} }
      const url = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' }));
      st.pdf = { url, name: fileName, label: label + '・' + st.paper, pages: pages.length };
    } catch (err) {
      st.pdf = { err: (err && err.message) || String(err) };
    }
    showPdf();
    const box = document.querySelector('#ich-extra .ich-pdf');
    if (box && box.scrollIntoView) box.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }

  function pdfFor(entries, part, what) {
    if (!entries.length) return;
    const b = entries[0].b;
    const label = b.name + '　' + what + (part === 'q' ? '　問題' : '　解答') + '（' + entries.length + '問）';
    const d = new Date();
    const name = '1対1_' + b.name + '_' + what + '_' + (part === 'q' ? '問題' : '解答') + '_' + st.paper + '_' + (d.getMonth() + 1) + d.getDate() + '.pdf';
    if (!document.querySelector('#ich-extra .ich-panel') && !document.querySelector('#ich-extra .ich-pdf')) document.getElementById('ich-extra').innerHTML = '';
    buildPdf(entries, part, label, name);
  }

  // ---------- 操作 ----------
  document.addEventListener('click', ev => {
    const t = ev.target.closest('[data-ich]');
    if (!t || !document.getElementById('ich-root') || !document.getElementById('ich-root').contains(t)) return;
    const a = t.getAttribute('data-ich'), v = t.getAttribute('data-v');
    if (a === 'book') { st.book = v; st.chap = ''; st.rnd = null; st.rndCfg.chaps = []; save(); renderTop(); renderList(); if (document.querySelector('#ich-extra .ich-panel')) renderRnd(); }
    else if (a === 'chap') { st.chap = v; renderTop(); renderList(); }
    else if (a === 'type') { st.type = v; renderTop(); renderList(); }
    else if (a === 'lv' || a === 'grp') {
      st[a] = st[a] === v && v ? '' : v;   // 同じ札をもう一度押すと外す
      renderTop(); renderList();
      if (document.querySelector('#ich-extra .ich-panel')) renderRnd();
      if (a === 'grp' && t.classList.contains('ich-grp')) document.getElementById('ich-top').scrollIntoView({ block: 'start', behavior: 'smooth' });
    }
    else if (a === 'uq') {
      st.q = v; renderTop(); renderList();
      document.getElementById('ich-top').scrollIntoView({ block: 'start', behavior: 'smooth' });
    }
    else if (a === 'tg') {
      const p = t.getAttribute('data-p');
      st.open[v] = st.open[v] || {};
      st.open[v][p] = !st.open[v][p];
      keepPlace(t, () => rePart(v));
    } else if (a === 'one-pdf') {
      const e = entriesFromKeys([v]);
      if (e.length) pdfFor(e, 'q', (e[0].kind === 'ex' ? '例題' : '演習題') + e[0].it.no);
    } else if (a === 'sel-pdf') {
      pdfFor(entriesFromKeys(st.sel), v, '選んだ問題');
    } else if (a === 'sel-all') {
      const ks = visibleEntries().map(e => key(e.b.id, e.kind, e.it.f));
      if (v === 'on') ks.forEach(k => { if (st.sel.indexOf(k) < 0) st.sel.push(k); });
      else st.sel = st.sel.filter(k => ks.indexOf(k) < 0);
      save(); renderList();
    } else if (a === 'sel-clear') {
      st.sel = []; save(); renderBar(); renderList();
    } else if (a === 'view-pdf') {
      const es = visibleEntries();
      if (es.length > 40 && !confirm(es.length + '問あります。PDFにするのに少し時間がかかります。続けますか？')) return;
      pdfFor(es, 'q', st.chap || '全単元');
    } else if (a === 'rnd-open') { renderRnd(); document.getElementById('ich-extra').scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
    else if (a === 'rnd-close') { st.rnd = null; document.getElementById('ich-extra').innerHTML = pdfBox(); }
    else if (a === 'rnd-chap') {
      const i = st.rndCfg.chaps.indexOf(v);
      if (i >= 0) st.rndCfg.chaps.splice(i, 1); else st.rndCfg.chaps.push(v);
      save(); renderRnd();
    } else if (a === 'rnd-bk') {
      st.rndCfg.bks = st.rndCfg.bks || [];
      const i = st.rndCfg.bks.indexOf(v);
      if (i >= 0) st.rndCfg.bks.splice(i, 1); else st.rndCfg.bks.push(v);
      save(); renderRnd();
    } else if (a === 'rnd-type') { st.rndCfg.type = v; save(); renderRnd(); }
    else if (a === 'rnd-n') { st.rndCfg.n = Number(v); save(); renderRnd(); }
    else if (a === 'paper') { if (PAPERS[v]) { st.paper = v; save(); renderBar(); if (document.querySelector('#ich-extra .ich-panel')) renderRnd(); } }
    else if (a === 'rnd-make') { makeRandom(); st.pdf = null; renderRnd(); }
    else if (a === 'rnd-pdf') { if (st.rnd) pdfFor(st.rnd, v, 'ランダムセット'); }
    else if (a === 'rnd-pick') {
      (st.rnd || []).forEach(e => { const k = key(e.b.id, e.kind, e.it.f); if (st.sel.indexOf(k) < 0) st.sel.push(k); });
      save(); renderBar(); renderList();
    }
  });
  document.addEventListener('change', ev => {
    const t = ev.target;
    if (!t.matches || !t.matches('[data-ich="pick"]')) return;
    const k = t.getAttribute('data-v');
    const i = st.sel.indexOf(k);
    if (t.checked && i < 0) st.sel.push(k);
    if (!t.checked && i >= 0) st.sel.splice(i, 1);
    save(); renderBar();
  });

  window.IchitaiApp = { mount, _st: st, _entriesFromKeys: entriesFromKeys, _makeRandom: makeRandom };
})();
