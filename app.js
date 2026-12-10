// Renders content.js into the page. You normally only need to edit content.js.
const S = SITE;
const $ = (id) => document.getElementById(id);
const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const img = (name, cls = "") => name ? `<img class="${cls}" src="assets/img/${name}.webp" alt="" loading="lazy">` : "";
const ext = (href, label) => href ? `<a class="link" href="${esc(href)}" target="_blank" rel="noopener">${esc(label)} ↗</a>` : "";
const fill = (id, items, fn) => { $(id).innerHTML = items.map(fn).join(""); };

const ICONS = {
  email: '<path d="M3 5h18v14H3z" fill="none" stroke="currentColor" stroke-width="2"/><path d="m3 6 9 7 9-7" fill="none" stroke="currentColor" stroke-width="2"/>',
  linkedin: '<path fill="currentColor" d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM10 9h3.8v1.7h.05c.53-1 1.83-2.05 3.77-2.05C21.6 8.65 22 11.2 22 14.5V21h-4v-5.8c0-1.4-.03-3.2-1.95-3.2-1.95 0-2.25 1.52-2.25 3.1V21h-4z"/>',
  github: '<path fill="currentColor" d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.1-1.47-1.1-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.3 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2z"/>',
  scholar: '<path fill="currentColor" d="M12 3 1 9l11 6 9-4.9V17h2V9zM5 13.2v3.6L12 21l7-4.2v-3.6L12 17z"/>',
  tensortonic: '<path fill="currentColor" d="M4 5h16v3h-6.5v11h-3V8H4z"/>'
};
const LABELS = { email: "Email", linkedin: "LinkedIn", github: "GitHub", scholar: "Google Scholar", tensortonic: "TensorTonic" };
const social = Object.entries(S.links).map(([k, href]) =>
  `<a href="${esc(href)}" ${k === "email" ? "" : 'target="_blank" rel="noopener"'} aria-label="${LABELS[k]}" title="${LABELS[k]}"><svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">${ICONS[k]}</svg></a>`).join("");

// hero
$("name").textContent = S.name;
$("role").textContent = S.role;
$("tagline").textContent = S.tagline;
$("photo").src = S.photo;
$("about").innerHTML = S.about.map((p) => `<p>${esc(p)}</p>`).join("");
$("cv").href = S.resume;
$("mail").href = S.links.email;
$("social").innerHTML = $("social2").innerHTML = social;
fill("stats", S.highlights, (h) => `<div class="stat"><strong>${esc(h.big)}</strong><span>${esc(h.small)}</span></div>`);

// experience
const entry = (e) => `<article class="entry">${img(e.img, "logo")}<div>
  <h4>${esc(e.title)}</h4>${e.org ? `<p class="muted">${esc(e.org)}</p>` : ""}${e.desc ? `<p>${esc(e.desc)}</p>` : ""}
  <p class="meta">${esc(e.date)}${e.place ? " · " + esc(e.place) : ""}</p>
  ${e.points ? `<ul class="points">${e.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>` : ""}${ext(e.cert, e.certLabel || "Certificate")}</div></article>`;
fill("work", S.work, entry);
fill("education", S.education, entry);
fill("internships", S.internships, entry);

// research
fill("papers", S.papers, (p) => `<article class="row">${img(p.img, "thumb")}<div>
  <h4>${esc(p.title)}</h4><p class="muted">${esc(p.authors)}</p><p class="meta">${esc(p.venue)}</p>${ext(p.link, "Read")}</div></article>`);
fill("conferences", S.conferences, (c) => `<article class="card">${img(c.img, "cover")}<div class="pad">
  <h4>${esc(c.title)}</h4><p>${esc(c.desc)}</p>${ext(c.cert, "Certificate")}</div></article>`);

// projects with filter tabs
const CAT = { genai: "Gen AI & Agents", edge: "Edge AI & Robotics", iot: "IoT & Networks" };
fill("projectGrid", S.projects, (p) => `<article class="card" data-cat="${p.cat}">${p.img ? img(p.img, "cover") : `<div class="cover blank ${p.cat}"><span>${esc(p.title)}</span></div>`}<div class="pad">
  <span class="chip">${CAT[p.cat]}</span><h4>${esc(p.title)}</h4>${p.tags ? `<p class="meta">${esc(p.tags)}</p>` : ""}<p>${esc(p.desc)}</p>${ext(p.link, p.label || "Link")}</div></article>`);
fill("skills", S.skills, (s) => `<div class="skill"><h4>${esc(s.group)}</h4><p>${s.items.split(",").map((i) => `<span class="tag">${esc(i.trim())}</span>`).join("")}</p></div>`);
$("tabs").addEventListener("click", (ev) => {
  const b = ev.target.closest("button"); if (!b) return;
  $("tabs").querySelectorAll("button").forEach((x) => x.setAttribute("aria-selected", x === b));
  $("projectGrid").querySelectorAll(".card").forEach((c) => { c.hidden = b.dataset.cat !== "all" && c.dataset.cat !== b.dataset.cat; });
});

// achievements, engagements, certifications
fill("achievements", S.achievements, (a) => `<article class="card">${img(a.img, "cover")}<div class="pad"><p>${esc(a.text)}</p>${ext(a.cert, "Certificate")}</div></article>`);
fill("hackathons", S.hackathons, (h) => `<figure class="tile">${img(h.img)}<figcaption>${esc(h.text)}</figcaption></figure>`);
fill("workshops", S.workshops, (w) => `<li>${esc(w.text)} ${ext(w.link, "Certificate")}</li>`);
fill("clubs", S.clubs, (c) => `<article class="row small">${img(c.img, "logo")}<p>${esc(c.text)}</p></article>`);
fill("certs", S.certifications, (c) => `<a class="cert" href="${esc(c.link)}" target="_blank" rel="noopener"><span class="meta">${esc(c.issuer)}</span><strong>${esc(c.text)}</strong><span class="link">Verify ↗</span></a>`);

// gallery
const frame = (v) => `<figure class="video"><div class="ratio"><iframe src="${esc(v.embed)}" title="${esc(v.text)}" loading="lazy" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe></div><figcaption>${esc(v.text)}</figcaption></figure>`;
fill("videos", S.videos, frame);
fill("posters", S.posters, frame);
fill("photos", S.photos, (p) => `<button class="ph" aria-label="Open photo">${img(p)}</button>`);
const lb = $("lightbox");
$("photos").addEventListener("click", (ev) => {
  const b = ev.target.closest(".ph"); if (!b) return;
  lb.querySelector("img").src = b.querySelector("img").src; lb.showModal();
});
lb.addEventListener("click", (ev) => { if (ev.target !== lb.querySelector("img")) lb.close(); });

// footer
$("year").textContent = new Date().getFullYear();
