// 用法：node tools/validate.js
// 檢查 site.js / data.js / exams.js / focus-data.js（以及 js/focus-*.js 補充檔）的一致性。有錯誤時 exit 1。
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
const J = f => path.join(root, 'js', f);
const files = ['site.js', 'data.js', 'exams.js'];
const focusFiles = fs.readdirSync(path.join(root, 'js')).filter(f => /^focus-.*\.js$/.test(f)).sort((a, b) => a === 'focus-data.js' ? -1 : b === 'focus-data.js' ? 1 : a.localeCompare(b));
const code = [...files, ...focusFiles].map(f => fs.readFileSync(J(f), 'utf8')).join('\n;\n');
let ctx;
try { ctx = vm.runInNewContext(code + '\n;({SITE, TREE, EXAMS: typeof EXAMS === "undefined" ? [] : EXAMS, FOCUS})', {}); }
catch (e) { console.log('✗ 資料檔載入失敗：' + e.message); process.exit(1); }
const { SITE, TREE, EXAMS, FOCUS } = ctx;
const errors = [], warns = [];
const err = m => errors.push(m), warn = m => warns.push(m);

// ---- site.js
if (!SITE.key || SITE.key === 'sample') warn('SITE.key 還是 "sample"（換成科目專屬的短英文字）');
const secKeys = new Set(SITE.sections.map(s => s[0]));
const css = fs.readFileSync(path.join(root, 'css', 'style.css'), 'utf8');

// ---- TREE
const ids = new Map(); const links = [];
(function w(list, depth) {
  list.forEach(n => {
    if (!n.id || !n.name) err(`節點缺 id 或 name：${JSON.stringify(n).slice(0, 60)}`);
    if (ids.has(n.id)) err(`節點 id 重複：${n.id}`);
    ids.set(n.id, n);
    if (depth === 0) {
      if (!n.color) err(`頂層分類 ${n.id} 沒有 color`);
      else if (!css.includes(n.color + ':')) err(`頂層分類 ${n.id} 的 color ${n.color} 在 style.css 沒有定義（用 --c-1…--c-8）`);
    }
    if (n.link) links.push([n.id, n.link]);
    const d = n.d || {};
    Object.keys(d).forEach(k => {
      if (!secKeys.has(k) && !['tip', 'table', 'table2', 'src'].includes(k)) err(`${n.id}: d.${k} 不在 site.js 的 sections 裡，不會顯示`);
      if (secKeys.has(k) || k === 'tip') { if (!Array.isArray(d[k])) err(`${n.id}: d.${k} 必須是字串陣列`); }
    });
    [d.table, d.table2].forEach(t => { if (t) t.rows.forEach((r, i) => { if (r.length !== t.head.length) err(`${n.id}: 節點表格第 ${i + 1} 列 ${r.length} 欄，head 有 ${t.head.length} 欄`); }); });
    if (n.children) { if (!n.children.length) warn(`${n.id}: children 是空陣列`); w(n.children, depth + 1); }
    else if (!n.link && !Object.keys(d).some(k => k !== 'src')) warn(`${n.id}: 葉節點沒有任何內容`);
  });
})(TREE, 0);
links.forEach(([a, b]) => { if (!ids.has(b)) err(`${a}.link → ${b} 不存在`); });

// ---- EXAMS
const qNums = new Set(EXAMS.map(q => q.n));
const textOf = n => { const d = n.d || [], o = []; ['sum', 'cause', 'sx', 'dx', 'tx', 'px', 'tip'].forEach(k => ((n.d || {})[k] || []).forEach(s => o.push(s))); [(n.d || {}).table, (n.d || {}).table2].forEach(t => { if (t) { o.push(t.cap || ''); t.head.forEach(s => o.push(s)); t.rows.forEach(r => r.forEach(s => o.push(s))); } }); return o.join('\n'); };
EXAMS.forEach(q => {
  q.years.forEach(y => { if (!SITE.examYears.includes(y)) err(`Q${q.n}: 年份 ${y} 不在 SITE.examYears`); });
  if (!q.nodes.length) warn(`Q${q.n}: 沒有對應節點`);
  q.nodes.forEach(({ id, marks }) => {
    if (!ids.has(id)) { err(`Q${q.n}: 節點 ${id} 不存在`); return; }
    const t = textOf(ids.get(id)); (marks || []).forEach(m => { if (!t.includes(m)) err(`Q${q.n}/${id}: 找不到標示關鍵字「${m}」（節點內容改過？重跑 build-exams.js）`); });
  });
});
if (SITE.examYears.length && !EXAMS.length) warn('SITE.examYears 有年份但 EXAMS 是空的（跑 node tools/build-exams.js）');

