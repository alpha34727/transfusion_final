/* ===== 「考前速讀」檢視（Quick Cram Sheet）=====
   資料：cram-data.js 的 CRAM。支援 **粗體**、==強調==、[[節點id|文字]]、{{小字}}、??遮字默背??、\n 換行 */
const cEsc = s => String(s).replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));

function cFmt(s) {
  return cEsc(s)
    .replace(/\[\[([\w-]+)\|([^\]]+)\]\]/g, '<a class="xl" data-go="$1" href="#$1">$2</a>')
    .replace(/\?\?(.+?)\?\?/g, '<button type="button" class="cloze" aria-label="點擊顯示或遮住關鍵字">$1</button>')
    .replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")
    .replace(/==(.+?)==/g, '<mark class="ex">$1</mark>')
    .replace(/\{\{(.+?)\}\}/g, '<small class="sub">$1</small>')
    .replace(/\n/g, "<br>");
}

function cRenderSection(sec, doneSet) {
  const done = doneSet.has(sec.id);
  let body = "";
  if (sec.kind === "stats") {
    body = `<div class="cgrid">${sec.items.map(it =>
      `<article class="citem cstat"><div class="ck">${cFmt(it.k)}</div><div class="cv">${cFmt(it.v)}</div><p class="cd">${cFmt(it.d)}</p></article>`
    ).join("")}</div>`;
  } else if (sec.kind === "pairs") {
    body = `<div class="cpairs">${sec.items.map(it =>
      `<article class="citem cpair"><div class="cp-col"><h5>${cFmt(it.aTitle)}</h5><p>${cFmt(it.aText)}</p></div><div class="cp-vs" aria-hidden="true">VS</div><div class="cp-col"><h5>${cFmt(it.bTitle)}</h5><p>${cFmt(it.bText)}</p></div></article>`
    ).join("")}</div>`;
  } else {
    body = `<div class="clist">${sec.items.map(it =>
      `<article class="citem ccard">${it.tag ? `<span class="ctag">${cEsc(it.tag)}</span>` : ""}<h4>${cFmt(it.title)}</h4><ul>${it.pts.map(p => `<li>${cFmt(p)}</li>`).join("")}</ul></article>`
    ).join("")}</div>`;
  }
  return `<section class="csec${done ? " is-done" : ""}" id="cs-${sec.id}" data-cat="${sec.id}">
    <div class="cs-head">
      <div><h3><span class="ten">${cEsc(sec.en)}</span><span class="tzh">${cEsc(sec.t)}</span></h3>${sec.desc ? `<p class="cs-desc">${cEsc(sec.desc)}</p>` : ""}</div>
      <label class="cdone"><input type="checkbox" class="cdone-cb" data-sec="${sec.id}"${done ? " checked" : ""}><span>已讀</span></label>
    </div>
    ${body}
  </section>`;
}

function renderCram() {
  const el = document.getElementById("cramView");
  if (!el || el.dataset.ready) return;
  const D = CRAM;
  let doneArr = [];
  try { doneArr = JSON.parse(localStorage.getItem(SITE.key + "CramDone") || "[]"); } catch (e) {}
  const doneSet = new Set(Array.isArray(doneArr) ? doneArr : []);
  const chips = `<button type="button" class="cchip on" data-cat="all">全部 (${D.sections.length})</button>` +
    D.sections.map(s => `<button type="button" class="cchip" data-cat="${s.id}">${cEsc(s.t.replace(/（[^）]*）/, ""))}</button>`).join("");

  el.innerHTML = `<div class="cwrap">
    <div class="chead">
      <div class="chead-top">
        <h2><span class="ten">${cEsc(D.titleEn)}</span><span class="tzh">${cEsc(D.titleZh)}</span></h2>
        <span class="cprog" id="cProg">已讀 ${doneSet.size} / ${D.sections.length} 區</span>
      </div>
      <p class="flead">${D.lead}</p>
    </div>
    <div class="ctool">
      <input id="cq" type="search" placeholder="快速篩選（例：換血、anti-K、42 天、SPRCA、Cryo…）">
      <span class="chc" id="chc"></span>
      <label class="xqsw ccloze-sw" title="開啟後遮住重點關鍵字，點擊可逐一翻開檢查">
        <input type="checkbox" id="clozeSw" role="switch"><span class="sw" aria-hidden="true"></span><span class="xqt">遮字默背</span>
      </label>
      <button type="button" id="clozeReset" class="cbtn" hidden>全部蓋回</button>
      <button type="button" id="cPrint" class="cbtn" title="列印或另存成 PDF">列印／存 PDF</button>
      <div class="cchips" role="group" aria-label="速讀分類篩選">${chips}</div>
    </div>
    <div class="cbody">${D.sections.map(s => cRenderSection(s, doneSet)).join("")}</div>
  </div>`;
  el.dataset.ready = "1";
  cWire(el, doneSet, D.sections.length);
}

