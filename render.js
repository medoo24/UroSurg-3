/* Reusable presentation components. No application state belongs here. */
(() => {
  "use strict";
  const escapeHTML = value => String(value).replace(/[&<>'"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;","'":"&#39;",'"':"&quot;"})[c]);
  const section = (title, body, note = "", extraClass = "") => `
    <section class="section-block speech-unit ${extraClass}">
      <div class="section-heading"><div><h2>${title}</h2>${note ? `<p>${note}</p>` : ""}</div></div>
      ${body}
    </section>`;
  const cards = items => `<div class="section-grid ${items.length >= 4 ? "four" : items.length === 3 ? "three" : ""}">${items.map(item => `
    <article class="mini-card speech-unit ${item.className || ""}">
      <span class="icon-badge" aria-hidden="true">${item.icon || "•"}</span>
      <h3>${item.title}</h3>${item.body}
    </article>`).join("")}</div>`;
  const callout = (title, body, type = "info") => `<aside class="callout ${type} speech-unit"><h3>${title}</h3>${typeof body === "string" && !body.trim().startsWith("<") ? `<p>${body}</p>` : body}</aside>`;
  const table = (headers, rows, caption = "") => `<div class="table-wrap speech-unit"><table>${caption ? `<caption class="sr-only">${caption}</caption>` : ""}<thead><tr>${headers.map(h=>`<th scope="col">${h}</th>`).join("")}</tr></thead><tbody>${rows.map(row=>`<tr>${row.map((cell,i)=>`<td${i===0?' data-label="'+escapeHTML(headers[i])+'"':''}>${cell}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  const bullets = items => `<ul class="clean-list">${items.map(item=>`<li>${item}</li>`).join("")}</ul>`;
  const numbered = items => `<ol class="clean-list">${items.map(item=>`<li>${item}</li>`).join("")}</ol>`;
  const flow = items => `<div class="flow speech-unit">${items.map(item=>`<div class="flow-step"><strong>${item.title}</strong><span>${item.body}</span></div>`).join("")}</div>`;
  const routeLinks = items => `<div class="choice-row interactive-only">${items.map(item=>`<button class="secondary-button" type="button" data-route="${item[0]}">${item[1]} →</button>`).join("")}</div>`;
  const badge = (text, tone="") => `<span class="badge ${tone}">${text}</span>`;
  const stats = items => `<div class="section-grid ${items.length >= 4 ? "four" : items.length === 3 ? "three" : ""}">${items.map(item=>`<div class="mini-card stat-card"><strong>${item.value}</strong><span>${item.label}</span></div>`).join("")}</div>`;
  const compareBars = items => `<div class="compare-bars speech-unit">${items.map(item=>`<div class="compare-row"><strong>${item.label}</strong><div class="compare-track" aria-hidden="true"><span style="width:${item.value}%"></span></div><span>${item.note}</span></div>`).join("")}</div>`;
  const urinaryDiagram = () => `<div class="heart-diagram urinary-diagram" aria-label="Simplified kidney and urinary tract developmental map">
    <svg viewBox="0 0 620 390" role="img" aria-labelledby="urinaryTitle urinaryDesc">
      <title id="urinaryTitle">Congenital urinary tract anomaly map</title>
      <desc id="urinaryDesc">Two kidneys, ureters, bladder, urachus and urethra are shown with labels for number and structure, position and fusion, drainage, termination, and outlet anomalies.</desc>
      <defs>
        <linearGradient id="kidneyFill" x1="0" x2="1"><stop offset="0" stop-color="#f7c89d"/><stop offset="1" stop-color="#c97845"/></linearGradient>
        <linearGradient id="bladderFill" x1="0" x2="1"><stop offset="0" stop-color="#d9f0ef"/><stop offset="1" stop-color="#77b9b3"/></linearGradient>
        <filter id="softShadow"><feDropShadow dx="0" dy="8" stdDeviation="10" flood-opacity=".16"/></filter>
      </defs>
      <path d="M165 65c-45 0-73 35-70 85 3 48 37 76 76 68 25-5 37-24 35-53-2-24 1-47 14-65-12-23-31-35-55-35Z" fill="url(#kidneyFill)" stroke="currentColor" stroke-width="3" filter="url(#softShadow)"/>
      <path d="M455 65c45 0 73 35 70 85-3 48-37 76-76 68-25-5-37-24-35-53 2-24-1-47-14-65 12-23 31-35 55-35Z" fill="url(#kidneyFill)" stroke="currentColor" stroke-width="3" filter="url(#softShadow)"/>
      <path d="M201 166c19 20 25 50 20 94-3 28 5 52 35 67" fill="none" stroke="#d6aa5c" stroke-width="8" stroke-linecap="round"/>
      <path d="M419 166c-19 20-25 50-20 94 3 28-5 52-35 67" fill="none" stroke="#d6aa5c" stroke-width="8" stroke-linecap="round"/>
      <path d="M255 292c28-18 82-18 110 0 14 9 18 42 7 61-10 18-32 28-62 28s-52-10-62-28c-11-19-7-52 7-61Z" fill="url(#bladderFill)" stroke="currentColor" stroke-width="3" filter="url(#softShadow)"/>
      <path d="M310 291V216" stroke="#8e6db3" stroke-width="7" stroke-linecap="round" stroke-dasharray="10 8"/>
      <path d="M310 380v-44" stroke="#6c8f95" stroke-width="8" stroke-linecap="round"/>
      <g class="valve-label">
        <text x="70" y="42">NUMBER / STRUCTURE</text><text x="88" y="236">POSITION / FUSION</text>
        <text x="395" y="42">DRAINAGE</text><text x="420" y="236">TERMINATION</text><text x="274" y="210">URACHUS</text><text x="280" y="373">OUTLET</text>
      </g>
      <g fill="currentColor" font-size="13" font-weight="700">
        <text x="105" y="270">ectopia · horseshoe</text><text x="390" y="270">duplex · ectopic ureter</text>
        <text x="42" y="20">agenesis · dysplasia · cystic disease</text><text x="385" y="20">PUJ · ureterocele · megaureter</text>
      </g>
    </svg></div>`;
  const assessmentCaution = () => callout("Anatomy is only the first layer", "Congenital urinary anomalies are interpreted by combining anatomy, symptoms, infection risk, drainage, reflux, differential renal function, the condition of the opposite kidney, and longitudinal change. One scan rarely answers every question.", "warning");
  window.VHLabUI = {escapeHTML, section, cards, callout, table, bullets, numbered, flow, routeLinks, badge, stats, compareBars, urinaryDiagram, heartDiagram:urinaryDiagram, assessmentCaution, severityCaution:assessmentCaution};
})();
