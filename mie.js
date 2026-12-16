// 三重県公立高校入試（前期選抜・後期選抜）の過去問タブ。index.html の switchTab('mie') が初めて開いたときに読む。
//
// 中身は mie/data.js（tools/mie/build.py が作る）と mie/img/*.png（大問ごとに切り抜いた画像）。
//   PDF（問題・解答・解答用紙・リスニング台本・音源）は塾のドライブ（リンクを知っている人が閲覧）を開く。誰でも見られる。
//   解説動画のうち限定公開のもの（オプション）は、このファイルにはIDを入れていない。
//   解説動画タブでログインした人だけ、サーバ（action=videos）から受け取って大問に当てる。
// 「単元」は kakomon-enshu の大問単元（塾長の言葉）。細かいタグは問題文から機械が拾った目安。
// 印刷用の PDF はブラウザの中で組む（ポラリスと同じ作り）。
(function () {
  'use strict';
  const BASE = 'mie/img/';
  const LS = 'mie.v1';
  const SUBJ = ['国語', '数学', '英語', '理科', '社会'];
  const COLOR = { 国語: '#C62828', 数学: '#1565C0', 英語: '#D81B60', 理科: '#2E7D32', 社会: '#6D4C41' };
  const st = { view: 'year', sel: '', subj: '', year: '', unit: '', tag: '', q: '', pick: [], open: {}, pdf: null, rnd: { n: 5 } };
  let optVideos = null;   // ログインした人の限定公開の動画（サーバから）

  const D = () => window.MIE_DATA || { exams: [] };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const drive = id => 'https://drive.google.com/file/d/' + id + '/view';
  const key = (e, d) => e.sel + e.year + e.subj + '-' + d.no;
  const exName = e => e.wa + '（' + e.year + '）' + e.sel + '選抜 ' + e.subj;
  function load() { try { const v = JSON.parse(localStorage.getItem(LS) || '{}'); if (v.pick) st.pick = v.pick; } catch (e) {} }
  function save() { try { localStorage.setItem(LS, JSON.stringify({ pick: st.pick })); } catch (e) {} }

  function entries() {
    const out = [];
    const q = String(st.q || '').normalize('NFKC').trim();
    D().exams.forEach(e => {
      if (st.sel && e.sel !== st.sel) return;
      if (st.subj && e.subj !== st.subj) return;
      if (st.year && String(e.year) !== st.year) return;
      e.dai.forEach(d => {
        if (st.unit && d.unit !== st.unit) return;
        if (st.tag && d.tags.indexOf(st.tag) < 0) return;
        if (q && (d.unit + d.tags.join('') + d.v.map(v => v.t).join('')).indexOf(q) < 0) return;
        out.push({ e, d });
      });
    });
    return out;
  }
  function find(k) {
    for (const e of D().exams) for (const d of e.dai) if (key(e, d) === k) return { e, d };
    return null;
  }

  // ---------- 動画（限定公開はログインした人だけ）----------
  function vidsFor(e, d) {
    const out = d.v.map(v => ({ id: v.id, t: v.t, open: true }));
    if (optVideos) {
      optVideos.forEach(v => {
        if (v.kind !== '過去問' || String(v.year) !== String(e.year) || v.subject !== e.subj || String(v.daimon) !== String(d.no)) return;
        if (v.title.indexOf(e.sel + '選抜') < 0) return;
        if (!out.some(x => x.id === v.id)) out.push({ id: v.id, t: (v.title.match(/大問\s*[0-9０-９]+\s*[：:・　 ]?\s*(.*)$/) || [, v.title])[1], open: false });
      });
    }
    return out;
  }
  async function loadOpt() {
    if (optVideos || typeof _vdToken !== 'function' || !_vdToken()) return;
    try {
      const data = await _vdPost({ action: 'videos', token: _vdToken() });
      if (data.auth && data.auth.ok) { optVideos = data.option || []; renderList(); }
    } catch (e) {}
  }

  // ---------- 画面 ----------
  function css() {
    if (document.getElementById('mie-css')) return;
    const s = document.createElement('style');
    s.id = 'mie-css';
    s.textContent = `
#mie-root{overflow-anchor:none;max-width:980px;margin:0 auto;padding:16px 16px 60px}
.mie-head{background:#fff;border-radius:12px;box-shadow:0 2px 8px rgba(0,0,0,.08);padding:14px 16px;margin-bottom:12px}
.mie-head h2{font-size:1.1rem;color:#00695c;margin-bottom:4px}
.mie-head p{font-size:.82rem;color:#4a5568;line-height:1.6}
.mie-row{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin-top:9px}
.mie-lab{font-size:.75rem;color:#718096;min-width:3.5em}
.mie-chip{border:1px solid #cbd5e0;background:#fff;border-radius:16px;padding:5px 12px;font-size:.82rem;cursor:pointer;font-family:inherit;color:#2d3748}
.mie-chip.on{background:#00695c;border-color:#00695c;color:#fff}
.mie-chip small{opacity:.75;margin-left:3px}
.mie-search{flex:1;min-width:160px;border:1px solid #cbd5e0;border-radius:8px;padding:7px 10px;font-size:.88rem;font-family:inherit}
.mie-bar{position:sticky;top:calc(var(--header-h,64px) + var(--tab-h,48px) + 2px);z-index:20;background:#f0f4f8;padding:6px 0;display:flex;flex-wrap:wrap;gap:6px;align-items:center}
.mie-btn{border:none;border-radius:8px;padding:8px 12px;font-size:.84rem;cursor:pointer;font-family:inherit;background:#00695c;color:#fff;font-weight:600}
.mie-btn.sub{background:#fff;color:#00695c;border:1px solid #80cbc4}
.mie-btn:disabled{opacity:.45;cursor:default}
.mie-card{background:#fff;border-radius:12px;box-shadow:0 2px 8px rgba(0,0,0,.08);margin-bottom:12px;padding:12px 14px}
.mie-ttl{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.mie-sj{font-size:.75rem;font-weight:700;border-radius:6px;padding:2px 8px;color:#fff}
.mie-unit{font-size:.78rem;font-weight:700;color:#00695c;background:#e0f2f1;border-radius:6px;padding:2px 8px;border:none;cursor:pointer;font-family:inherit}
.mie-tag{font-size:.72rem;color:#4a5568;background:#edf2f7;border-radius:6px;padding:1px 7px;border:none;cursor:pointer;font-family:inherit}
.mie-files{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
.mie-files a{font-size:.8rem;text-decoration:none;border:1px solid #cbd5e0;border-radius:8px;padding:5px 10px;color:#2d3748;background:#f7fafc}
.mie-files a.q{background:#e0f2f1;border-color:#80cbc4;color:#00695c;font-weight:700}
.mie-avg{font-size:.78rem;color:#4a5568;margin-top:6px}
.mie-dai{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
.mie-dbtn{border:1px solid #cbd5e0;background:#fff;border-radius:8px;padding:5px 9px;font-size:.78rem;cursor:pointer;font-family:inherit;text-align:left;color:#2d3748}
.mie-dbtn b{color:#00695c;margin-right:4px}
.mie-img{width:100%;border:1px solid #e2e8f0;border-radius:6px;margin-top:8px;background:#fff}
.mie-img.tate{max-height:80vh;object-fit:contain}
.mie-vids{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px;align-items:center}
.mie-vids a{font-size:.8rem;text-decoration:none;border-radius:8px;padding:5px 10px;background:#c62828;color:#fff}
.mie-lock{font-size:.78rem;color:#718096}
.mie-pick{display:flex;align-items:center;gap:4px;font-size:.8rem;color:#4a5568;margin-left:auto;cursor:pointer}
.mie-note{font-size:.76rem;color:#718096;line-height:1.6}
.mie-pdf{background:#e0f2f1;border:1px solid #80cbc4;border-radius:10px;padding:10px 12px;margin:10px 0;font-size:.86rem}
.mie-pdf a{display:inline-block;margin:6px 8px 0 0;background:#00695c;color:#fff;border-radius:8px;padding:6px 12px;text-decoration:none;font-weight:600}
.mie-prog{height:6px;background:#b2dfdb;border-radius:4px;margin-top:6px;overflow:hidden}.mie-prog i{display:block;height:100%;background:#00695c}
.mie-ratio a{font-size:.78rem;margin-right:8px}
`;
    document.head.appendChild(s);
  }

  function chips(lab, k, vals, counts) {
    return '<div class="mie-row"><span class="mie-lab">' + lab + '</span>' +
      [''].concat(vals).map(v => '<button class="mie-chip' + (st[k] === v ? ' on' : '') + '" data-mie="f" data-k="' + k + '" data-v="' + esc(v) + '">' +
        (v || 'すべて') + (v && counts && counts[v] ? '<small>' + counts[v] + '</small>' : '') + '</button>').join('') + '</div>';
  }
  function renderTop() {
    const root = document.getElementById('mie-top');
    if (!root) return;
    const ex = D().exams;
    const years = [...new Set(ex.map(e => String(e.year)))].sort().reverse();
    let h = '<div class="mie-head"><h2>🏫 三重県公立高校入試 過去問（前期選抜・後期選抜）</h2>' +
      '<p>平成30年度〜令和8年度の問題・解答・解答用紙・リスニング音源をそのまま開けます。大問ごとに切り抜いてあり、' +
      '「単元」（例：理科の火山・地震・地層）や細かいタグ（例：光・地震）で集めて、印刷用の問題セットを作れます。' +
      '解説動画は🎬 解説動画タブでログインした人に表示されます。</p>' +
      '<div class="mie-row"><span class="mie-lab">見かた</span>' +
      '<button class="mie-chip' + (st.view === 'year' ? ' on' : '') + '" data-mie="view" data-v="year">年度ごと</button>' +
      '<button class="mie-chip' + (st.view === 'dai' ? ' on' : '') + '" data-mie="view" data-v="dai">大問ごと（単元で集める）</button></div>' +
      chips('選抜', 'sel', ['後期', '前期']) + chips('教科', 'subj', SUBJ) + chips('年度', 'year', years);
    if (st.subj) {
      const cu = {}, ct = {};
      ex.forEach(e => { if (e.subj !== st.subj || (st.sel && e.sel !== st.sel)) return; e.dai.forEach(d => { if (d.unit) cu[d.unit] = (cu[d.unit] || 0) + 1; d.tags.forEach(t => ct[t] = (ct[t] || 0) + 1); }); });
      h += chips('単元', 'unit', Object.keys(cu).sort((a, b) => cu[b] - cu[a]), cu);
      const tg = (D().tags[st.subj] || []).filter(t => ct[t]);
      if (tg.length) h += chips('タグ', 'tag', tg, ct);
    } else h += '<div class="mie-row"><span class="mie-note">教科を選ぶと「単元」「タグ」で絞りこめます。</span></div>';
    h += '<div class="mie-row"><input class="mie-search" id="mie-q" placeholder="ことばでさがす（例：地震・証明・リスニング）" value="' + esc(st.q) + '"></div></div>';
    h += '<div class="mie-bar" id="mie-bar"></div><div id="mie-extra"></div>';
    root.innerHTML = h;
    const qi = document.getElementById('mie-q');
    qi.addEventListener('input', () => { st.q = qi.value; if (st.view !== 'dai' && st.q) st.view = 'dai'; renderList(); renderBar(); });
  }
  function renderBar() {
    const b = document.getElementById('mie-bar');
    if (!b) return;
    const n = entries().length;
    b.innerHTML = '<button class="mie-btn" data-mie="pdfPick"' + (st.pick.length ? '' : ' disabled') + '>🖨 えらんだ大問の印刷用PDF（' + st.pick.length + '）</button>' +
      '<button class="mie-btn sub" data-mie="pdfAll"' + (n && n <= 40 ? '' : ' disabled') + '>🖨 表示中の大問をぜんぶ（' + n + '）</button>' +
      '<button class="mie-btn sub" data-mie="rnd">🎲 ランダムに' + st.rnd.n + '題</button>' +
      (st.pick.length ? '<button class="mie-btn sub" data-mie="clear">選択をはずす</button>' : '');
  }

  function files(e) {
    const icon = { 問題: '📄', 別紙: '📄', 解答: '✅', 解答用紙: '📝', リスニング台本: '📜', リスニング音源: '🎧' };
    return '<div class="mie-files">' + e.files.map(f => '<a target="_blank" rel="noopener" class="' + (f.k === '問題' ? 'q' : '') + '" href="' + drive(f.id) + '">' +
      icon[f.k] + ' ' + esc(f.k === '解答' ? '解答・採点基準' : f.k) + '</a>').join('') + '</div>';
  }
  function avgLine(e) {
    if (e.avg == null) return '';
    const src = D().avgSrc[String(e.year)];
    return '<div class="mie-avg">📊 合格者の平均点 <b>' + e.avg + '点</b>／50点（全日制・後期選抜。<a href="' + src + '" target="_blank" rel="noopener">三重県教育委員会</a>）</div>';
  }
  function daiCard(e, d, full) {
    const k = key(e, d), vids = vidsFor(e, d);
    const nLock = optVideos ? 0 : d.vo;
    let h = '<div class="mie-card" id="mie-' + esc(k) + '"><div class="mie-ttl">' +
      '<span class="mie-sj" style="background:' + COLOR[e.subj] + '">' + esc(e.subj) + '</span>' +
      '<b style="font-size:.9rem">' + esc(e.wa + ' ' + e.sel + '選抜') + '　大問' + d.no + '</b>' +
      (d.pts ? '<span class="mie-note">（' + d.pts + '点）</span>' : '') +
      (d.unit ? '<button class="mie-unit" data-mie="unit" data-s="' + esc(e.subj) + '" data-v="' + esc(d.unit) + '">' + esc(d.unit) + '</button>' : '') +
      d.tags.map(t => '<button class="mie-tag" data-mie="tag" data-s="' + esc(e.subj) + '" data-v="' + esc(t) + '">#' + esc(t) + '</button>').join('') +
      '<label class="mie-pick"><input type="checkbox" data-mie="pick" data-v="' + esc(k) + '"' + (st.pick.indexOf(k) >= 0 ? ' checked' : '') + '>印刷に入れる</label></div>';
    if (full || st.open[k]) h += '<img class="mie-img' + (e.subj === '国語' ? ' tate' : '') + '" loading="lazy" src="' + BASE + d.img + '" width="' + d.wh[0] + '" height="' + d.wh[1] + '" alt="大問' + d.no + '">';
    else h += '<button class="mie-btn sub" style="margin-top:8px" data-mie="open" data-v="' + esc(k) + '">問題を見る</button>';
    const ans = e.files.find(f => f.k === '解答');
    h += '<div class="mie-vids">' + (ans ? '<a style="background:#00695c" target="_blank" rel="noopener" href="' + drive(ans.id) + '">✅ 解答（' + esc(exName(e)) + '）</a>' : '') +
      vids.map(v => '<a target="_blank" rel="noopener" href="https://www.youtube.com/watch?v=' + v.id + '">▶ 解説動画' + (v.t ? '：' + esc(v.t) : '') + '</a>').join('') +
      (nLock ? '<span class="mie-lock">🔒 解説動画 ' + nLock + '本（🎬 解説動画タブでログインすると見られます）</span>' : '') + '</div></div>';
    return h;
  }
  function renderList() {
    const box = document.getElementById('mie-list');
    if (!box) return;
    let h = '';
    if (st.view === 'year' && !st.unit && !st.tag && !st.q) {
      const byYear = {};
      D().exams.forEach(e => {
        if (st.sel && e.sel !== st.sel) return; if (st.subj && e.subj !== st.subj) return; if (st.year && String(e.year) !== st.year) return;
        (byYear[e.year + e.sel] = byYear[e.year + e.sel] || []).push(e);
      });
      Object.keys(byYear).sort((a, b) => b.slice(0, 4).localeCompare(a.slice(0, 4)) || (a.slice(4) === '後期' ? -1 : 1)).forEach(k => {
        const es = byYear[k], e0 = es[0];
        const rt = (D().ratio[e0.sel + e0.year] || []);
        h += '<h3 style="margin:18px 2px 8px;color:#00695c;font-size:1rem;border-left:5px solid #00695c;padding-left:8px">' + esc(e0.wa + '（' + e0.year + '年度）' + e0.sel + '選抜') +
          (rt.length ? '　<span class="mie-ratio">' + rt.map(r => '<a target="_blank" rel="noopener" href="' + drive(r.id) + '">📈 ' + esc(r.k) + '</a>').join('') + '</span>' : '') + '</h3>';
        es.forEach(e => {
          h += '<div class="mie-card"><div class="mie-ttl"><span class="mie-sj" style="background:' + COLOR[e.subj] + '">' + esc(e.subj) + '</span><b>' + esc(exName(e)) + '</b></div>' +
            files(e) + avgLine(e) + '<div class="mie-dai">' + e.dai.map(d => '<button class="mie-dbtn" data-mie="goDai" data-v="' + esc(key(e, d)) + '"><b>大問' + d.no + '</b>' + esc(d.unit || '') + '</button>').join('') + '</div></div>';
        });
      });
      if (!h) h = '<p class="mie-note" style="text-align:center;padding:30px">あてはまる試験がありません。</p>';
    } else {
      const es = entries();
      h = '<p class="mie-note" style="margin:6px 2px">' + es.length + '題' + (es.length > 60 ? '（多いので、教科・単元・年度でしぼると見やすくなります）' : '') + '</p>' +
        es.slice(0, 120).map(x => daiCard(x.e, x.d, es.length <= 12)).join('');
    }
    box.innerHTML = h;
    renderBar();
  }

  // ---------- 印刷用 PDF ----------
  function loadImg(src) { return new Promise((res, rej) => { const im = new Image(); im.onload = () => res(im); im.onerror = () => rej(new Error('画像を読めません：' + src)); im.src = src; }); }
  function showPdf() {
    const ex = document.getElementById('mie-extra'); if (!ex) return;
    const p = st.pdf; let html = '';
    if (p && p.busy) html = '<div class="mie-pdf">PDFを作っています…<div class="mie-prog"><i style="width:' + Math.round(p.pct * 100) + '%"></i></div></div>';
    else if (p && p.err) html = '<div class="mie-pdf" style="background:#ffebee;border-color:#ef9a9a">PDFを作れませんでした：' + esc(p.err) + '</div>';
    else if (p) html = '<div class="mie-pdf">✅ ' + esc(p.label) + '（' + p.pages + 'ページ）ができました。<br><a href="' + p.url + '" target="_blank" rel="noopener">開く・印刷する</a><a href="' + p.url + '" download="' + esc(p.name) + '">保存する</a>' +
      '<div class="mie-note" style="margin-top:6px">解答は各試験の「✅ 解答」（県の採点基準のPDF）で確かめてください。</div></div>';
    ex.innerHTML = html;
  }
  const FONT = '"Noto Sans JP", "Hiragino Sans", "Yu Gothic", sans-serif';
  async function buildPdf(list, title) {
    const PW = 1654, PH = 2339, M = 90, CW = PW - M * 2, PTW = 595.28, PTH = 841.89;
    st.pdf = { busy: true, pct: 0 }; showPdf();
    try {
      if (typeof ensurePdfLib === 'function') await ensurePdfLib();
      const pages = []; let cv, ctx, y;
      const newPage = () => { cv = document.createElement('canvas'); cv.width = PW; cv.height = PH; ctx = cv.getContext('2d'); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, PW, PH); pages.push(cv); y = M; };
      for (let i = 0; i < list.length; i++) {
        st.pdf.pct = i / list.length; showPdf();
        const { e, d } = list[i];
        const im = await loadImg(BASE + d.img);
        newPage();   // 大問ごとに新しいページから（解くときに前の大問が目に入らないように）
        ctx.fillStyle = '#004d40'; ctx.font = 'bold 34px ' + FONT;
        ctx.fillText('【' + (i + 1) + '】 ' + exName(e) + '　大問' + d.no + (d.unit ? '　〔' + d.unit + '〕' : ''), M, y + 34);
        y += 60;
        let sc = Math.min(CW / im.width, (PH - M - y) / im.height);
        if (e.subj !== '国語') sc = Math.min(CW / im.width, 1.9);
        let w = Math.round(im.width * sc), h = Math.round(im.height * sc);
        if (e.subj === '国語' || h <= PH - M - y) { ctx.drawImage(im, M + (CW - w) / 2 * (e.subj === '国語' ? 1 : 0), y, w, h); continue; }
        // 縦に長い大問はページをまたいで切る（白い行で）
        const off = document.createElement('canvas'); off.width = w; off.height = h;
        const oc = off.getContext('2d'); oc.fillStyle = '#fff'; oc.fillRect(0, 0, w, h); oc.drawImage(im, 0, 0, w, h);
        const data = oc.getImageData(0, 0, w, h).data;
        const white = yy => { const r = yy * w * 4; for (let x = 0; x < w; x += 3) if (data[r + x * 4] < 200) return false; return true; };
        let sy = 0;
        while (sy < h) {
          const room = PH - M - y; let take = Math.min(room, h - sy);
          if (take < h - sy) { for (let yy = sy + room; yy > sy + room - 300 && yy > sy + 60; yy--) if (white(yy)) { take = yy - sy; break; } }
          ctx.drawImage(off, 0, sy, w, take, M, y, w, take);
          sy += take; if (sy < h) newPage();
        }
      }
      pages.forEach((c, i) => {
        const g = c.getContext('2d'); g.fillStyle = '#90a4ae'; g.font = '22px ' + FONT;
        g.fillText((i + 1) + ' / ' + pages.length, M, PH - 40);
        const s = '三重県公立高等学校入学者選抜 学力検査問題より・このはライブラリ';
        g.fillText(s, PW - M - g.measureText(s).width, PH - 40);
      });
      const pdf = await PDFLib.PDFDocument.create();
      for (let i = 0; i < pages.length; i++) {
        st.pdf.pct = 0.9 + 0.1 * i / pages.length; showPdf();
        const png = await pdf.embedPng(pages[i].toDataURL('image/png'));
        pdf.addPage([PTW, PTH]).drawImage(png, { x: 0, y: 0, width: PTW, height: PTH });
      }
      pdf.setTitle(title);
      const url = URL.createObjectURL(new Blob([await pdf.save()], { type: 'application/pdf' }));
      const dd = new Date();
      st.pdf = { url, name: '三重公立入試_' + title.replace(/[\s/]/g, '') + '_' + (dd.getMonth() + 1) + dd.getDate() + '.pdf', label: title, pages: pages.length };
    } catch (err) { st.pdf = { err: (err && err.message) || String(err) }; }
    showPdf();
  }

  // ---------- 操作 ----------
  document.addEventListener('click', ev => {
    const t = ev.target.closest('[data-mie]');
    const root = document.getElementById('mie-root');
    if (!t || !root || !root.contains(t)) return;
    const a = t.getAttribute('data-mie'), v = t.getAttribute('data-v');
    if (a === 'f') {
      const k = t.getAttribute('data-k'); st[k] = v;
      if (k === 'subj') { st.unit = ''; st.tag = ''; }
      if ((k === 'unit' || k === 'tag') && v) st.view = 'dai';
      renderTop(); renderList();
    } else if (a === 'view') { st.view = v; renderTop(); renderList(); }
    else if (a === 'unit' || a === 'tag') { st.subj = t.getAttribute('data-s'); st.unit = a === 'unit' ? v : ''; st.tag = a === 'tag' ? v : ''; st.view = 'dai'; renderTop(); renderList(); window.scrollTo({ top: root.offsetTop - 80 }); }
    else if (a === 'open') { st.open[v] = 1; renderList(); }
    else if (a === 'goDai') {
      const x = find(v); if (!x) return;
      st.subj = x.e.subj; st.year = String(x.e.year); st.sel = x.e.sel; st.unit = ''; st.tag = ''; st.view = 'dai'; st.open[v] = 1;
      renderTop(); renderList();
      const el = document.getElementById('mie-' + v); if (el) el.scrollIntoView({ block: 'start' });
    } else if (a === 'pick') {
      const i = st.pick.indexOf(v); if (t.checked && i < 0) st.pick.push(v); if (!t.checked && i >= 0) st.pick.splice(i, 1);
      save(); renderBar();
    } else if (a === 'clear') { st.pick = []; save(); renderList(); }
    else if (a === 'pdfPick') { const l = st.pick.map(find).filter(Boolean); if (l.length) buildPdf(l, 'えらんだ大問（' + l.length + '題）'); }
    else if (a === 'pdfAll') { const l = entries(); if (l.length) buildPdf(l, [st.subj, st.unit || st.tag, st.year && st.year + '年度'].filter(Boolean).join(' ') + '（' + l.length + '題）'); }
    else if (a === 'rnd') {
      const l = entries().slice();
      for (let i = l.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [l[i], l[j]] = [l[j], l[i]]; }
      const pick = l.slice(0, st.rnd.n);
      if (pick.length) buildPdf(pick, 'ランダム' + pick.length + '題 ' + [st.subj, st.unit || st.tag].filter(Boolean).join(' '));
    }
  });

  window.MieApp = {
    mount() {
      css(); load();
      const root = document.getElementById('mie-root');
      root.innerHTML = '<div id="mie-top"></div><div id="mie-list"></div>';
      renderTop(); renderList(); loadOpt();
    }
  };
})();
