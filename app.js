{
const M = window.MATS, root = document.documentElement;
let L = "en";
try { L = localStorage.getItem("t4lang") || "en"; } catch (e) {}
const t = k => window.T[L][k] || k;
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const cur = M.find(m => m.id === document.body.dataset.m);
const maxUts = Math.max(...M.map(m => m.uts.v || 0)), maxYs = Math.max(...M.map(m => m.ys.v || 0)), maxEl = Math.max(...M.map(m => m.el.v || 0));
const spec = m => m.uts.v / m.rho;
const specRank = [...M].sort((a, b) => spec(b) - spec(a));

function disc(m, big) {
  const r = 20 + 70 * (m.sample.d / 115), g = "g" + m.id + (big ? "b" : "");
  let rings = "";
  for (let i = 1; i < 9; i++) rings += `<circle cx="110" cy="110" r="${(r * i / 9).toFixed(1)}" fill="none" stroke="rgba(255,255,255,.18)" stroke-width="1"/>`;
  return `<svg class="${big ? "bar" : ""}" viewBox="0 0 220 220" role="img" aria-label="Bar end, diameter ${m.sample.d} mm">
  <defs><radialGradient id="${g}" cx="38%" cy="32%" r="75%"><stop offset="0" stop-color="#fff" stop-opacity=".85"/><stop offset=".35" stop-color="${m.color}"/><stop offset="1" stop-color="#1a2233"/></radialGradient></defs>
  <ellipse cx="114" cy="118" rx="${r}" ry="${r}" fill="rgba(0,0,0,.35)"/>
  <circle cx="110" cy="110" r="${r}" fill="url(#${g})"/>${rings}
  ${big ? `<line x1="${110 - r}" y1="${110 + r + 16}" x2="${110 + r}" y2="${110 + r + 16}" stroke="#E0592A" stroke-width="2"/><line x1="${110 - r}" y1="${110 + r + 10}" x2="${110 - r}" y2="${110 + r + 22}" stroke="#E0592A" stroke-width="2"/><line x1="${110 + r}" y1="${110 + r + 10}" x2="${110 + r}" y2="${110 + r + 22}" stroke="#E0592A" stroke-width="2"/>` : ""}
  <text x="110" y="${big ? 116 : 118}" text-anchor="middle" font-family="Red Hat Display,Arial" font-weight="800" font-size="${big ? 26 : 30}" fill="#fff">Ø${m.sample.d}</text></svg>`;
}

function mapSvg(el, focus) {
  const W = el.clientWidth, H = el.clientHeight, p = {l: 46, r: 16, t: 14, b: 38};
  const x = d => p.l + (d - 2) / (8.5 - 2) * (W - p.l - p.r), y = u => H - p.b - u / 1050 * (H - p.t - p.b);
  let s = "";
  for (const u of [0, 250, 500, 750, 1000]) s += `<line x1="${p.l}" x2="${W - p.r}" y1="${y(u)}" y2="${y(u)}" stroke="currentColor" opacity=".12"/><text x="${p.l - 6}" y="${y(u) + 4}" font-size="11" text-anchor="end" fill="currentColor" opacity=".6">${u}</text>`;
  for (const d of [2, 3, 4, 5, 6, 7, 8]) s += `<text x="${x(d)}" y="${H - p.b + 16}" font-size="11" text-anchor="middle" fill="currentColor" opacity=".6">${d}</text>`;
  s += `<text x="${(W + p.l) / 2}" y="${H - 4}" font-size="12" text-anchor="middle" fill="currentColor" opacity=".7">${t("density")} (g/cm³)</text>`;
  s += `<text transform="translate(12 ${(H - p.b + p.t) / 2}) rotate(-90)" font-size="12" text-anchor="middle" fill="currentColor" opacity=".7">${t("uts")} (MPa)</text>`;
  const pts = M.map(m => ({m, X: x(m.rho), Y: y(m.uts.v)}));
  // spread labels of points at the same density
  pts.forEach((q, i) => { q.dy = -12; q.anchor = "start"; q.dx = 10; });
  pts.find(q => q.m.id === "a36").dy = 18;
  pts.find(q => q.m.id === "ss304").dx = 10;
  pts.find(q => q.m.id === "c45e").anchor = "end"; pts.find(q => q.m.id === "c45e").dx = -12;
  pts.find(q => q.m.id === "aisi4140").anchor = "end"; pts.find(q => q.m.id === "aisi4140").dx = -12;
  if (W < 420) pts.forEach(q => { if (q.X > W * .7 && q.anchor === "start") { q.anchor = "end"; q.dx = -10; } });
  for (const q of pts) {
    const on = !focus || q.m.id === focus;
    s += `<a href="${q.m.id}.html"><circle cx="${q.X}" cy="${q.Y}" r="${focus && on ? 11 : 7}" fill="${focus ? (on ? "#E0592A" : q.m.color) : q.m.color}" stroke="#fff" stroke-width="2" opacity="${on ? 1 : .75}">${focus && on ? `<animate attributeName="r" values="11;15;11" dur="1.8s" repeatCount="indefinite"/>` : ""}</circle>
    <text x="${q.X + q.dx}" y="${q.Y + q.dy}" text-anchor="${q.anchor}" font-size="${on ? 13 : 11}" font-weight="${focus && on ? 700 : 500}" fill="currentColor" opacity="${on ? 1 : .7}">${esc(q.m.name)}</text></a>`;
  }
  el.querySelector("svg").innerHTML = s;
}

function gauge(lbl, v, max, txt, std) {
  return `<div class="gauge"><div class="lbl"><span>${lbl}${std ? " *" : ""}</span><b><bdi>${esc(txt)}</bdi></b></div>
  ${v == null ? "" : `<div class="track"><div class="fill" data-w="${Math.max(3, v / max * 100)}"></div></div>`}</div>`;
}

function useSvg(parts) {
  const on = p => parts.includes(p) ? "#E0592A" : "currentColor";
  const op = p => parts.includes(p) ? 1 : .22;
  return `<svg class="diag" viewBox="0 0 520 200" role="img" aria-label="Our designs">
  <g fill="none" stroke-width="3">
   <rect x="20" y="40" width="210" height="110" rx="10" stroke="${on("housing")}" opacity="${op("housing")}"/>
   <rect x="10" y="158" width="230" height="14" rx="3" fill="${on("base")}" stroke="none" opacity="${op("base")}"/>
   ${[60, 105, 150, 195].map(xx => `<line x1="${xx}" y1="30" x2="${xx}" y2="160" stroke="${on("shafts")}" opacity="${op("shafts")}"/>`).join("")}
   ${[[60, 95, 14], [105, 95, 32], [105, 70, 16], [150, 70, 34], [150, 115, 18], [195, 115, 30]].map(([cx, cy, r]) => `<circle cx="${cx}" cy="${cy}" r="${r}" stroke="${on("gears")}" opacity="${op("gears")}"/>`).join("")}
   <ellipse cx="350" cy="90" rx="16" ry="44" stroke="${on("drum")}" opacity="${op("drum")}"/>
   <path d="M350 46 H470 M350 134 H470" stroke="${on("drum")}" opacity="${op("drum")}"/>
   <ellipse cx="470" cy="90" rx="16" ry="44" stroke="${on("drum")}" opacity="${op("drum")}"/>
   ${[380, 410, 440].map(xx => [62, 80, 98, 116].map(yy => `<circle cx="${xx}" cy="${yy}" r="2.5" fill="${on("drum")}" stroke="none" opacity="${op("drum")}"/>`).join("")).join("")}
   <path d="M320 172 L340 130 M500 172 L480 130 M310 172 H510" stroke="${on("frame")}" opacity="${op("frame")}"/>
  </g>
  <text x="125" y="195" text-anchor="middle" font-size="14" fill="currentColor" opacity=".8">${t("gearbox")}</text>
  <text x="410" y="195" text-anchor="middle" font-size="14" fill="currentColor" opacity=".8">${t("machine")}</text></svg>`;
}

function credit(link = true) {
const T4 = window.TEAM, ar = L === "ar";
return `<div class="credit"><div class="c1">${ar ? "إعداد" : "By"} <b>${ar ? "براء محروقي" : esc(T4.leader)}</b> · ${ar ? "قائد الفريق 4" : "Team 4 leader"}</div>
<div class="c2">${t("supervisor")}: <b><bdi>${esc(T4.supervisor)}</bdi></b></div>${link ? `<a class="c3" href="projects.html">${t("projects")} ${ar ? "←" : "→"}</a>` : ""}</div>`;
}

function header(extra) {
  return `<div class="top"><a href="index.html">${extra ? "← " + t("title") : t("sub")}</a><button class="lang" id="lang">${t("lang")}</button></div>`;
}

function renderMat(m) {
  const rank = specRank.indexOf(m) + 1;
  const hs = m.heat.length ? m.heat.map(([k, a, b]) => {
    const lo = Math.min(a, b), hi = Math.max(a, b), X = v => (v - 400) / 850 * 100;
    return `<div class="hrow"><span>${t(k)}</span><div style="position:relative"><div class="htrack"></div><div class="hseg" style="left:${X(lo)}%;width:${Math.max(1.2, X(hi) - X(lo))}%"></div></div></div>
    <div class="hrow"><span></span><div style="position:relative;height:16px">${lo === hi ? `<span class="hval" style="left:${X(lo)}%">${lo}</span>` : `<span class="hval" style="left:${X(lo)}%;transform:translateX(-100%)">${lo}</span><span class="hval" style="left:${X(hi)}%;transform:none">${hi}</span>`}</div></div>`;
  }).join("") : `<p class="na">${t("noHeat")}</p>`;
  const cmax = Math.max(...m.chem.map(c => c[1]));
  const anyStd = m.uts.std || m.ys.std || m.el.std;
  document.title = m.name + " | Team 4";
  document.getElementById("app").innerHTML = `
  <header class="hero">${header(true)}
   <div class="pass"><div><span class="stamp">MATERIAL ${m.no} / 6</span>
    <h1>${esc(m.name)}</h1><div class="std"><bdi>${esc(m.std)}</bdi> · ${m.fam[L]}</div>
${credit()}
    <div class="chips"><span class="chip">${t("sample")}: <b><bdi>Ø${m.sample.d} × ${m.sample.l} mm</bdi></b></span><span class="chip">${t("weight")}: <b><bdi>${m.kg.toFixed(2)} kg</bdi></b></span><span class="chip">${t("density")}: <b><bdi>${m.rho} g/cm³</bdi></b></span></div></div>
    ${disc(m, true)}</div></header>
  <main>
   <nav class="card matnav" aria-label="${t("allMats")}"><div class="mn-head"><b>${t("switchMat")}</b><a class="btn" href="index.html">${t("allMats")} ${L === "ar" ? "←" : "→"}</a></div>
   <div class="pills">${M.map(x => `<a class="pill${x === m ? " on" : ""}" href="${x.id}.html"${x === m ? ' aria-current="page"' : ""}><i style="background:${x.color}"></i>${esc(x.name)}</a>`).join("")}</div>
   <div class="jump">${[["s-over","overview"],["s-props","props"],["s-cert","cert"],["s-buy","shopsT"]].map(([i,k]) => `<a href="#${i}">${t(k)}</a>`).join("")}</div></nav>
   <section class="card" id="s-over"><h2>${t("overview")}</h2><p>${esc(m.fact[L])}</p>
    <h3 class="h3">${t("apps")}</h3><div class="chips2">${m.apps[L].map(x => `<span>${esc(x)}</span>`).join("")}</div>
    <div class="grid2" style="margin-top:12px"><div class="ok"><b>${t("choose")}</b><p>${esc(m.choose[L])}</p></div><div class="no"><b>${t("avoid")}</b><p>${esc(m.avoid[L])}</p></div></div></section>
   <div class="grid2">
    <section class="card"><h2>${t("map")}</h2><p class="note">${t("mapNote")}</p><div class="fig" id="map"><svg></svg></div></section>
    <section class="card" id="s-props"><h2>${t("props")}</h2>
     ${gauge(t("uts"), m.uts.v, maxUts, m.uts.txt, m.uts.std)}${gauge(t("ys"), m.ys.v, maxYs, m.ys.txt, m.ys.std)}${gauge(t("el"), m.el.v, maxEl, m.el.txt, m.el.std)}
     ${gauge(t("spec"), spec(m), spec(specRank[0]), "#" + rank + "/6 · " + Math.round(spec(m)) + " MPa/(g/cm³)")}
     ${m.hard !== "-" ? `<div class="gauge"><div class="lbl"><span>${t("hard")}</span><b>${esc(m.hard)}</b></div></div>` : ""}
     ${anyStd ? `<p class="note">${t("std")}</p>` : ""}</section>
   </div>
   <div class="grid2">
    <section class="card"><h2>${t("chem")}</h2><div class="chem">${m.chem.map(([s, v]) => `<div class="el"><span class="sym">${s}</span><div class="track"><div class="fill" data-w="${v / cmax * 100}"></div></div><span class="v">${v}</span></div>`).join("")}</div></section>
    <section class="card"><h2>${t("heat")}</h2><div class="heat">${hs}</div><p style="margin:10px 0 0"><b>${t("cond")}:</b> ${esc(m.cond[L])}</p></section>
   </div>
   <section class="card" id="s-cert"><h2>${t("cert")}</h2><p>${esc(m.cert)}</p><div class="btns"><a class="btn ghost" href="${m.pdf}">${t("pdf")}</a></div></section>
   <section class="card" id="s-buy"><h2>${t("shopsT")}</h2>${m.buy ? `<p class="note">${esc(m.buy[L])}</p>` : ""}${window.PAID && window.PAID[m.id] ? (q => `<div class="paid"><b>${t("paidT")} · ${q.src[L]}</b><span><bdi>${q.p.toFixed(2)} SAR</bdi> ${t("paidPre")}</span><span>${q.how[L]} <bdi>${q.n.toFixed(2)} SAR</bdi></span></div>`)(window.PAID[m.id]) : ""}<p class="note">${t("shopNote")}</p>
    <div class="shops">${m.shops.map(k => `<a class="shop" href="${window.SHOPS[k].url}"><span>${esc(window.SHOPS[k][L])}</span><b>${L === "ar" ? "الخريطة" : "Map"} ↗</b></a>`).join("")}</div></section>
   <section class="card use"><h2>${t("team")}</h2>${m.use.part.length ? "" : `<span class="stamp" style="color:var(--acc)">${t("notUsed")}</span>`}
    ${useSvg(m.use.part)}<p>${esc(m.use[L])}</p><div class="btns"><a class="btn ghost" href="projects.html">${t("projects")} →</a></div></section>
   ${(() => { const i = M.indexOf(m), p = M[(i + 5) % 6], n = M[(i + 1) % 6]; return `<nav class="pn"><a class="card" href="${p.id}.html"><small>${t("prev")}</small><b>${esc(p.name)}</b></a><a class="card" href="${n.id}.html"><small>${t("next")}</small><b>${esc(n.name)}</b></a></nav>`; })()}
   <a class="fab" href="index.html"><svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M1 1h6v6H1zM9 1h6v6H9zM1 9h6v6H1zM9 9h6v6H9z"/></svg>${t("allMats")}</a>
   <p class="foot"><a href="projects.html">${t("madeBy")}</a><br>${t("credit")}<br>${t("updated")}</p>
  </main>`;
}

function renderIndex() {
  document.title = t("title");
  const rows = M.map(m => `<tr><td><a href="${m.id}.html">${esc(m.name)}</a></td><td class="n">${m.rho}</td><td class="n">${m.uts.v}${m.uts.std ? "*" : ""}</td><td class="n">${m.ys.v ?? "-"}${m.ys.std ? "*" : ""}</td><td class="n">${m.el.v ?? "~0"}${m.el.std ? "*" : ""}</td><td class="n">${Math.round(spec(m))}</td></tr>`).join("");
  const guide = [
   [{en:"Shafts, gears, axles", ar:"أعمدة، تروس، محاور"}, "c45e", "aisi4140"],
   [{en:"Housings, machine bases", ar:"أغطية وقواعد الآلات"}, "cast-iron", null],
   [{en:"Welded frames, plates", ar:"هياكل ملحومة وألواح"}, "a36", null],
   [{en:"Wet, food or dusty parts (no rust)", ar:"قطع مع ماء أو أكل أو غبار (بدون صدأ)"}, "ss304", null],
   [{en:"Light parts, moving frames", ar:"قطع خفيفة وهياكل متحركة"}, "alu6082", null]];
  const nm = id => { const m = M.find(x => x.id === id); return `<a href="${id}.html">${esc(m.name)}</a>`; };
  document.getElementById("app").innerHTML = `
  <header class="hero">${header(false)}<div class="pass" style="grid-template-columns:1fr"><div><span class="stamp">6 MATERIALS · REAL CERTIFICATES</span><h1>${t("title")}</h1><div class="std">${t("refSub")}</div>${credit()}</div></div></header>
  <main>
<a class="card teamcard top" href="projects.html"><div><span class="stamp" style="color:var(--acc)">TEAM 4 · MENG 410</span><h2 style="margin-top:8px">${t("projects")}</h2>
<ul class="pl">${P.map(p => `<li><b>${p.code[L]}</b> ${p.title[L]}</li>`).join("")}</ul><p class="note" style="margin:4px 0 0">${t("supervisor")}: <bdi>${esc(window.TEAM.supervisor)}</bdi></p></div><b>${t("open")} ${L === "ar" ? "←" : "→"}</b></a>
   <section class="tiles">${M.map(m => `<a class="tile" href="${m.id}.html">${disc(m, false)}<b>${esc(m.name)}</b><span>${m.fam[L]}</span></a>`).join("")}</section>
   <section class="card"><h2>${t("guide")}</h2><div class="scroll"><table class="tbl">${guide.map(([p, a, b]) => `<tr><td>${p[L]}</td><td>${nm(a)}${b ? " · " + nm(b) : ""}</td></tr>`).join("")}</table></div></section>
   <section class="card"><h2>${t("map")}</h2><p class="note">${t("mapNote")}</p><div class="fig" id="map"><svg></svg></div></section>
   <section class="card"><h2>${t("all")}</h2><div class="scroll"><table class="tbl"><tr><th></th><th>${t("density")}<br>g/cm³</th><th>${t("uts")}<br>MPa</th><th>${t("ys")}<br>MPa</th><th>${t("el")}<br>%</th><th>${t("spec")}</th></tr>${rows}</table></div><p class="note">${t("std")}</p></section>
   <section class="card"><h2>${t("shopsT")}</h2><p class="note">${t("shopNote")}</p><div class="shops">${Object.values(window.SHOPS).map(s => `<a class="shop" href="${s.url}"><span>${esc(s[L])}</span><b>${L === "ar" ? "الخريطة" : "Map"} ↗</b></a>`).join("")}</div></section>
   <p class="foot">${t("madeBy")}<br>${t("credit")}<br>${t("updated")}</p>
  </main>`;
}

const P = [
 { code:{en:"Project 2",ar:"المشروع 2"}, period:{en:"16 Sep to 22 Oct 2026",ar:"16 سبتمبر إلى 22 أكتوبر 2026"}, title:{en:"Three-Stage Helical Speed Reducer", ar:"صندوق تروس حلزوني بثلاث مراحل"},
   sum:{en:["Client brief: reduce 1500 rpm to 50 rpm (30:1) and transmit 7.5 kW in three stages.","Four options were compared with a KTDA. The three-stage helical gearbox won with 810 points.","Baldor 15 kW motor, helical gears with modules 2.5, 3 and 5 mm (29/90, 26/81, 23/71 teeth).","C45E shafts and gears, SKF 6207, 6308, 6312 and 6217 bearings, cast iron A48 housing, A36 baseplate.","Hand calculations checked with MITCalc and SolidWorks Simulation. Estimated cost 6,664 SAR (prices of Oct 2026)."],
        ar:["المطلوب: تخفيض السرعة من 1500 إلى 50 لفة/دقيقة (30:1) ونقل 7.5 كيلوواط على ثلاث مراحل.","قارنّا أربعة خيارات بطريقة KTDA، وفاز صندوق التروس الحلزوني بثلاث مراحل بـ 810 نقطة.","موتور Baldor بقدرة 15 كيلوواط، وتروس حلزونية بموديول 2.5 و3 و5 مم (29/90، 26/81، 23/71 سن).","أعمدة وتروس C45E، ورولمانات SKF 6207 و6308 و6312 و6217، وغطاء حديد زهر A48، وقاعدة A36.","الحسابات اليدوية تحققنا منها بـ MITCalc ومحاكاة SolidWorks. التكلفة التقديرية 6,664 ريال (أسعار أكتوبر 2026)."]},
   files:[["P2_Final_Report_Team4_part1.pdf",{en:"Report part 1 (pages 1 to 60)",ar:"التقرير جزء 1 (صفحات 1 إلى 60)"}],["P2_Final_Report_Team4_part2.pdf",{en:"Report part 2 (pages 61 to 120)",ar:"التقرير جزء 2 (صفحات 61 إلى 120)"}],["P2_Final_Report_Team4_part3.pdf",{en:"Report part 3 (pages 121 to 170)",ar:"التقرير جزء 3 (صفحات 121 إلى 170)"}],["P2_Final_Report_Team4_part4.pdf",{en:"Report part 4 (pages 171 to 195)",ar:"التقرير جزء 4 (صفحات 171 إلى 195)"}],["P2_Final_Report_Team4_part5.pdf",{en:"Report part 5 (pages 196 to 223)",ar:"التقرير جزء 5 (صفحات 196 إلى 223)"}],
     ["P2_Final_Presentation_Team4_part1.pdf",{en:"Presentation part 1 (slides 1 to 25)",ar:"العرض جزء 1 (شرائح 1 إلى 25)"}],["P2_Final_Presentation_Team4_part2.pdf",{en:"Presentation part 2 (slides 26 to 50)",ar:"العرض جزء 2 (شرائح 26 إلى 50)"}],["P2_Final_Presentation_Team4_part3.pdf",{en:"Presentation part 3 (slides 51 to 75)",ar:"العرض جزء 3 (شرائح 51 إلى 75)"}],
     ["P2_Final_Presentation_Team4.pptx",{en:"Presentation (PowerPoint)",ar:"العرض (باوربوينت)"}],
["P2_Final_Poster_Team4.pdf",{en:"Final poster (PDF)",ar:"البوستر النهائي (PDF)"}]] },
 { code:{en:"Project 3",ar:"المشروع 3"}, period:{en:"Oct to Dec 2026 (final presentation 6 Dec 2026)",ar:"أكتوبر إلى ديسمبر 2026 (العرض النهائي 6 ديسمبر 2026)"}, title:{en:"Hajj Pebble Bag Machine", ar:"آلة تعبئة حصى الجمرات"},
   sum:{en:["A machine that sorts new gravel and fills bags of 7 pebbles (8 to 18 mm) for Hajj pilgrims.","Target: at least 350 bags per hour, which is 2,450 pebbles per hour.","An inclined rotating drum screen (Ø600 × 1800 mm, 4°, 22 rpm) made of perforated stainless steel 304 sorts the stones.","A gearmotor and a spur gear pair (m = 3 mm, 20/75 teeth) turn the drum. A ready sensor, counter and solenoid gate put 7 pebbles in each bag.","Estimated cost 9,030 SAR (Nov 2026) plus the gearmotor quote."],
        ar:["آلة تفرز الحصى الجديد وتعبّي أكياس فيها 7 حصيات (8 إلى 18 مم) لحجاج بيت الله.","الهدف: 350 كيس في الساعة على الأقل، يعني 2,450 حصاة في الساعة.","درم دوّار مائل (قطر 600 مم وطول 1800 مم، ميل 4°، 22 لفة/دقيقة) من ستانلس 304 مثقب يفرز الحصى.","موتور مع مخفض وزوج تروس عدلة (موديول 3 مم، 20/75 سن) يدوّرون الدرم. حساس وعداد وبوابة كهربائية جاهزة تحط 7 حصيات في كل كيس.","التكلفة التقديرية 9,030 ريال (نوفمبر 2026) بالإضافة لعرض سعر الموتور."]},
   videos:[["P3_Intro_Video.mp4",{en:"Intro video",ar:"فيديو تعريفي"}],["P3_Machine_Explainer.mp4",{en:"How the machine works",ar:"كيف تشتغل الآلة"}]],
   files:[["P3_Final_Report_Team4_part1.pdf",{en:"Report part 1 (pages 1 to 68)",ar:"التقرير جزء 1 (صفحات 1 إلى 68)"}],["P3_Final_Report_Team4_part2.pdf",{en:"Report part 2 (pages 69 to 117)",ar:"التقرير جزء 2 (صفحات 69 إلى 117)"}],["P3_Final_Report_Team4_part3.pdf",{en:"Report part 3 (pages 118 to 143)",ar:"التقرير جزء 3 (صفحات 118 إلى 143)"}],["P3_Final_Report_Team4_part4.pdf",{en:"Report part 4 (pages 144 to 217)",ar:"التقرير جزء 4 (صفحات 144 إلى 217)"}],
["P3_Final_Presentation_Team4_part1.pdf",{en:"Presentation part 1 (slides 1 to 34)",ar:"العرض جزء 1 (شرائح 1 إلى 34)"}],["P3_Final_Presentation_Team4_part2.pdf",{en:"Presentation part 2 (slides 35 to 68)",ar:"العرض جزء 2 (شرائح 35 إلى 68)"}],["P3_Final_Presentation_Team4.pptx",{en:"Presentation (PowerPoint)",ar:"العرض (باوربوينت)"}],["P3_Final_Poster_Team4.pdf",{en:"Final poster (PDF)",ar:"البوستر النهائي (PDF)"}]] }];

function renderProjects() {
  document.title = t("projects") + " | Team 4";
  const T4 = window.TEAM;
  document.getElementById("app").innerHTML = `
  <header class="hero">${header(true)}<div class="pass" style="grid-template-columns:1fr"><div><span class="stamp">MENG 410 · KAU</span><h1>${t("projects")}</h1><div class="std">${t("madeBy")}</div>${credit(false)}</div></div></header>
  <main>
   <section class="card"><h2>${t("members")}</h2><p class="note">${t("supervisor")}: <b>${T4.supervisor}</b></p>
    <div class="team">${T4.members.map((n, i) => `<div class="mem${i === 0 ? " lead" : ""}"><span>${i + 1}</span><div><b>${esc(n)}</b><small>ID ${T4.ids[i]}</small></div>${i === 0 ? `<em>${t("leader")}</em>` : ""}</div>`).join("")}</div></section>
   ${P.map(p => `<section class="card"><span class="stamp" style="color:var(--acc)">${p.code[L]}</span><h2 style="margin-top:8px">${p.title[L]}</h2><p class="note">${t("period")}: ${p.period[L]}</p>
    <h3 class="h3">${t("summary")}</h3><ul class="sum">${p.sum[L].map(s => `<li>${esc(s)}</li>`).join("")}</ul>
    ${p.videos ? `<h3 class="h3">${t("videos")}</h3><div class="vids">${p.videos.map(([f, n]) => `<figure><video controls playsinline preload="metadata" src="files/${f}"></video><figcaption>${n[L]}</figcaption></figure>`).join("")}</div>` : ""}<h3 class="h3">${t("files")}</h3>${p.files.length ? `<div class="btns">${p.files.map(([f, n]) => `<a class="btn ghost" href="files/${f}">${n[L]}</a>`).join("")}</div>` : `<p class="note">${t("soon")}</p>`}</section>`).join("")}
   <p class="foot">${t("madeBy")}<br>${t("credit")}<br>${t("updated")}</p>
  </main>`;
}

function render() {
  root.lang = L; root.dir = L === "ar" ? "rtl" : "ltr";
  document.body.dataset.m === "projects" ? renderProjects() : cur ? renderMat(cur) : renderIndex();
  const mp = document.getElementById("map");
  if (mp) { const draw = () => mapSvg(mp, cur && cur.id); draw(); new ResizeObserver(draw).observe(mp); }
  requestAnimationFrame(() => setTimeout(() => document.querySelectorAll(".fill").forEach(f => f.style.width = f.dataset.w + "%"), 60));
  document.getElementById("lang").onclick = () => { L = L === "en" ? "ar" : "en"; try { localStorage.setItem("t4lang", L); } catch (e) {} render(); };
}
render();
}
