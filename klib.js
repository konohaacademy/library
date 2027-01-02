// ⚠ このファイルは tools/copy_klib.js が juken-plan/Student.html から作ったもの。手で直さない。
// 傾向レポートとそっくり問題（大学過去問ライブラリ）。採点は juken-plan の action=libPublic（記録には残らない）。
(function () {
  var st = document.createElement('style');
  st.textContent = ".klib-ov{--sub:#666;--accent:#3949AB;--text:#222;font-family:inherit;color:#222}.klib-ov .empty{padding:30px 10px;text-align:center;color:#666;font-size:14px}.klib-ov .skel{padding:30px 10px;text-align:center;color:#666;font-size:14px}\n.klib-it { border-top: 1px solid #eee; padding: 10px 0; cursor: pointer; }\n.klib-it:first-of-type { border-top: 0; }\n.klib-it b { font-size: 14px; }\n.klib-it .kh { font-size: 12px; color: var(--sub); margin-top: 2px; line-height: 1.5; }\n.klib-it .ko { display: inline-block; margin-top: 6px; font-size: 12px; font-weight: 700; color: var(--accent); }\n.klib-tag { display: inline-block; font-size: 10px; font-weight: 700; border-radius: 8px; padding: 1px 6px; margin-left: 4px; vertical-align: 1px; }\n.klib-ov { position: fixed; inset: 0; z-index: 1000; background: rgba(0,0,0,.45); display: flex; justify-content: center; }\n.klib-in { width: 100%; max-width: 720px; height: 100%; overflow-y: auto; background: #F7F8FC; -webkit-overflow-scrolling: touch; }\n.klib-top { position: sticky; top: 0; z-index: 2; display: flex; align-items: center; gap: 8px; background: #283593; color: #fff; padding: 10px 14px; }\n.klib-top b { flex: 1; font-size: 15px; }\n.klib-top button { background: rgba(255,255,255,.18); color: #fff; border: 0; border-radius: 10px; padding: 6px 12px; font-size: 13px; font-weight: 700; cursor: pointer; }\n.klib-body { padding: 12px 14px 40px; }\n.klib-hero { background: #fff; border-radius: 14px; padding: 14px; margin-bottom: 12px; box-shadow: 0 1px 3px rgba(0,0,0,.06); }\n.klib-hero .k1 { font-size: 12px; color: var(--sub); }\n.klib-hero .k2 { font-size: 16px; font-weight: 800; line-height: 1.5; margin-top: 4px; }\n.klib-sec { background: #fff; border-radius: 14px; padding: 12px 14px; margin-bottom: 12px; box-shadow: 0 1px 3px rgba(0,0,0,.06); }\n.klib-sec h3 { margin: 0 0 8px; font-size: 15px; }\n.klib-sec p, .klib-sec li { font-size: 13px; line-height: 1.75; }\n.klib-sec ul, .klib-sec ol { margin: 0; padding-left: 20px; }\n.klib-blk { border-top: 1px solid #eee; padding: 8px 0; }\n.klib-blk:first-of-type { border-top: 0; padding-top: 0; }\n.klib-blk .bh { display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 10px; }\n.klib-blk .bh b { font-size: 14px; }\n.klib-blk .bm { font-size: 12px; color: var(--sub); }\n.klib-blk .bn { font-size: 13px; line-height: 1.7; margin-top: 4px; }\n.klib-bar { display: flex; align-items: center; gap: 8px; padding: 4px 0; font-size: 13px; }\n.klib-bar .nm { flex: 0 0 9.5em; }\n.klib-bar .tr { flex: 1; height: 10px; background: #EEF0FA; border-radius: 5px; overflow: hidden; }\n.klib-bar .fl { height: 100%; background: #3949AB; border-radius: 5px; }\n.klib-bar .v { flex: 0 0 5.2em; text-align: right; font-size: 12px; color: var(--sub); }\n.klib-lv { display: flex; height: 22px; border-radius: 8px; overflow: hidden; font-size: 11px; font-weight: 700; color: #fff; }\n.klib-lv div { display: flex; align-items: center; justify-content: center; min-width: 4.2em; white-space: nowrap; }\n.klib-sec details { margin-top: 6px; }\n.klib-sec .kq-s { font-size: 11.5px; color: var(--sub); line-height: 1.7; margin: 2px 0 0; }\n.klib-sec summary { font-size: 12px; color: var(--accent); cursor: pointer; font-weight: 700; }\n.klib-ex { font-size: 12px; color: #444; line-height: 1.7; padding: 4px 0 0 4px; }\n.klib-row { border-top: 1px solid #eee; padding: 6px 0; font-size: 12px; line-height: 1.6; }\n.klib-row b { font-size: 13px; }\n.klib-src { font-size: 11px; color: var(--sub); line-height: 1.6; padding: 0 4px; }\n.skq-box:empty { display: none; }\n.skq-box { border: 2px solid #3949AB; }\n.skq-set { border-top: 1px solid #eee; padding: 8px 0; }\n.skq-set:first-of-type { border-top: 0; }\n.skq-set .bh { display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 10px; }\n.skq-btns { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 6px; }\n.skq-btns button { border: 1px solid #C5CAE9; background: #fff; color: #283593; border-radius: 10px; padding: 6px 10px; font-size: 12px; font-weight: 700; cursor: pointer; }\n.skq-btns button small { font-weight: 400; color: var(--sub); margin-left: 4px; }\n.skq-btns .skq-go { background: #3949AB; color: #fff; border-color: #3949AB; font-size: 13px; }\n.skq-pdf { display: inline-block; margin-top: 6px; font-size: 12px; font-weight: 700; color: var(--accent); }\n.skq-print { display: inline-flex; align-items: center; gap: 4px; margin-top: 8px; border: 1px solid #A5D6A7; background: #E8F5E9; color: #1B5E20 !important; border-radius: 10px; padding: 7px 12px; font-size: 13px; font-weight: 700; text-decoration: none; }\n.skq-head { display: flex; align-items: center; gap: 8px; margin-bottom: 10px; }\n.skq-head b { flex: 1; font-size: 15px; }\n.skq-head button { border: 1px solid #C5CAE9; background: #fff; color: #283593; border-radius: 10px; padding: 5px 10px; font-size: 12px; font-weight: 700; cursor: pointer; }\n#skq-clock { font-variant-numeric: tabular-nums; font-size: 13px; color: var(--sub); }\n.skq-pass { white-space: pre-wrap; font-family: 'Times New Roman', 'Hiragino Mincho ProN', serif; font-size: 15px; line-height: 1.7; background: #FAFAFF; border: 1px solid #E8EAF6; border-radius: 10px; padding: 10px 12px; margin: 6px 0 10px; }\n.skq-no { display: inline-block; min-width: 1.6em; text-align: center; background: #283593; color: #fff; border-radius: 6px; font-family: sans-serif; font-size: 12px; }\n.skq-pass u { text-underline-offset: 3px; }\n.skq-un { font-family: sans-serif; font-size: 11px; color: #283593; margin-right: 1px; }\n.skq-q { border-top: 1px solid #eee; padding: 10px 0; }\n.skq-q .st, .skq-r .st { font-size: 14px; line-height: 1.75; margin-bottom: 6px; }\n.skq-ch { display: grid; gap: 6px; }\n.skq-ch button { display: flex; align-items: flex-start; gap: 8px; text-align: left; border: 1.5px solid #ddd; background: #fff; border-radius: 10px; padding: 8px 10px; font-size: 14px; line-height: 1.5; cursor: pointer; color: inherit; }\n.skq-ch button span { flex: 0 0 1.6em; height: 1.6em; border-radius: 50%; background: #EEF0FA; color: #283593; display: flex; align-items: center; justify-content: center; font-weight: 700; font-size: 12px; }\n.skq-ch button.on { border-color: #3949AB; background: #E8EAF6; }\n.skq-ch button.on span { background: #3949AB; color: #fff; }\n.skq-in { display: flex; flex-wrap: wrap; gap: 8px; }\n.skq-in label { display: flex; align-items: center; gap: 4px; }\n.skq-in input { width: 5.5em; font-size: 16px; padding: 6px 8px; border: 1.5px solid #ccc; border-radius: 8px; }\n.skq-bx { display: inline-block; border: 1.5px solid #283593; color: #283593; min-width: 1.5em; padding: 0 .25em; text-align: center; font-size: 12px; font-weight: 700; line-height: 1.5; border-radius: 3px; background: #fff; }\n.skq-tex { font-family: 'Times New Roman', serif; font-style: italic; }\n.skq-grade { display: block; width: 100%; border: 0; border-radius: 14px; background: #2E7D32; color: #fff; font-size: 16px; font-weight: 800; padding: 14px; cursor: pointer; margin-top: 4px; }\n.skq-grade:disabled { opacity: .6; }\n.skq-score { font-size: 30px; font-weight: 800; margin-top: 4px; }\n.skq-score small { font-size: 14px; font-weight: 700; color: var(--sub); }\n.skq-parts { display: flex; flex-wrap: wrap; gap: 4px 12px; font-size: 12px; margin-top: 4px; }\n.skq-tools { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin: 0 0 10px; font-size: 13px; }\n.skq-tools button { border: 1px solid #C5CAE9; background: #fff; color: #283593; border-radius: 10px; padding: 6px 10px; font-size: 12px; font-weight: 700; cursor: pointer; }\n.skq-r { border-top: 1px solid #eee; padding: 10px 0; }\n.skq-r .rh { display: flex; flex-wrap: wrap; gap: 4px 10px; align-items: baseline; margin-bottom: 4px; }\n.skq-r.ok .rh b { color: #1565C0; }\n.skq-r.ng .rh b { color: #C62828; }\n.skq-ra { font-size: 13px; line-height: 1.7; margin-bottom: 4px; }\n.skq-bl { display: flex; flex-direction: column; gap: 2px; font-size: 13px; margin-bottom: 4px; }\n.skq-bl .ng { color: #C62828; }\n.skq-ex { font-size: 13px; line-height: 1.8; }\n.skq-why { font-size: 12px; line-height: 1.7; color: #444; margin-top: 4px; }\n.skq-why .me { color: #C62828; font-weight: 700; }\n.skq-pt { font-size: 12px; line-height: 1.7; background: #FFF8E1; border-radius: 8px; padding: 6px 8px; margin-top: 6px; }";
  document.head.appendChild(st);
})();
var KLIB_ENDPOINT = "https://script.google.com/macros/s/AKfycbxf6zCLhxA37h8j6bH7dbJKCdvdZDpEYMCxLGI_uE8UwHg_JSR0yne5YPBRUfNXuSB8bw/exec";
var state = window.state || { role: 'lib', as: '', token: '' };
function esc(v) {
  return String(v === null || v === undefined ? '' : v).replace(/[&<>"']/g, function (c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}
function skel(msg) { return '<div class="skel">⏳ ' + esc(msg || '読み込んでいます…') + '</div>'; }
/** juken-plan の公開の口（LibPublic.gs）を呼ぶ。GAS がまれに HTML を返すので1回だけ取り直す */
function klibPub(op, params) {
  var body = JSON.stringify(Object.assign({ action: 'libPublic', op: op }, params || {}));
  var once = function () {
    return fetch(KLIB_ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: body })
      .then(function (r) { return r.text(); }).then(function (t) { return JSON.parse(t); });
  };
  return once().catch(function () { return once(); });
}
var KLIB_OPS = { kakomonLibrary: 'report', klibSokkuri: 'skqList', klibSokkuriGet: 'skqGet', klibSokkuriGrade: 'skqGrade' };
function call(action, req, ok, fail) {
  var op = KLIB_OPS[action];
  if (!op) { if (fail) fail(); return; }
  var p = Object.assign({}, req); delete p.token;
  klibPub(op, p).then(function (r) { ok(r); }).catch(function () { if (fail) fail(); });
}

var klibCache = {};
/** 全画面の窓を開く（中身は klib-body に書く） */
function klibShell(msg) {
  klibClose();
  var el = document.createElement('div');
  el.id = 'klib-ov'; el.className = 'klib-ov';
  el.onclick = function (ev) { if (ev.target === el) klibClose(); };
  el.innerHTML = '<div class="klib-in"><div class="klib-top"><b>📚 過去問ライブラリ</b><button onclick="klibClose()">✕ とじる</button></div>' +
    '<div class="klib-body" id="klib-body">' + skel(msg || 'レポートを読み込んでいます…') + '</div></div>';
  document.body.appendChild(el);
}
function klibOpen(id) {
  klibShell();
  var who = (state.role || '') + '|' + (state.as || '') + '|' + id;   // 講師は下書き・メモも見えるので分ける
  if (klibCache[who]) {
    for (var k0 in klibCache) if (klibCache[k0]) klibCache[k0]._open = false;
    klibCache[who]._open = true;
    klibPaint(klibCache[who]); return;
  }
  call('kakomonLibrary', { token: state.token, id: id }, function (res) {
    if (!document.getElementById('klib-ov')) return;
    if (!res || !res.ok) {
      document.getElementById('klib-body').innerHTML = '<div class="empty"><div>' + esc((res && res.error) || '読み込めませんでした') + '</div></div>';
      return;
    }
    klibCache[who] = res.report;
    for (var k in klibCache) if (klibCache[k]) klibCache[k]._open = false;
    res.report._open = true;
    klibPaint(res.report);
  }, function () {
    var b = document.getElementById('klib-body');
    if (b) b.innerHTML = '<div class="empty"><div>通信できませんでした。もう一度開いてください。</div></div>';
  });
}
function klibClose() {
  var el = document.getElementById('klib-ov');
  if (el && el.parentNode) el.parentNode.removeChild(el);
}
function klibPaint(rep) {
  var b = document.getElementById('klib-body');
  if (b) { b.innerHTML = klibHtml(rep); b.parentNode.scrollTop = 0; }
  skqBox(rep);
}

/* ============================================================
 * そっくり問題（KakomonSokkuri.gs）。レポートの頭に「解く」の箱を出し、同じ窓の中で解いて採点する。
 * ⚠ 答え・解説は採点のあとにサーバから届く（解く前の中身には入っていない）。
 * ⚠ render() の輪には乗せない（klib の窓の中だけを書き換える。打ちかけの答えを消さない）。
 * ============================================================ */
var skq = null;   // 解いている最中の { set, ans, t0, rep }
var skqListCache = {};
function skqFam(rep) { return [rep.univ, rep.method, rep.subject].join('_'); }
function skqBox(rep) {
  var box = document.getElementById('skq-box');
  if (!box) return;
  var who = (state.role || '') + '|' + (state.as || '') + '|' + skqFam(rep);
  var paint = function (res) {
    if (!document.getElementById('skq-box')) return;
    box.innerHTML = skqListHtml(res, rep);
  };
  if (skqListCache[who]) { paint(skqListCache[who]); return; }
  call('klibSokkuri', { token: state.token, fam: skqFam(rep) }, function (res) {
    if (!res || !res.ok) { box.style.display = 'none'; return; }
    skqListCache[who] = res;
    paint(res);
  }, function () { box.style.display = 'none'; });
}
function skqListHtml(res, rep) {
  var list = res.list || [];
  if (!list.length) return '';
  var hist = res.hist || {};
  return '<h3>✏️ そっくり問題を解く</h3>' +
    '<p style="margin:0 0 6px">本番と同じ形・同じ難しさで作ったオリジナルの問題です（本文も設問も塾が書き下ろしたもの）。' +
    '1回分を時間を計って通しで解いても、苦手な大問だけを解いてもかまいません。その場で採点して、1問ずつ解説が出ます。</p>' +
    list.map(function (x) {
      var hs = hist[x.id] || [];
      return '<div class="skq-set"><div class="bh"><b>' + esc(x.title) + '</b>' +
        (x.state && x.state !== '公開' ? '<span class="klib-tag" style="background:#FFF3E0;color:#E65100">' + esc(x.state) + '（生徒には見えません）</span>' : '') +
        '<span class="bm">目安 ' + esc(x.minutes) + '分</span></div>' +
        (x.memo ? '<div class="bm">📝 ' + esc(x.memo) + '</div>' : '') +
        '<div class="skq-btns"><button class="skq-go" onclick="skqStart(\'' + esc(x.id) + '\', [])">▶ 1回分を通しで解く</button>' +
        x.parts.map(function (p) {
          return '<button class="skq-part" onclick="skqStart(\'' + esc(x.id) + '\', [\'' + esc(p.part) + '\'])">〔' + esc(p.part) + '〕' +
            esc(p.title || p.format) + '<small>' + esc(p.n) + (rep.subject === '数学' ? '問' : '問') + '</small></button>';
        }).join('') + '</div>' +
        (x.pdf ? '<a class="skq-print" href="' + esc(x.pdf) + '" target="_blank" rel="noopener">🖨 紙で解く：印刷用PDF（問題→解答・解説）</a>' : '') +
        (hs.length ? '<div class="bm" style="margin-top:4px">これまで：' + hs.map(function (h) {
          return esc(h.at) + ' ' + esc(h.range) + ' ' + h.ok + '/' + h.n;
        }).join('　') + '</div>' : '') + '</div>';
    }).join('');
}

/**
 * レポートを開かずに、そっくり問題をすぐ解く（「今週」「過去問」タブのボタン）。
 * rep は {univ, method, subject, id(レポートのID・無ければ空), _stub}。「‹ レポートへ」はレポートを開き直す。
 */
function skqDirect(setId, parts, univ, method, subject, repId) {
  klibShell('問題を読み込んでいます…');
  skqStart(setId, parts || [], { _stub: true, id: repId || '', univ: univ, method: method, subject: subject });
}
function skqStart(id, parts, repIn) {
  var b = document.getElementById('klib-body');
  if (!b) return;
  var rep = repIn || klibCurrent();
  b.innerHTML = skel('問題を読み込んでいます…');
  call('klibSokkuriGet', { token: state.token, id: id, parts: parts }, function (res) {
    if (!document.getElementById('klib-body')) return;
    if (!res || !res.ok) { b.innerHTML = '<div class="empty"><div>' + esc((res && res.error) || '読み込めませんでした') + '</div></div>'; return; }
    skq = { set: res.set, parts: parts, ans: {}, t0: Date.now(), rep: rep };
    skqPaintSolve();
  }, function () { b.innerHTML = '<div class="empty"><div>通信できませんでした。もう一度開いてください。</div></div>'; });
}
/** いま開いているレポート（そっくり問題から戻るため） */
function klibCurrent() {
  var who = (state.role || '') + '|' + (state.as || '') + '|';
  for (var k in klibCache) { if (k.indexOf(who) === 0 && klibCache[k] && klibCache[k]._open) return klibCache[k]; }
  return skq && skq.rep;
}
function skqBackWord() { var r = skq && skq.rep; return r && r._stub && !r.id ? '‹ もどる' : '‹ レポートへ'; }
function skqBack() {
  var rep = skq && skq.rep;
  skq = null;
  if (rep && rep._stub) { if (rep.id) klibOpen(rep.id); else klibClose(); return; }
  if (rep) klibPaint(rep); else klibClose();
}

/* 数学の文：$…$ は KaTeX、［ア］は枠（中は \boxed）。KaTeX が読めないあいだは素の文字で出す */
var skqKatex = null;
function skqNeedKatex(done) {
  if (window.katex) { done(); return; }
  if (skqKatex) { skqKatex.push(done); return; }
  skqKatex = [done];
  var css = document.createElement('link');
  css.rel = 'stylesheet'; css.href = 'https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css';
  document.head.appendChild(css);
  var js = document.createElement('script');
  js.src = 'https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.js';
  js.onload = function () { var q = skqKatex; skqKatex = []; q.forEach(function (f) { f(); }); };
  js.onerror = function () { var q = skqKatex; skqKatex = []; q.forEach(function (f) { f(); }); };
  document.head.appendChild(js);
}
function skqMath(t) {
  var segs = String(t || '').split('$'), out = '';
  for (var i = 0; i < segs.length; i++) {
    if (i % 2 === 0) {
      out += esc(segs[i]).replace(/\[([ァ-ヶー]+)\]/g, '<span class="skq-bx">$1</span>');
    } else {
      var tex = segs[i].replace(/\[([ァ-ヶー]+)\]/g, '\\boxed{\\text{$1}}');
      if (window.katex) {
        try { out += window.katex.renderToString(tex, { throwOnError: false }); continue; } catch (e) {}
      }
      out += '<span class="skq-tex">' + esc(segs[i]) + '</span>';
    }
  }
  return out;
}
// 本文：〔(5) …〕＝番号つきの下線、( 3 )・( 29-A )＝番号つきの空所、【…】の行＝見出し（印刷用PDF の pass_html と同じ）
function skqPass(t) {
  return esc(t).replace(/〔\((\d+)\)\s*([\s\S]*?)〕/g, '<b class="skq-un">($1)</b><u>$2</u>')
    .replace(/\( (\d+(?:-[AB])?) \)/g, '(<b class="skq-no">$1</b>)')
    .replace(/^【(.*)】$/gm, '<b>$1</b>');
}

function skqPaintSolve() {
  var b = document.getElementById('klib-body');
  if (!b || !skq) return;
  var s = skq.set, isMa = s.subject === '数学';
  var draw = function () {
    var h = '<div class="skq-head"><button onclick="skqBack()">' + skqBackWord() + '</button><b>' + esc(s.title) + '</b>' +
      '<span id="skq-clock">0:00</span></div>' +
      '<div class="klib-hero"><div class="k1">' + esc(s.univ) + '　' + esc(s.method) + '　' + esc(s.subject) + '　｜　' +
      (s.want.length === s.parts.length && !skq.parts.length ? '1回分・目安 ' + esc(s.minutes) + '分' :
        s.want.map(function (p) { return '〔' + esc(p) + '〕'; }).join('') + 'だけ') + '</div>' +
      (s.note ? '<div class="k1">' + esc(s.note) + '</div>' : '') +
      (s.pdf ? '<a class="skq-print" href="' + esc(s.pdf) + '" target="_blank" rel="noopener">🖨 紙で解く：印刷用PDF（問題→解答・解説）</a>' : '') + '</div>';
    s.parts.forEach(function (p) {
      h += '<div class="klib-sec"><h3>〔' + esc(p.part) + '〕' + esc(p.format) + (p.title ? '　' + esc(p.title) : '') + '</h3>';
      if (p.instruction) h += '<p style="margin:0 0 6px">' + esc(p.instruction) + '</p>';
      if (p.scene) h += '<div class="bm">（' + esc(p.scene) + '）</div>';
      if (p.lead) h += '<p style="margin:4px 0">' + skqMath(p.lead) + '</p>';
      if (p.passage) h += '<div class="skq-pass">' + skqPass(p.passage) + '</div>';
      (p.questions || []).forEach(function (q) {
        var k = String(q.no);
        h += '<div class="skq-q"><div class="st">(' + esc(q.no) + ') ' + esc(q.stem || '').replace(/〔([^〔〕()]+)〕/g, '<u>$1</u>').replace('(   )', '(　　　)') + '</div><div class="skq-ch">' +
          q.choices.map(function (c, i) {
            return '<button data-q="' + esc(k) + '" data-c="' + (i + 1) + '" class="' + (skq.ans[k] === i + 1 ? 'on' : '') +
              '" onclick="skqPick(this)"><span>' + (i + 1) + '</span>' + esc(c) + '</button>';
          }).join('') + '</div></div>';
      });
      (p.items || []).forEach(function (it) {
        h += '<div class="skq-q"><div class="st">(' + esc(it.no) + ') ' + skqMath(it.stem) + '</div><div class="skq-in">' +
          it.keys.map(function (k) {
            var key = p.part + '|' + it.no + '|' + k;
            return '<label><span class="skq-bx">' + esc(k) + '</span><input inputmode="text" autocomplete="off" data-k="' + esc(key) +
              '" value="' + esc(skq.ans[key] || '') + '" oninput="skqType(this)"></label>';
          }).join('') + '</div></div>';
      });
      h += '</div>';
    });
    if (isMa) h += '<div class="bm" style="padding:0 4px 8px">答えの書き方：枠が2つ以上つながっているところ（カキ など）は、まとめて1つの数で書きます（例：38、−20）。分数は分子と分母の枠に分かれています。</div>';
    h += '<button class="skq-grade" onclick="skqGrade()">✅ 採点する</button>';
    b.innerHTML = h;
    b.parentNode.scrollTop = 0;
    skqTick();
  };
  if (isMa) skqNeedKatex(draw); else draw();
}
function skqTick() {
  var el = document.getElementById('skq-clock');
  if (!el || !skq || skq.done) return;
  var sec = Math.floor((Date.now() - skq.t0) / 1000);
  el.textContent = Math.floor(sec / 60) + ':' + ('0' + (sec % 60)).slice(-2);
  setTimeout(skqTick, 1000);
}
function skqPick(btn) {
  if (!skq) return;
  var q = btn.getAttribute('data-q'), c = Number(btn.getAttribute('data-c'));
  skq.ans[q] = skq.ans[q] === c ? 0 : c;
  var sib = btn.parentNode.querySelectorAll('button');
  for (var i = 0; i < sib.length; i++) sib[i].className = Number(sib[i].getAttribute('data-c')) === skq.ans[q] ? 'on' : '';
}
function skqType(inp) { if (skq) skq.ans[inp.getAttribute('data-k')] = inp.value; }
function skqGrade() {
  if (!skq || skq.sending) return;
  var s = skq.set, left = 0, all = 0;
  s.parts.forEach(function (p) {
    (p.questions || []).forEach(function (q) { all++; if (!skq.ans[String(q.no)]) left++; });
    (p.items || []).forEach(function (it) { it.keys.forEach(function (k) { all++; if (!String(skq.ans[p.part + '|' + it.no + '|' + k] || '').trim()) left++; }); });
  });
  if (left && !confirm('まだ答えていないところが ' + left + ' 個あります（全部で ' + all + ' 個）。このまま採点しますか？')) return;
  skq.sending = true;
  var btn = document.querySelector('.skq-grade');
  if (btn) { btn.disabled = true; btn.textContent = '採点しています…'; }
  call('klibSokkuriGrade', { token: state.token, id: s.id, parts: skq.parts, answers: skq.ans,
                            sec: Math.round((Date.now() - skq.t0) / 1000) }, function (res) {
    skq.sending = false;
    if (!res || !res.ok) {
      if (btn) { btn.disabled = false; btn.textContent = '✅ 採点する'; }
      alert((res && res.error) || '採点できませんでした。もう一度押してください。');
      return;
    }
    skq.done = true;
    skq.result = res.result;
    var fam = skqFam(skq.rep || {});
    for (var k in skqListCache) { if (k.slice(-fam.length) === fam) delete skqListCache[k]; }   // 「これまで」を取り直す
    skqPaintResult();
  }, function () {
    skq.sending = false;
    if (btn) { btn.disabled = false; btn.textContent = '✅ 採点する'; }
    alert('通信できませんでした。答えは残っています。もう一度押してください。');
  });
}
function skqPaintResult() {
  var b = document.getElementById('klib-body');
  if (!b || !skq || !skq.result) return;
  var r = skq.result, s = skq.set, isMa = s.subject === '数学', only = skq.wrongOnly;
  var pc = r.n ? Math.round(r.ok / r.n * 100) : 0;
  var sec = Math.round((Date.now() - skq.t0) / 1000);
  var h = '<div class="skq-head"><button onclick="skqBack()">' + skqBackWord() + '</button><b>' + esc(s.title) + '　結果</b></div>' +
    '<div class="klib-hero"><div class="k1">' + esc(s.subject) + '　' + (s.want.length === s.parts.length && !skq.parts.length ? '1回分' :
      s.want.map(function (p) { return '〔' + esc(p) + '〕'; }).join('')) + '　かかった時間 ' + Math.floor(sec / 60) + '分' + (sec % 60) + '秒' +
      (s.minutes && !skq.parts.length ? '（目安 ' + esc(s.minutes) + '分）' : '') + '</div>' +
    '<div class="skq-score">' + r.ok + ' <small>/ ' + r.n + (isMa ? '（空欄）' : '問') + '　' + pc + '%</small></div>' +
    '<div class="skq-parts">' + r.parts.map(function (p) {
      return '<span>〔' + esc(p.part) + '〕' + esc(p.format) + ' <b>' + p.ok + '/' + p.n + '</b></span>';
    }).join('') + '</div>' +
    (r.saved ? '' : '<div class="k1">（この結果は記録に残していません' + (state.as ? '：先生が生徒の画面で解いたため' : '') + '）</div>') +
    (r.pub ? '<div class="k1">塾生は「まなびのテラス」の過去問タブから解くと、結果が記録に残って苦手の分析に使われます。</div>' : '') + '</div>' +
    '<div class="skq-tools"><label><input type="checkbox" ' + (only ? 'checked' : '') + ' onchange="skq.wrongOnly=this.checked;skqPaintResult()"> まちがえた問題だけ見る</label>' +
    '<button onclick="skqRetry()">↺ もう一度解く</button></div>';
  var byPart = {};
  r.items.forEach(function (x) { (byPart[x.part] = byPart[x.part] || []).push(x); });
  s.parts.forEach(function (p) {
    var xs = (byPart[p.part] || []).filter(function (x) { return !only || !x.ok; });
    if (!xs.length) return;
    h += '<div class="klib-sec"><h3>〔' + esc(p.part) + '〕' + esc(p.format) + '</h3>';
    xs.forEach(function (x) {
      h += '<div class="skq-r ' + (x.ok ? 'ok' : 'ng') + '"><div class="rh"><b>' + (x.ok ? '○' : '×') + ' (' + esc(x.no) + ')</b>' +
        (x.level ? '<span class="bm">' + '★★★'.slice(0, x.level) + '</span>' : '') +
        '<span class="bm">' + esc(x.topic || x.unit || x.cat || '') + '</span></div>';
      if (x.blanks) {
        h += '<div class="st">' + skqMath(x.stem) + '</div><div class="skq-bl">' + x.blanks.map(function (bl) {
          return '<span class="' + (bl.ok ? 'ok' : 'ng') + '"><span class="skq-bx">' + esc(bl.key) + '</span> 正解 <b>' + esc(bl.answer) + '</b>' +
            (bl.ok ? ' ○' : '　あなた ' + (bl.mine ? esc(bl.mine) : '（空欄）')) + '</span>';
        }).join('') + '</div>';
      } else {
        if (x.stem) h += '<div class="st">' + esc(x.stem).replace('(   )', '(　　　)') + '</div>';
        h += '<div class="skq-ra">正解 <b>' + x.answer + '. ' + esc(x.choices[x.answer - 1]) + '</b>' +
          (x.ok ? '' : '<br>あなた ' + (x.mine ? x.mine + '. ' + esc(x.choices[x.mine - 1]) : '（答えていない）')) + '</div>';
      }
      h += '<div class="skq-ex">' + (isMa ? skqMath(x.explain) : esc(x.explain)) + '</div>';
      if (x.why) {
        var keys = Object.keys(x.why).sort();
        if (keys.length) h += '<div class="skq-why">' + keys.map(function (k) {
          return '<div' + (Number(k) === x.mine ? ' class="me"' : '') + '><b>' + esc(k) + '</b> ' + esc(x.why[k]) +
            (Number(k) === x.mine ? '　← あなたの答え' : '') + '</div>';
        }).join('') + '</div>';
      }
      if (x.point) h += '<div class="skq-pt">💡 ' + (isMa ? skqMath(x.point) : esc(x.point)) + '</div>';
      if (x.books) h += '<div class="skq-pt">📘 ' + esc(x.books) + '</div>';
      h += '</div>';
    });
    h += '</div>';
  });
  if (only && !r.items.some(function (x) { return !x.ok; })) h += '<div class="empty"><div>まちがえた問題はありません。全問正解です！</div></div>';
  b.innerHTML = h;
  b.parentNode.scrollTop = 0;
}
function skqRetry() {
  if (!skq) return;
  skq.ans = {}; skq.done = false; skq.result = null; skq.t0 = Date.now(); skq.wrongOnly = false;
  skqPaintSolve();
}

/** 先輩たちの記録（過去問分析バンク・生徒名なし）と、受験した生徒のモデル例（KakomonForYou.gs） */
function klibSenpaiHtml(r) {
  var sp = r.senpai, md = r.models || [];
  if (!sp && !md.length) return '';
  var h = '<div class="klib-sec" style="border:2px solid #7CB342"><h3>👥 先輩たちの記録</h3>';
  if (sp) {
    h += '<p style="margin:0 0 6px">この大学のこの試験を、塾の先輩が<b>' + esc(sp.n) + '回</b>解いています' +
      (sp.years && sp.years.length ? '（' + esc(sp.years.join('・')) + '年度）' : '') +
      (sp.avg !== null && sp.avg !== undefined ? '。平均の正答率は <b>' + esc(sp.avg) + '%</b>。' : '。') + '</p>';
    if ((sp.parts || []).length) {
      h += sp.parts.map(function (p) {
        return '<div class="klib-bar"><span class="nm">' + esc(p.name) + '</span><span class="tr"><span class="fl" style="display:block;width:' +
          Math.max(2, Math.min(100, p.rate)) + '%;background:#7CB342"></span></span><span class="v">' + esc(p.rate) + '%</span></div>';
      }).join('') + '<p style="margin:4px 0 0;color:var(--sub);font-size:12px">大問ごとの正答率（先輩たちの合計）。低い大問ほど、先輩も落としたところです。</p>';
    }
    if ((sp.voices || []).length) {
      h += '<details open><summary>先輩がつまずいたところ（本人のふり返りから）</summary>' +
        sp.voices.map(function (v) { return '<div class="klib-ex">・' + esc(v) + '</div>'; }).join('') + '</details>';
    }
  }
  if (md.length) {
    h += '<div style="margin-top:8px">' + md.map(function (m) {
      return '<a class="skq-pdf" href="' + esc(m.url) + '" target="_blank" rel="noopener">📄 実際に受験した先輩の記録：' + esc(m.title) + '</a>';
    }).join('<br>') + '</div>';
  }
  return h + '</div>';
}

/** 1問ずつの難しさ（KakomonLibrary.gs :: kenkyuGet・tools/kakomon_kenkyu.py）。数はサーバのものをそのまま出す */
function klibKenkyuHtml(d, n) {
  if (!d || !(d.exams || []).length) return '';
  var P = function (s) { return esc(s); };
  var COL = { '落とせない': '#2E7D32', '差がつく': '#E65100', 'できれば取る': '#3949AB', '捨ててよい': '#78909C' };
  var h = '<div class="klib-sec"><h3>🔬 1問ずつの難しさ（どの問題で差がつくか）</h3>' +
    (d.state && d.state !== '公開' ? '<p style="color:#E65100;margin:0 0 6px">状態：' + P(d.state) + '（生徒には見えません）</p>' : '') +
    '<p style="margin:0 0 6px">' + P(d.intro) + '</p>' +
    '<div class="kq-note">⚠ ' + P(d.soten_note) + '</div>' +
    '<div class="kq-lab">' + (d.labels || []).map(function (l) {
      return '<div><span class="kq-tag" style="background:' + (COL[l.name] || '#555') + '">' + P(l.name) + '</span><b>' + l.n + '問</b>　' + P(l.note) + '</div>';
    }).join('') + '</div>';
  if ((d.up || []).length) {
    h += '<b style="display:block;margin-top:10px">ボーダーの人が合格平均まで上がるとき、増える点（1回あたり）</b>' +
      d.up.map(function (x) {
        return '<div class="klib-bar"><span class="nm">' + P(x.name) + '</span><span class="tr"><span class="fl" style="display:block;width:' +
          Math.round(x.v / d.up[0].v * 100) + '%"></span></span><span class="v">＋' + x.v.toFixed(1) + '問</span></div>';
      }).join('');
  }
  (d.trend || []).forEach(function (t, i) {
    if (!i) h += '<b style="display:block;margin-top:12px">📈 回ごとの変わり方</b><ul>';
    h += '<li>' + P(t) + '</li>';
    if (i === d.trend.length - 1) h += '</ul>';
  });
  h += '<b style="display:block;margin-top:12px">回ごとに見る（押すと1問ずつ開きます）</b>';
  d.exams.forEach(function (e) {
    var items = (d.items || []).filter(function (o) { return o.e === e.k; }), part = '';
    h += '<details class="kq-ex"><summary>' + P(e.y) + '　' + e.n + '問　' + P(e.hard) + '</summary>' +
      '<div class="kq-t"><table><tr><th></th>' + d.sou.map(function (s) { return '<th>' + P(s) + '</th>'; }).join('') + '</tr>' +
      e.parts.map(function (x) {
        return '<tr><td>〔' + P(x.part) + '〕' + x.n + '問</td>' + x.p.map(function (v) { return '<td>' + v + '</td>'; }).join('') + '</tr>';
      }).join('') +
      '<tr><th>合計</th>' + e.p.map(function (v) { return '<th>' + v + '問</th>'; }).join('') + '</tr></table></div>' +
      '<p class="kq-s">表は、その層の人が正解すると予想した問題数（素点）。</p>' +
      items.map(function (o) {
        var t = '';
        if (o.q !== part) { part = o.q; t = '<div class="kq-p">〔' + P(part) + '〕</div>'; }
        return t + '<div class="kq-i"><div><span class="kq-tag" style="background:' + (COL[o.l] || '#555') + '">' + P(o.l) + '</span><b>(' + o.n + ') ' + P(o.k) + '</b>　' + P(o.t) + '</div>' +
          '<div class="kq-b"><span class="nm">ボーダー</span><span class="tr"><i style="left:' + o.g[0] + '%;width:' + Math.max(3, o.g[1] - o.g[0]) + '%"></i></span><span class="v">' + o.g[0] + '〜' + o.g[1] + '%</span></div>' +
          '<div class="kq-s">合格平均 約' + o.p[1] + '%・あと一歩 約' + o.p[3] + '%' + (o.d ? '　｜　要る知識：' + P(o.d) : '') + (o.w ? '<br>引っかけ：' + P(o.w) : '') +
          (o.r ? '<br><b>塾生の実際：' + o.r[1] + '人中' + o.r[0] + '人が正解</b>' : '') + '</div></div>';
      }).join('') + '</details>';
  });
  h += '<details><summary>この数字の出し方と、当たり具合</summary><ul>' + (d.how || []).map(function (x) { return '<li>' + P(x) + '</li>'; }).join('') + '</ul>' +
    ((d.kai || []).length ? '<p><b>講師だけ：</b>1回分を隠して予想した結果（塾生1人の記録）<br>' + d.kai.map(function (x) {
      return P(x.exam.replace('_', ' ')) + '：予想 ' + x.pred + '%・実際 ' + x.real + '%（' + x.n + '問）';
    }).join('<br>') + '</p>' : '') + '</details>';
  return h + '</div>';
}

/** レポート1つを描く（中身はサーバが渡した JSON をそのまま出すだけ。数え直さない） */
function klibHtml(r) {
  var h = '', P = function (s) { return esc(s); };
  var sec = function (title, body) { return '<div class="klib-sec"><h3>' + title + '</h3>' + body + '</div>'; };
  var stars = function (v) { return v ? '★' + (Math.round(v * 10) / 10).toFixed(1) : ''; };
  h += '<div class="klib-hero"><div class="k1">' + P(r.univ) + '　' + P(r.method) + '　' + P(r.subject) + '　｜　' +
       P(r.n) + '回分（' + P((r.years || []).join('・')) + '年度）を分析</div>' +
       '<div class="k2">' + P(r.headline) + '</div>' +
       (r.state && r.state !== '公開' ? '<div class="k1" style="color:#E65100">状態：' + P(r.state) + '（生徒には見えません）</div>' : '') +
       (r.memo ? '<div class="k1">📝 ' + P(r.memo) + '</div>' : '') + '</div>';
  h += '<div class="klib-sec skq-box" id="skq-box"></div>';   // そっくり問題（届いたら skqBox が埋める。無ければ空のまま隠れる）
  h += klibSenpaiHtml(r);   // 先輩たちの記録（ログインした画面だけ。ライブラリの公開のレポートには入っていない）

  if ((r.overview || []).length) {
    h += sec('🧭 全体像', '<ul>' + r.overview.map(function (x) { return '<li>' + P(x) + '</li>'; }).join('') + '</ul>');
  }

  // 大問の構成
  var bn = r.blockNotes || {};
  h += sec('🧩 大問の構成と解き方', (r.blocks || []).map(function (b) {
    var meta = [];
    if (b.q) meta.push(b.q + '問');
    if (b.qr) meta.push(b.qr[0] === b.qr[1] ? b.qr[0] + '問' : b.qr[0] + '〜' + b.qr[1] + '問');
    if (b.blanks) meta.push('空欄 ' + b.blanks[0] + '〜' + b.blanks[1] + '個');
    if (b.words) meta.push('約' + b.words[0] + '〜' + b.words[1] + '語（平均' + b.words[2] + '）');
    if (b.lv) meta.push('難しさ ' + stars(b.lv));
    if (b.seen && r.n && b.seen < r.n) meta.push(b.seen + '回分のデータ');
    var kinds = (b.kinds || []).length
      ? '<div class="bm">設問の型：' + b.kinds.map(function (c) { return P(c.name) + '（' + c.n + '問）'; }).join('、') + '</div>' : '';
    var cats = (b.cats || []).length
      ? '<div class="bm">よく出る分野：' + b.cats.map(function (c) { return P(c.name) + '（' + c.exams + '回）'; }).join('、') + '</div>' : '';
    return '<div class="klib-blk"><div class="bh"><b>〔' + P(b.part) + '〕' + P(b.format) + '</b><span class="bm">' + P(meta.join('・')) + '</span></div>' +
      cats + kinds + (bn[b.part] ? '<div class="bn">' + P(bn[b.part]) + '</div>' : '') + '</div>';
  }).join('') + (r.blanks ? '<div class="bm" style="margin-top:6px">1回あたりの空欄は ' + r.blanks[0] + '〜' + r.blanks[1] + '個（平均' + r.blanks[2] + '個）。</div>' : ''));

  // 難しさ
  var lv = r.level || {}, tot = (lv['1'] || 0) + (lv['2'] || 0) + (lv['3'] || 0);
  if (tot) {
    var pc = function (k) { return Math.round((lv[k] || 0) / tot * 100); };
    h += sec('📊 難しさ（' + tot + (r.subject === '数学' ? '設問' : '問') + '）',
      '<div class="klib-lv">' +
        '<div style="width:' + pc('1') + '%;background:#43A047">★1 ' + pc('1') + '%</div>' +
        '<div style="width:' + pc('2') + '%;background:#FB8C00">★2 ' + pc('2') + '%</div>' +
        '<div style="width:' + pc('3') + '%;background:#E53935">★3 ' + pc('3') + '%</div></div>' +
      '<p style="margin:6px 0 0">★1＝教科書の基本、★2＝標準（入試でよく見る形）、★3＝差がつく問題。</p>' +
      (r.answers ? '<p style="margin:2px 0 0;color:var(--sub);font-size:12px">正解の番号の回数：' +
        ['1', '2', '3', '4'].map(function (k) { return k + '番 ' + (r.answers[k] || 0) + '回'; }).join('・') + '</p>' : ''));
  }

  h += klibKenkyuHtml(r.kenkyu, r.n);   // 1問ずつの難しさ（ログインした画面だけ）

  // よく出る論点
  if ((r.freq || []).length) {
    var mx = Math.max.apply(null, r.freq.map(function (f) { return f.n; }));
    h += sec('🎯 ' + P(r.freqTitle), r.freq.map(function (f) {
      return '<div class="klib-bar"><span class="nm">' + P(f.name) + '</span><span class="tr"><span class="fl" style="display:block;width:' +
        Math.round(f.n / mx * 100) + '%"></span></span><span class="v">' + f.n + '問・' + f.exams + '回</span></div>';
    }).join('') +
      (r.freqNote ? '<p style="margin:8px 0 0">' + P(r.freqNote) + '</p>' : '') +
      '<details><summary>論点の中身をぜんぶ見る</summary>' + r.freq.map(function (f) {
        return '<div class="klib-ex"><b>' + P(f.name) + '</b>：' + f.ex.map(P).join(' ／ ') + '</div>';
      }).join('') + '</details>');
  }
  // 語彙・熟語の設問がターゲットのどの単語帳で取れるか（2026-12-17・塾長）
  if (r.vocab) {
    var vbar = function (c) {
      return c.steps.map(function (x) {
        var pct = c.n ? Math.round(x.n / c.n * 100) : 0;
        return '<div class="klib-bar"><span class="nm">' + P(x.name) + '</span><span class="tr"><span class="fl" style="display:block;width:' +
          pct + '%"></span></span><span class="v">' + pct + '%（' + x.n + '/' + c.n + '）</span></div>';
      }).join('');
    };
    h += sec('📘 語彙・熟語の設問は、どの単語帳まで仕上げれば取れるか',
      (r.vocab.aloneW ? '<p style="margin:0 0 6px">単語・熟語の意味を問う設問の「下線の語」と「正解」が、その1冊に載っているかを1冊ずつ数えた（中学の基本語は除く。1400と1900の両方に載っている語は両方に数える）。</p>' +
        '<b>単語：1冊だけやったとき（' + r.vocab.aloneW.n + '語）</b>' + vbar({ n: r.vocab.aloneW.n, steps: r.vocab.aloneW.books }) +
        '<b style="display:block;margin-top:8px">熟語：1冊だけやったとき（' + r.vocab.aloneP.n + '個）</b>' + vbar({ n: r.vocab.aloneP.n, steps: r.vocab.aloneP.books }) : '') +
      '<p style="margin:10px 0 6px">1400から順に足していったとき、何%の語をカバーできるか。</p>' +
      '<b>単語（' + r.vocab.words.n + '語）</b>' + vbar(r.vocab.words) +
      '<b style="display:block;margin-top:8px">熟語（' + r.vocab.phrases.n + '個）</b>' + vbar(r.vocab.phrases) +
      (r.vocabNote ? '<p style="margin:8px 0 0">' + P(r.vocabNote) + '</p>' : '') +
      '<details><summary>設問ごとに見る（語 → 単語帳と番号）</summary>' + r.vocab.items.map(function (it) {
        return '<div class="klib-ex">' + P(it.y) + '〔' + P(it.part) + '〕(' + P(it.no) + ') ' + it.ws.map(function (x) {
          return '<b>' + P(x.w) + '</b> → ' + P(x.b);
        }).join(' ／ ') + '</div>';
      }).join('') + '</details>');
  }
  (r.sub || []).forEach(function (s) {
    var m2 = Math.max.apply(null, s.items.map(function (x) { return x.n; }).concat([1]));
    h += sec('🔎 ' + P(s.title), s.items.map(function (x) {
      return '<div class="klib-bar"><span class="nm">' + P(x.name) + '</span><span class="tr"><span class="fl" style="display:block;width:' +
        Math.round(x.n / m2 * 100) + '%"></span></span><span class="v">' + x.n + '問</span></div>';
    }).join(''));
  });

  if ((r.themes || []).length) {
    h += sec('📰 長文・会話文のテーマ',
      (r.themeNote ? '<p style="margin:0 0 6px">' + P(r.themeNote) + '</p>' : '') +
      '<details><summary>年ごとのテーマを見る</summary>' + r.themes.map(function (t) {
        return '<div class="klib-ex">' + P(t.y) + '〔' + P(t.part) + '〕' + P(t.t) + '</div>';
      }).join('') + '</details>');
  }

  if ((r.hard || []).length) {
    h += sec('🔥 差がつく問題（★3）' + r.hard.length + (r.subject === '数学' ? '設問' : '問'),
      (r.hardNote ? '<p style="margin:0 0 6px">' + P(r.hardNote) + '</p>' : '') +
      '<details><summary>★3の問題の論点をぜんぶ見る</summary>' + r.hard.map(function (x) {
        return '<div class="klib-ex">' + P(x.y) + '〔' + P(x.part) + '〕(' + P(x.no) + ') ' + P(x.t) + '</div>';
      }).join('') + '</details>');
  }

  (r.sections || []).forEach(function (s) { h += sec('✍️ ' + P(s.h), '<p style="margin:0">' + P(s.body) + '</p>'); });

  if ((r.plan || []).length) {
    h += sec('🗓 本番までの使い方', '<ol>' + r.plan.map(function (x) { return '<li>' + P(x) + '</li>'; }).join('') + '</ol>');
  }

  if ((r.rows || []).length) {
    h += sec('📅 年ごとの一覧', '<details><summary>' + r.rows.length + '回分を見る</summary>' + r.rows.map(function (x) {
      return '<div class="klib-row"><b>' + P(x.y) + '</b>' + (x.blanks ? '　空欄' + x.blanks + '個' : '') + '<br>' +
        (x.cells || []).map(function (c) {
          var t = '〔' + P(c.part) + '〕';
          if (c.title) t += P(c.title);
          else t += c.q + '問' + (c.w ? '・' + c.w + '語' : '');
          if (c.cats) t += '（' + c.cats.map(P).join('・') + '）';
          if (c.theme) t += '：' + P(c.theme);
          if (c.lv) t += ' ' + stars(c.lv);
          return t;
        }).join('<br>') + (x.note ? '<br><span style="color:var(--sub)">※ ' + P(x.note) + '</span>' : '') + '</div>';
    }).join('') + '</details>');
  }

  if (r.sources) h += '<div class="klib-src">出典：' + P(r.sources) + '（' + P(r.made) + ' 作成）</div>';
  return h;
}
