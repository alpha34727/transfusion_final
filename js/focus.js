/* ===== 「考前重點」檢視 =====
   資料：focus-data.js 的 FOCUS。語法：**粗體**、==老師強調==、[[節點id|文字]]、換行 \n */
const fEsc = s => String(s).replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
/* 科目設定全部來自 site.js 的 SITE.focus */
const F_CFG = SITE.focus || {};
const F_GROUPS = F_CFG.groups || [];
const F_EN = F_CFG.en || {};
const F_TLEN = F_CFG.tlen || [];
/* 中文專有名詞 → 附英文（同一區塊內每個詞只在第一次出現時附上；已經有英文緊接在後的不重複） */
const F_GLOSS = (F_CFG.gloss || []).slice().sort((a, b) => b[0].length - a[0].length);
const F_GMAP = Object.fromEntries(F_GLOSS);
const F_GRE = F_GLOSS.length ? new RegExp(F_GLOSS.map(g => g[0].replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|"), "g") : null;
function fGloss(html, seen) {
  if (!seen || !F_GRE) return html;
  return html.split(/(<[^>]+>)/).map((seg, i) => i % 2 ? seg : seg.replace(F_GRE, (m, off, str) => {
    if (seen.has(m)) return m;
    seen.add(m);
    if (/^\s*[（(][A-Za-z]/.test(str.slice(off + m.length, off + m.length + 3))) return m;
    return m + '<span class="en">(' + F_GMAP[m] + ")</span>";
  })).join("");
}
function fFmt(s, seen) {
  return fGloss(fEsc(s)
    .replace(/\[\[([\w-]+)\|([^\]]+)\]\]/g, '<a class="xl" data-go="$1" href="#$1">$2</a>')
    .replace(/~~([\d,]+)\|(.+?)~~/g, '<span class="xq" data-q="$1">$2</span>')
    .replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")
    .replace(/==(.+?)==/g, '<mark class="ex">$1</mark>')
    .replace(/\{\{(.+?)\}\}/g, '<small class="sub">$1</small>')
    .replace(/\n/g, "<br>"), seen);
}
/* 標題：英文為主、中文為輔 */
const fTitle = (en, zh) => `<span class="ten">${fEsc(en)}</span>${zh ? `<span class="tzh">${fEsc(zh)}</span>` : ""}`;
function fTable(key, T) {
  const seen = new Set();
  const head = T.cols.map(c => `<th>${fEsc(c)}</th>`).join("");
  const lead = fFmt(T.lead, seen);
  const fig = T.fig ? `<figure class="ffig"><a href="${T.fig.src}" target="_blank" rel="noopener"><img src="${T.fig.src}" alt="${fEsc(T.fig.cap)}" loading="lazy"></a><figcaption>${fFmt(T.fig.cap)}（點圖可放大）</figcaption></figure>` : "";
  const rows = T.rows.map(r => `<tr>${r.map((c, i) => `<td data-label="${fEsc(T.cols[i])}"${c.trim() === "—" ? ' class="nil"' : ""}>${fFmt(c, seen)}</td>`).join("")}</tr>`).join("");
  return `<section class="fs" id="t-${key}" data-s="${fEsc(T.title)}">
  <h4>${fTitle(F_EN[key] || T.title, F_EN[key] ? T.title : "")}<span class="fsrc">${fEsc(T.src)}</span></h4>
  <p class="flead">${lead}</p>
  ${fig}
  <p class="fhint">左右滑動可看全部欄位 →</p>
  <div class="tblwrap"><table class="ft${T.matrix ? " mx" : ""}" style="--cols:${T.cols.length}"><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table></div>
  ${T.note ? `<p class="fnote">${fFmt(T.note, seen)}</p>` : ""}
</section>`;
}
function renderFocus() {
  const el = document.getElementById("focusView");
  if (!el || el.dataset.ready) return;
  const D = FOCUS;
  const has = a => Array.isArray(a) && a.length > 0;
  const qT = F_CFG.quotesTitle || ["The teacher's own words", "老師原話（含時間）"];
  const tT = F_CFG.timelineTitle || ["Summary slide by slide", "老師說了什麼、游標指哪裡"];
  const yrs = SITE.examYears.join("／");
  const nav = [
    ...(has(D.scope) ? [["f-scope", "In / out of scope", "考／不考"]] : []),
    ...(has(D.quotes) ? [["f-quotes", "Teacher's words", "老師原話"]] : []),
    ...F_GROUPS.map(g => [g.id, g.en, g.t]),
    ...(has(D.timeline) ? [["f-time", "Summary slide by slide", "總結逐張"]] : []),
    ...(has(D.cards) ? [["f-cards", "Quick recall", "快問快答"]] : [])
  ].map(([id, en, zh]) => `<a href="#${id}" data-f="${id}"><span class="ten">${fEsc(en)}</span><span class="tzh">${fEsc(zh)}</span></a>`).join("");
  const sSeen = new Set();
  const scope = !has(D.scope) ? "" : `<div class="tblwrap"><table class="ft"><thead><tr><th>項目</th><th>老師說法</th><th>出處</th></tr></thead><tbody>${
    D.scope.map(r => `<tr><td data-label="項目">${fFmt(r[0], sSeen)}</td><td data-label="老師說法">${fFmt(r[1], sSeen)}</td><td class="fsm" data-label="出處">${fEsc(r[2])}</td></tr>`).join("")}</tbody></table></div>`;
  const quotes = (D.quotes || []).map(q => { const s = new Set(); return `<blockquote class="fq"><span class="ft0">${fEsc(q.t)}</span><p>${fFmt(q.q, s)}</p>${q.n ? `<small>${fFmt(q.n, s)}</small>` : ""}</blockquote>`; }).join("");
  const groups = F_GROUPS.map(g => `<div class="fg" id="${g.id}"><h3>${fTitle(g.en, g.t)}</h3>${g.keys.map(k => fTable(k, D.tables[k])).join("")}</div>`).join("");
  const time = (D.timeline || []).map((t, i) => { const s = new Set(); const e = F_TLEN[i]; return `<article class="tl"><div class="tlh"><span class="tlt">${fEsc(t.tm)}</span><b>${e ? `<span class="ten">${fEsc(e[0] + " " + e[1])}</span><span class="tzh">${fEsc(e[2])}</span>` : fEsc(t.s)}</b></div>
    <p><span class="tag2">老師說</span>${fFmt(t.say, s)}</p>
    <p><span class="tag2 cur">游標</span>${fFmt(t.cur, s)}</p>
    ${t.pt && t.pt.length ? `<ul>${t.pt.map(x => `<li>${fFmt(x, s)}</li>`).join("")}</ul>` : ""}</article>`; }).join("");
  const cards = (D.cards || []).map((c, i) => { const s = new Set(); return `<button type="button" class="fc" data-i="${i}" aria-expanded="false"><span class="fq1">${fFmt(c[0], s)}</span><span class="fa">${fFmt(c[1], s)}</span></button>`; }).join("");
  el.innerHTML = `<div class="fwrap">
  <nav class="fnav" aria-label="考前重點目錄">
    <button type="button" class="fncol" id="fnCol" aria-expanded="true" title="收合／展開側邊欄"><span class="fnc-i">«</span><span class="fnc-t">收合</span></button>
    <input id="fq" type="search" placeholder="${fEsc(F_CFG.searchPlaceholder || "搜尋重點頁…")}">
    <span class="fhc" id="fhc"></span>
    ${yrs ? `<label class="xqsw" title="開啟：考古題（${yrs}）考過的地方以綠色粗體標示">` : `<label class="xqsw" hidden>`}<input type="checkbox" id="xqSw" role="switch"><span class="sw" aria-hidden="true"></span><span class="xqt">考古題考過<small id="xqN"></small></span></label>
    <button type="button" class="fprint" id="fPrint" title="開啟瀏覽器的列印視窗，目的地選「另存為 PDF」即可存成 PDF">列印／存成 PDF</button>
    <div class="fnl">${nav}</div>
  </nav>
  <div class="fbody">
    <div class="fhead">
      <h2>${fTitle("Exam focus", "考前重點")}</h2>
      <p class="flead">${F_CFG.source || ""}
      <mark class="ex">黃底</mark>＝投影片標粗體或老師口頭強調；<a class="xl" data-go="">藍色底線</a>＝可跳到完整頁面${yrs ? `；<span class="xq-demo">綠色粗體</span>＝歷屆考古題（${yrs}）考過的地方（目錄上方的「考古題考過」開關可開關；滑鼠停在上面看題目）` : ""}。</p>
      ${F_CFG.limits ? `<p class="fnote">${F_CFG.limits}</p>` : ""}
    </div>
    ${has(D.scope) ? `<section class="fs top" id="f-scope"><h3>${fTitle("What is (and isn't) on the exam", "考／不考一覽")}</h3>${scope}</section>` : ""}
    ${has(D.quotes) ? `<section class="fs top" id="f-quotes"><h3>${fTitle(qT[0], qT[1])}</h3>${quotes}</section>` : ""}
    ${groups}
    ${has(D.timeline) ? `<section class="fs top" id="f-time"><h3>${fTitle(tT[0], tT[1])}</h3><div class="tlwrap">${time}</div></section>` : ""}
    ${has(D.cards) ? `<section class="fs top" id="f-cards"><h3>${fTitle("Quick recall", "快問快答")}<span class="fbt"><button type="button" id="fcAll">全部翻開</button><button type="button" id="fcNone">全部蓋住</button><button type="button" id="fcShuf">洗牌</button></span></h3>
      <p class="flead">點卡片看答案。</p><div class="fcg" id="fcg">${cards}</div></section>` : ""}
  </div></div>`;
  el.dataset.ready = "1";
  fWire(el);
}
function fWire(el) {
  const nav = el.querySelector(".fnl");
  // 側邊欄收合／展開（桌機；記在 localStorage）
  const wrap = el.querySelector(".fwrap"), cbtn = el.querySelector("#fnCol");
  const setNav = c => { wrap.classList.toggle("nc", c); cbtn.setAttribute("aria-expanded", !c); cbtn.querySelector(".fnc-i").textContent = c ? "»" : "«"; try { localStorage.setItem(SITE.key + "Fnav", c ? "1" : "0"); } catch (e) {} };
  cbtn.addEventListener("click", () => setNav(!wrap.classList.contains("nc")));
  try { if (localStorage.getItem(SITE.key + "Fnav") === "1") setNav(true); } catch (e) {}
  // 考古題標註：tooltip＋開關（記在 localStorage，預設開）
  const exByN = {}; if (typeof EXAMS !== "undefined") EXAMS.forEach(q => { exByN[q.n] = q; });
  const xqs = el.querySelectorAll(".xq");
  // 停留一下（或點一下）就顯示完整考古題：題幹、選項、答案、解析
  const pop = document.createElement("div"); pop.id = "xqPop"; pop.setAttribute("role", "tooltip"); pop.hidden = true; el.appendChild(pop);
  let tShow = 0, tHide = 0, cur = null;
  const hidePop = () => { clearTimeout(tShow); pop.hidden = true; cur = null; };
  const showPop = x => {
    const qs = x.dataset.q.split(",").map(n => exByN[+n]).filter(Boolean);
    if (!qs.length || !el.classList.contains("xq-on")) return;
    pop.innerHTML = `<div class="xph">考古題 ${qs.length} 題</div>` + qs.map(exQHTML).join("");
    pop.hidden = false; pop.scrollTop = 0; cur = x;
    const r = x.getBoundingClientRect(), pw = pop.offsetWidth, ph = pop.offsetHeight, vw = innerWidth, vh = innerHeight;
    let left = Math.min(Math.max(12, r.left), vw - pw - 12);
    let top = r.bottom + 8; if (top + ph > vh - 12) top = r.top - ph - 8 >= 12 ? r.top - ph - 8 : Math.max(12, vh - ph - 12);
    pop.style.left = left + "px"; pop.style.top = top + "px";
  };
  let byPtr = false;
  xqs.forEach(x => {
    x.tabIndex = 0; x.setAttribute("aria-label", "考古題標註，停留或點擊查看題目");
    x.addEventListener("pointerdown", () => { byPtr = true; });
    x.addEventListener("mouseenter", () => { clearTimeout(tHide); clearTimeout(tShow); tShow = setTimeout(() => showPop(x), 350); });
    x.addEventListener("mouseleave", () => { clearTimeout(tShow); tHide = setTimeout(hidePop, 200); });
    x.addEventListener("focus", () => { if (!byPtr) showPop(x); byPtr = false; });
    x.addEventListener("blur", () => { tHide = setTimeout(hidePop, 200); });
    x.addEventListener("click", e => { byPtr = false; if (e.target.closest("a.xl")) return; if (cur === x) hidePop(); else showPop(x); });
    x.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); cur === x ? hidePop() : showPop(x); } });
  });
  pop.addEventListener("mouseenter", () => clearTimeout(tHide));
  pop.addEventListener("mouseleave", () => { tHide = setTimeout(hidePop, 200); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") hidePop(); });
  el.addEventListener("scroll", hidePop, { passive: true });
  document.addEventListener("click", e => { if (!e.target.closest(".xq") && !e.target.closest("#xqPop")) hidePop(); });
  const sw = el.querySelector("#xqSw"), qn = el.querySelector("#xqN");
  qn.textContent = `（${xqs.length} 處）`;
  let on = true; try { on = localStorage.getItem(SITE.key + "Xq") !== "0"; } catch (e) {}
  const setXq = v => { el.classList.toggle("xq-on", v); sw.checked = v; try { localStorage.setItem(SITE.key + "Xq", v ? "1" : "0"); } catch (e) {} };
  sw.addEventListener("change", () => setXq(sw.checked));
  // 列印：用瀏覽器列印視窗（目的地選「另存為 PDF」）；列印時暫時把標題改成檔名
  el.querySelector("#fPrint").addEventListener("click", () => {
    const t0 = document.title; document.title = F_CFG.printTitle || (SITE.titleEn + " 考前重點");
    const done = () => { document.title = t0; window.removeEventListener("afterprint", done); };
    window.addEventListener("afterprint", done); window.print();
  });
  setXq(on);
  el.addEventListener("click", e => {
    const a = e.target.closest("a.xl");
    if (a) {
      e.preventDefault(); const id = a.dataset.go;
      if (id && typeof byId !== "undefined" && byId[id]) openFDrawer(id);
      return;
    }
    const nv = e.target.closest(".fnl a");
    if (nv) {
      e.preventDefault(); const t = el.querySelector("#" + nv.dataset.f);
      if (t) el.scrollTo ? fScrollTo(el, t) : t.scrollIntoView();
      return;
    }
    const c = e.target.closest(".fc");
    if (c) { const on = c.classList.toggle("open"); c.setAttribute("aria-expanded", on); }
  });
  const fcg = el.querySelector("#fcg");
  if (fcg) {
  el.querySelector("#fcAll").onclick = () => fcg.querySelectorAll(".fc").forEach(c => { c.classList.add("open"); c.setAttribute("aria-expanded", "true"); });
  el.querySelector("#fcNone").onclick = () => fcg.querySelectorAll(".fc").forEach(c => { c.classList.remove("open"); c.setAttribute("aria-expanded", "false"); });
  el.querySelector("#fcShuf").onclick = () => {
    const a = [...fcg.children]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    a.forEach(x => { x.classList.remove("open"); x.setAttribute("aria-expanded", "false"); fcg.appendChild(x); });
  };
  }
  // 搜尋：隱藏不含關鍵字的列／卡片／時間軸／引言
  const q = el.querySelector("#fq"), hc = el.querySelector("#fhc");
  q.addEventListener("input", () => {
    const v = q.value.trim().toLowerCase();
    const items = el.querySelectorAll(".ft tbody tr, .fc, .tl, .fq");
    let n = 0;
    items.forEach(x => { const ok = !v || x.textContent.toLowerCase().includes(v); x.classList.toggle("fhide", !ok); if (ok && v) n++; });
    el.querySelectorAll(".fs").forEach(s => {
      const vis = !v || s.querySelector(".ft tbody tr:not(.fhide), .fc:not(.fhide), .tl:not(.fhide), .fq:not(.fhide)") || s.querySelector(".ft tbody") === null;
      s.classList.toggle("fhide", !vis);
    });
    el.querySelectorAll(".fg").forEach(g => g.classList.toggle("fhide", !!v && !g.querySelector(".fs:not(.fhide)")));
    hc.textContent = v ? n + " 筆" : "";
    if (v) el.querySelectorAll(".fc").forEach(c => { if (!c.classList.contains("fhide")) { c.classList.add("open"); } });
  });
  // 目錄反白
  const secs = [...nav.querySelectorAll("a")].map(a => [a, el.querySelector("#" + a.dataset.f)]);
  const body = el;
  const spy = () => {
    const top = body.scrollTop + 120; let cur = secs[0];
    secs.forEach(s => { if (s[1] && s[1].offsetTop <= top) cur = s; });
    secs.forEach(s => s[0].classList.toggle("on", s === cur));
  };
  body.addEventListener("scroll", () => requestAnimationFrame(spy)); spy();
}
function fScrollTo(el, t) {
  const y = t.getBoundingClientRect().top - el.getBoundingClientRect().top + el.scrollTop - 16;
  el.scrollTo({ top: y, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
}

/* ===== 側邊抽屜：在考前重點頁點疾病連結時，不離開頁面，從右側滑出該疾病的完整內容 ===== */
let fDrawer = null;
function fDrawerEl() {
  if (fDrawer) return fDrawer;
  fDrawer = document.createElement("aside");
  fDrawer.id = "fDrawer"; fDrawer.setAttribute("aria-label", SITE.drawerLabel || "詳細內容");
  fDrawer.innerHTML = '<button type="button" class="close" id="fdClose" title="關閉（Esc）">✕</button><div id="fdBody"></div>';
  document.body.appendChild(fDrawer);
  fDrawer.querySelector("#fdClose").onclick = closeFDrawer;
  fDrawer.addEventListener("click", e => {          // 抽屜內的麵包屑／子項目：留在抽屜裡切換
    const g = e.target.closest("[data-go]"); if (g && g.dataset.go) openFDrawer(g.dataset.go);
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && fDrawer.classList.contains("open")) closeFDrawer(); });
  document.addEventListener("click", e => {          // 點抽屜外面（但不是疾病連結）就關閉
    if (fDrawer.classList.contains("open") && !e.target.closest("#fDrawer") && !e.target.closest("a.xl")) closeFDrawer();
  });
  return fDrawer;
}
function openFDrawer(id) {
  if (byId[id] && byId[id].link) id = byId[id].link;
  const d = fDrawerEl(), body = d.querySelector("#fdBody");
  render(id, body); d.scrollTop = 0; d.classList.add("open");
  document.body.classList.add("fd-open");
}
function closeFDrawer() {
  if (!fDrawer) return;
  fDrawer.classList.remove("open"); document.body.classList.remove("fd-open");
}