function cWire(el, doneSet, totalSecs) {
  const sw = el.querySelector("#clozeSw"), rst = el.querySelector("#clozeReset");
  let clozeOn = false;
  try { clozeOn = localStorage.getItem(SITE.key + "Cloze") === "1"; } catch (e) {}
  const setCloze = v => {
    clozeOn = v;
    el.classList.toggle("cloze-on", v);
    sw.checked = v;
    rst.hidden = !v;
    try { localStorage.setItem(SITE.key + "Cloze", v ? "1" : "0"); } catch (e) {}
  };
  setCloze(clozeOn);
  sw.addEventListener("change", () => setCloze(sw.checked));
  rst.addEventListener("click", () => el.querySelectorAll(".cloze.rev").forEach(b => b.classList.remove("rev")));

  // 分類篩選＋關鍵字搜尋
  let activeCat = "all";
  const q = el.querySelector("#cq"), hc = el.querySelector("#chc");
  const applyFilter = () => {
    const v = q.value.trim().toLowerCase();
    let visCount = 0;
    el.querySelectorAll(".csec").forEach(sec => {
      const catOk = activeCat === "all" || sec.dataset.cat === activeCat;
      if (!catOk) { sec.classList.add("fhide"); return; }
      let secHas = false;
      sec.querySelectorAll(".citem").forEach(it => {
        const match = !v || it.textContent.toLowerCase().includes(v);
        it.classList.toggle("fhide", !match);
        if (match) { secHas = true; if (v) visCount++; }
      });
      sec.classList.toggle("fhide", !secHas);
    });
    hc.textContent = v ? `${visCount} 筆` : "";
  };
  el.querySelectorAll(".cchip").forEach(btn => {
    btn.addEventListener("click", () => {
      activeCat = btn.dataset.cat;
      el.querySelectorAll(".cchip").forEach(b => b.classList.toggle("on", b === btn));
      applyFilter();
    });
  });
  q.addEventListener("input", applyFilter);

  // 已讀進度記錄
  const prog = el.querySelector("#cProg");
  el.addEventListener("change", e => {
    const cb = e.target.closest(".cdone-cb");
    if (!cb) return;
    const id = cb.dataset.sec;
    if (cb.checked) doneSet.add(id); else doneSet.delete(id);
    cb.closest(".csec").classList.toggle("is-done", cb.checked);
    prog.textContent = `已讀 ${doneSet.size} / ${totalSecs} 區`;
    try { localStorage.setItem(SITE.key + "CramDone", JSON.stringify([...doneSet])); } catch (e) {}
  });

  // 點擊遮字／節點連結
  el.addEventListener("click", e => {
    const a = e.target.closest("a.xl");
    if (a) {
      e.preventDefault();
      const id = a.dataset.go;
      if (id && typeof byId !== "undefined" && byId[id]) openFDrawer(id);
      return;
    }
    const cl = e.target.closest(".cloze");
    if (cl && el.classList.contains("cloze-on")) {
      cl.classList.toggle("rev");
    }
  });

  // 列印／存 PDF
  el.querySelector("#cPrint").addEventListener("click", () => {
    const t0 = document.title;
    document.title = (SITE.titleEn || "Blood Bank Final") + " 考前速讀";
    const done = () => { document.title = t0; window.removeEventListener("afterprint", done); };
    window.addEventListener("afterprint", done);
    window.print();
  });
}
