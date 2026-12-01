/* ===== 站台設定套用到靜態 HTML（標題、搜尋框、考古題年份按鈕）===== */
document.title = SITE.pageTitle || SITE.titleEn;
document.getElementById("siteEn").textContent = SITE.titleEn;
document.getElementById("siteZh").textContent = SITE.titleZh;
document.getElementById("q").placeholder = SITE.searchPlaceholder || "搜尋…";
(function(){
  const exf = document.getElementById("exf");
  if(!SITE.examYears.length){ exf.hidden = true; return; }
  exf.querySelectorAll(".yb[data-y]").forEach(b=>b.remove());
  const only = document.getElementById("exOnly");
  SITE.examYears.forEach(y=>only.insertAdjacentHTML("beforebegin", `<button type="button" class="yb" data-y="${y}" aria-pressed="true">${y}</button>`));
})();

/* ===== 檢視切換 ===== */
let VIEW=null; try{ VIEW=localStorage.getItem(SITE.key+"View"); }catch(e){}
if(VIEW!=="map"&&VIEW!=="list"&&VIEW!=="focus"&&VIEW!=="cram") VIEW = innerWidth<700 ? "list" : "map";   // 手機預設用清單
function setView(v){
  VIEW=v; document.body.dataset.view=v;
  document.getElementById("viewMap").classList.toggle("on",v==="map");
  document.getElementById("viewList").classList.toggle("on",v==="list");
  document.getElementById("viewFocus").classList.toggle("on",v==="focus");
  document.getElementById("viewCram").classList.toggle("on",v==="cram");
  try{ localStorage.setItem(SITE.key+"View",v);}catch(e){}
  if(v==="map"){ renderMap(); if(!mmReady){ mmReady=true; fit(); } }
  if(v==="focus") renderFocus();
  if(v==="cram") renderCram();
  route();
}
document.getElementById("viewMap").onclick=()=>setView("map");
document.getElementById("viewList").onclick=()=>setView("list");
document.getElementById("viewFocus").onclick=()=>setView("focus");
document.getElementById("viewCram").onclick=()=>setView("cram");
// --hh：版頭高度；--tb：手機底部分頁列高度（桌機為 0）。心智圖、重點頁的高度都扣掉這兩個
const segEl=document.querySelector(".seg");
const setHH=()=>{
  const r=document.documentElement.style;
  r.setProperty("--hh", document.querySelector("header").offsetHeight+"px");
  r.setProperty("--tb", (getComputedStyle(segEl).position==="fixed" ? segEl.offsetHeight : 0)+"px");
};
window.addEventListener("resize", setHH); setHH();
if(window.ResizeObserver) new ResizeObserver(setHH).observe(document.querySelector("header"));

/* ===== 路由 ===== */
function go(id){
  try{ if(decodeURIComponent(location.hash.slice(1))!==id) history.pushState(null,"",id?"#"+id:location.pathname+location.search); }catch(e){}
  route(id===""?null:id, id==="");
}
function route(force, clear){
  let id = typeof force==="string" ? force : "";
  if(!id && !clear){ try{ id = decodeURIComponent(location.hash.slice(1)); }catch(e){} }
  if(VIEW==="focus"||VIEW==="cram") return;
  if(VIEW==="map"){
    if(id && byId[id]) openDrawer(id); else if(drawer.classList.contains("open")) closeDrawer();
    return;
  }
  if(id && byId[id]){ document.body.classList.add("detail"); render(id); }
  else { document.body.classList.remove("detail"); welcome(); treeEl.querySelectorAll(".node.sel").forEach(x=>x.classList.remove("sel")); }
}
window.addEventListener("hashchange", ()=>route());
window.addEventListener("popstate", ()=>route());
// 手機「返回」：回到樹狀目錄，並把剛剛看的條目捲到畫面中
document.getElementById("backBtn").onclick=()=>{
  const prev=document.querySelector("#tree .node.sel"), id=prev&&prev.dataset.id;
  go("");
  if(id){ const row=treeEl.querySelector(`.node[data-id="${id}"]`); if(row){ row.classList.add("sel"); requestAnimationFrame(()=>row.scrollIntoView({block:"center"})); } }
};

/* ===== 搜尋 ===== */
const q = document.getElementById("q");
q.addEventListener("input", ()=>{
  const v = q.value.trim().toLowerCase();
  const lis = treeEl.querySelectorAll("li");
  treeEl.querySelectorAll(".nm,.al").forEach(el=>{ el.innerHTML = esc(el.textContent); });
  if(!v){ lis.forEach(li=>li.classList.remove("hidden")); return; }
  const keep = new Set();
  Object.keys(byId).forEach(id=>{
    if(searchText[id].includes(v)){
      keep.add(id); let p=parent[id]; while(p){ keep.add(p); p=parent[p]; }
      const addKids = n=>{ (n.children||[]).forEach(c=>{keep.add(c.id); addKids(c);}); };
      if(byId[id].name.toLowerCase().includes(v)) addKids(byId[id]);
    }
  });
  lis.forEach(li=>{
    const id=li.dataset.id; const show=keep.has(id);
    li.classList.toggle("hidden", !show);
    if(show && li.classList.contains("branch")) li.classList.remove("collapsed");
  });
  const re = new RegExp(v.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),"ig");
  treeEl.querySelectorAll("li:not(.hidden)>.node .nm, li:not(.hidden)>.node .al").forEach(el=>{
    el.innerHTML = esc(el.textContent).replace(re, m=>`<mark>${m}</mark>`);
  });
});
document.getElementById("expAll").onclick=()=>treeEl.querySelectorAll("li.branch").forEach(li=>li.classList.remove("collapsed"));
document.getElementById("colAll").onclick=()=>treeEl.querySelectorAll("li.branch").forEach(li=>{ if(parent[li.dataset.id]!==null) li.classList.add("collapsed"); });

/* ===== 主題 ===== */
const themeBtn=document.getElementById("themeBtn");
try{ const t=localStorage.getItem(SITE.key+"Theme"); if(t) document.documentElement.dataset.theme=t; }catch(e){}
themeBtn.onclick=()=>{
  const cur=document.documentElement.dataset.theme || (matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");
  const nx = cur==="dark"?"light":"dark"; document.documentElement.dataset.theme=nx;
  try{ localStorage.setItem(SITE.key+"Theme",nx);}catch(e){}
};
setView(VIEW);

/* ===== 考古題篩選 ===== */
function exRefresh(){
  exBuild(); exPatchTree();
  if(VIEW==="map") renderMap();
  document.querySelectorAll("#exf .yb[data-y]").forEach(b=>{ const on=EX.years.has(+b.dataset.y); b.classList.toggle("on",on); b.setAttribute("aria-pressed",on); });
  const ob=document.getElementById("exOnly"); ob.classList.toggle("on",EX.only); ob.setAttribute("aria-pressed",EX.only);
  route();
}
document.getElementById("exf").addEventListener("click", e=>{
  const b=e.target.closest("button"); if(!b) return;
  if(b.id==="exOnly") EX.only=!EX.only;
  else { const y=+b.dataset.y; EX.years.has(y)?EX.years.delete(y):EX.years.add(y); if(!EX.years.size) EX.years.add(y); }
  exSave(); exRefresh();
});
exRefresh();
