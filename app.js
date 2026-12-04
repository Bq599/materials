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

function header(extra) {
  return `<div class="top"><a href="index.html">${extra ? "← " + t("all") : t("sub")}</a><button class="lang" id="lang">${t("lang")}</button></div>`;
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
    <div class="chips"><span class="chip">${t("sample")}: <b><bdi>Ø${m.sample.d} × ${m.sample.l} mm</bdi></b></span><span class="chip">${t("weight")}: <b><bdi>${m.kg.toFixed(2)} kg</bdi></b></span><span class="chip">${t("density")}: <b><bdi>${m.rho} g/cm³</bdi></b></span></div></div>
    ${disc(m, true)}</div></header>
  <main>
   <div class="grid2">
    <section class="card"><h2>${t("map")}</h2><p class="note">${t("mapNote")}</p><div class="fig" id="map"><svg></svg></div></section>
    <section class="card"><h2>${t("props")}</h2>
     ${gauge(t("uts"), m.uts.v, maxUts, m.uts.txt, m.uts.std)}${gauge(t("ys"), m.ys.v, maxYs, m.ys.txt, m.ys.std)}${gauge(t("el"), m.el.v, maxEl, m.el.txt, m.el.std)}
     ${gauge(t("spec"), spec(m), spec(specRank[0]), "#" + rank + "/6 · " + Math.round(spec(m)) + " MPa/(g/cm³)")}
     ${m.hard !== "-" ? `<div class="gauge"><div class="lbl"><span>${t("hard")}</span><b>${esc(m.hard)}</b></div></div>` : ""}
     ${anyStd ? `<p class="note">${t("std")}</p>` : ""}</section>
   </div>
   <section class="card use"><h2>${t("use")}</h2>${m.use.part.length ? "" : `<span class="stamp" style="color:var(--acc)">${t("notUsed")}</span>`}
    ${useSvg(m.use.part)}<p>${esc(m.use[L])}</p><div class="fact"><b>${t("fact")}:</b> ${esc(m.fact[L])}</div></section>
   <div class="grid2">
    <section class="card"><h2>${t("chem")}</h2><div class="chem">${m.chem.map(([s, v]) => `<div class="el"><span class="sym">${s}</span><div class="track"><div class="fill" data-w="${v / cmax * 100}"></div></div><span class="v">${v}</span></div>`).join("")}</div></section>
    <section class="card"><h2>${t("heat")}</h2><div class="heat">${hs}</div><p style="margin:10px 0 0"><b>${t("cond")}:</b> ${esc(m.cond[L])}</p></section>
   </div>
   <section class="card"><h2>${t("cert")}</h2><p>${esc(m.cert)}</p>
    <h2 style="margin-top:12px">${t("bought")}</h2>${m.buy ? `<p>${esc(m.buy[L])}</p>` : ""}
    <div class="btns">${m.shop ? `<a class="btn" href="${window.SHOP}">${t("openMap")}</a>` : ""}<a class="btn ghost" href="${m.pdf}">${t("pdf")}</a><a class="btn ghost" href="index.html">${t("all")}</a></div></section>
   <p class="foot">MENG 410 · Team 4 · King Abdulaziz University</p>
  </main>`;
}

function renderIndex() {
  document.title = t("title");
  const rows = M.map(m => `<tr><td><a href="${m.id}.html">${esc(m.name)}</a></td><td class="n">${m.rho}</td><td class="n">${m.uts.v}${m.uts.std ? "*" : ""}</td><td class="n">${m.ys.v ?? "-"}${m.ys.std ? "*" : ""}</td><td class="n">${m.el.v ?? "~0"}${m.el.std ? "*" : ""}</td><td class="n">${Math.round(spec(m))}</td></tr>`).join("");
  document.getElementById("app").innerHTML = `
  <header class="hero">${header(false)}<div class="pass" style="grid-template-columns:1fr"><div><span class="stamp">6 MATERIALS</span><h1>${t("title")}</h1><div class="std">${t("intro")}</div></div></div></header>
  <main>
   <section class="tiles">${M.map(m => `<a class="tile" href="${m.id}.html">${disc(m, false)}<b>${esc(m.name)}</b><span>${m.fam[L]}</span></a>`).join("")}</section>
   <section class="card"><h2>${t("map")}</h2><p class="note">${t("mapNote")}</p><div class="fig" id="map"><svg></svg></div></section>
   <section class="card"><h2>${t("all")}</h2><div class="scroll"><table class="tbl"><tr><th></th><th>${t("density")}<br>g/cm³</th><th>${t("uts")}<br>MPa</th><th>${t("ys")}<br>MPa</th><th>${t("el")}<br>%</th><th>${t("spec")}</th></tr>${rows}</table></div><p class="note">${t("std")}</p></section>
   <p class="foot">MENG 410 · Team 4 · King Abdulaziz University</p>
  </main>`;
}

function render() {
  root.lang = L; root.dir = L === "ar" ? "rtl" : "ltr";
  cur ? renderMat(cur) : renderIndex();
  const mp = document.getElementById("map");
  if (mp) { const draw = () => mapSvg(mp, cur && cur.id); draw(); new ResizeObserver(draw).observe(mp); }
  requestAnimationFrame(() => setTimeout(() => document.querySelectorAll(".fill").forEach(f => f.style.width = f.dataset.w + "%"), 60));
  document.getElementById("lang").onclick = () => { L = L === "en" ? "ar" : "en"; try { localStorage.setItem("t4lang", L); } catch (e) {} render(); };
}
render();
}