// ---- FOCUS
const F = FOCUS || {};
const tables = F.tables || {};
const used = new Set();
((SITE.focus || {}).groups || []).forEach(g => (g.keys || []).forEach(k => { used.add(k); if (!tables[k]) err(`site.js 的 group ${g.id} 用到不存在的表 ${k}`); }));
Object.keys(tables).forEach(k => { if (!used.has(k)) warn(`表 ${k} 沒有放進任何 group，不會顯示`); });
const checkStr = (where, s) => {
  if (typeof s !== 'string') { err(`${where}: 不是字串`); return; }
  let m; const re = /\[\[([\w-]*)\|/g; while ((m = re.exec(s))) if (!ids.has(m[1])) err(`${where}: [[${m[1]}|…]] 節點不存在`);
  const tilde = (s.match(/~~/g) || []).length; if (tilde % 2) err(`${where}: ~~ 數量不成對`);
  const re2 = /~~([\d,]*)\|/g; while ((m = re2.exec(s))) { if (!m[1]) err(`${where}: ~~ 沒有題號`); m[1].split(',').filter(Boolean).forEach(n => { if (!qNums.has(+n)) err(`${where}: 考古題 Q${n} 不存在於 EXAMS`); }); }
  if ((s.match(/\*\*/g) || []).length % 2) err(`${where}: ** 數量不成對`);
  if ((s.match(/==/g) || []).length % 2) err(`${where}: == 數量不成對`);
  if ((s.match(/\[\[/g) || []).length !== (s.match(/\]\]/g) || []).length) err(`${where}: [[ ]] 不成對`);
  if ((s.match(/\{\{/g) || []).length !== (s.match(/\}\}/g) || []).length) err(`${where}: {{ }} 不成對`);
};
Object.entries(tables).forEach(([k, t]) => {
  ['title', 'lead', 'src'].forEach(f => { if (!t[f]) warn(`表 ${k} 缺 ${f}`); });
  if (!t.cols || !t.rows) { err(`表 ${k} 缺 cols/rows`); return; }
  checkStr(`表 ${k}.lead`, t.lead || ''); if (t.note) checkStr(`表 ${k}.note`, t.note);
  t.rows.forEach((r, i) => { if (r.length !== t.cols.length) err(`表 ${k} 第 ${i + 1} 列 ${r.length} 欄，cols 有 ${t.cols.length} 欄`); r.forEach((c, j) => checkStr(`表 ${k}[${i + 1}][${j + 1}]`, c)); });
  if (t.fig && !fs.existsSync(path.join(root, t.fig.src))) err(`表 ${k}: 圖檔不存在 ${t.fig.src}`);
});
(F.scope || []).forEach((r, i) => { if (r.length !== 3) err(`scope[${i}] 要 3 欄 [項目, 說法, 出處]`); r.forEach((c, j) => checkStr(`scope[${i}][${j}]`, c)); });
(F.quotes || []).forEach((q, i) => { if (!q.t || !q.q) err(`quotes[${i}] 缺 t 或 q`); checkStr(`quotes[${i}].q`, q.q || ''); if (q.n) checkStr(`quotes[${i}].n`, q.n); });
(F.timeline || []).forEach((t, i) => { ['tm', 's', 'say', 'cur'].forEach(f => { if (!t[f]) err(`timeline[${i}] 缺 ${f}`); }); checkStr(`timeline[${i}].say`, t.say || ''); checkStr(`timeline[${i}].cur`, t.cur || ''); (t.pt || []).forEach((x, j) => checkStr(`timeline[${i}].pt[${j}]`, x)); });
const tl = ((SITE.focus || {}).tlen || []); if (tl.length && tl.length !== (F.timeline || []).length) warn(`site.js 的 tlen 有 ${tl.length} 筆，但 timeline 有 ${(F.timeline || []).length} 筆（要一一對應）`);
(F.cards || []).forEach((c, i) => { if (c.length !== 2) err(`cards[${i}] 要 2 欄 [問題, 答案]`); c.forEach((x, j) => checkStr(`cards[${i}][${j}]`, x)); });
// 考古題有標在重點頁的比例（提示用）
const marked = new Set(); const re3 = /~~([\d,]+)\|/g; let mm; const all = JSON.stringify(F); while ((mm = re3.exec(all))) mm[1].split(',').forEach(n => marked.add(+n));
const unmarked = EXAMS.filter(q => !marked.has(q.n)).map(q => q.n);
if (unmarked.length) warn(`有 ${unmarked.length} 題考古題沒有在重點頁標註（Q${unmarked.join(', Q')}）——若它們屬於重點範圍，請補上 ~~題號|文字~~`);

// 範例殘留
if (/示範/.test(JSON.stringify(SITE)) || /示範/.test(all) || TREE.some(n => /示範/.test(n.alt || ''))) warn('資料裡還有「示範」字樣，確認範例內容都已替換');

console.log(`節點 ${ids.size}｜考古題 ${EXAMS.length}｜重點表 ${Object.keys(tables).length}｜清單 ${(F.cards || []).length} 卡`);
warns.forEach(w => console.log('  ! ' + w));
errors.forEach(e => console.log('  ✗ ' + e));
console.log(errors.length ? `✗ ${errors.length} 個錯誤` : '✓ 沒有錯誤' + (warns.length ? `（${warns.length} 個提醒）` : ''));
process.exit(errors.length ? 1 : 0);
