// Renders content.js into the page. You normally only need to edit content.js.
const S = SITE;
const $ = (id) => document.getElementById(id);
const esc = (s = "") => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const img = (name, cls = "", alt = "") => name ? `<img class="${cls}" src="assets/img/${name}.webp" alt="${esc(alt)}" loading="lazy">` : "";
const ext = (href, label) => href ? `<a class="link" href="${esc(href)}" target="_blank" rel="noopener">${esc(label)} ↗</a>` : "";
const fill = (id, items, fn) => { $(id).innerHTML = items.map(fn).join(""); };
const ME = "Sandeep Kodam";
const authors = (a) => esc(a).replace(ME, `<strong>${ME}</strong>`);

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

// about
$("name").textContent = S.name;
$("role").textContent = S.role;
$("photo").src = S.photo;
$("about").innerHTML = S.about.map((p) => `<p>${esc(p)}</p>`).join("");
fill("interests", S.interests, (i) => `<li>${esc(i)}</li>`);
$("cv").href = S.resume;
$("mail").href = S.links.email;
$("social").innerHTML = $("social2").innerHTML = social;
fill("stats", S.highlights, (h) => `<div class="stat"><strong>${esc(h.big)}</strong><span>${esc(h.small)}</span></div>`);
fill("newsList", S.news, (n) => `<li><span class="when">${esc(n.date)}</span><span>${esc(n.text)} ${ext(n.link, "Link")}</span></li>`);

// experience & education: concise entries; details stay in the CV
const role = (e) => `<article class="exp">${img(e.img, "logo", e.org)}<div>
  <div class="exp-head"><h4>${esc(e.title)} <span class="at">· ${esc(e.org)}</span></h4><span class="meta">${esc(e.date)}${e.place ? " · " + esc(e.place) : ""}</span></div>
  <p>${esc(e.summary)}</p>${e.points ? `<ul class="points">${e.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>` : ""}</div></article>`;
fill("work", S.work, role);
fill("education", S.education, role);
fill("internships", S.internships, (i) => `<li><span class="meta when">${esc(i.date)}</span><span><strong>${esc(i.title)}</strong>, ${esc(i.org)}: ${esc(i.summary)} ${ext(i.cert, i.certLabel || "Certificate")}</span></li>`);

// publications, grouped by status
const GROUPS = [["published", "Journal & conference papers"], ["review", "Under review & in preparation"], ["thesis", "Thesis"]];
$("papers").innerHTML = GROUPS.map(([key, label]) => {
  const items = S.papers.filter((p) => p.status === key || (key === "review" && p.status === "prep"));
  return items.length ? `<h3>${label}</h3>` + items.map((p) => `<article class="pub">${img(p.img, "thumb", "")}<div>
    <span class="venue">${esc(p.tag)}${p.year ? " " + esc(p.year) : ""}</span>
    <h4>${esc(p.title)}</h4><p class="authors">${authors(p.authors)}</p><p class="meta"><em>${esc(p.venue)}</em>${p.year ? ", " + esc(p.year) : ""}</p>
    <p class="badges">${Object.entries(p.links || {}).map(([k, v]) => `<a href="${esc(v)}" target="_blank" rel="noopener">${esc(k)}</a>`).join("")}</p></div></article>`).join("") : "";
}).join("");
fill("talks", S.talks, (t) => `<li><span class="when">${esc(t.date)}</span><span>${esc(t.text)} ${ext(t.link, t.label || "Link")}</span></li>`);

// projects: "Selected" tab shows featured ones
const CAT = { genai: "Gen AI & Agents", edge: "Edge AI & Robotics", iot: "IoT & Networks" };
fill("projectGrid", S.projects, (p) => `<article class="card" data-cat="${p.cat}" data-featured="${!!p.featured}">${p.img ? img(p.img, "cover", p.title) : `<div class="cover blank ${p.cat}"><span>${esc(p.title)}</span></div>`}<div class="pad">
  <span class="chip">${CAT[p.cat]}</span><h4>${esc(p.title)}</h4>${p.tags ? `<p class="meta">${esc(p.tags)}</p>` : ""}<p>${esc(p.desc)}</p>${ext(p.link, p.label || "Link")}</div></article>`);
const showCat = (cat) => $("projectGrid").querySelectorAll(".card").forEach((c) => {
  c.hidden = !(cat === "all" || (cat === "featured" ? c.dataset.featured === "true" : c.dataset.cat === cat));
});
showCat("featured");
$("tabs").addEventListener("click", (ev) => {
  const b = ev.target.closest("button"); if (!b) return;
  $("tabs").querySelectorAll("button").forEach((x) => x.setAttribute("aria-selected", x === b));
  showCat(b.dataset.cat);
});
fill("skills", S.skills, (s) => `<div class="skill"><h4>${esc(s.group)}</h4><p>${s.items.split(",").map((i) => `<span class="tag">${esc(i.trim())}</span>`).join("")}</p></div>`);

// awards, certifications, activities
fill("awardList", S.awards, (a) => `<article class="card">${img(a.img, "cover", a.text)}<div class="pad"><span class="chip">${esc(a.year)}</span><p>${esc(a.text)}</p>${ext(a.cert, "Certificate")}</div></article>`);
fill("certs", S.certifications, (c) => `<a class="cert" href="${esc(c.link)}" target="_blank" rel="noopener"><span class="meta">${esc(c.issuer)}</span><strong>${esc(c.text)}</strong><span class="link">Verify ↗</span></a>`);
fill("hackathons", S.hackathonTiles, (h) => `<figure class="tile">${img(h.img, "", h.text)}<figcaption>${esc(h.text)}</figcaption></figure>`);
fill("communities", S.communities, (c) => `<article class="row small">${img(c.img, "logo", "")}<p>${esc(c.text)}</p></article>`);
fill("workshops", S.workshops, (w) => `<li>${esc(w.text)} ${ext(w.link, "Certificate")}</li>`);

// media: videos + photo gallery (first 8 photos, then "Show all")
fill("videos", S.videos, (v) => `<figure class="video"><div class="ratio"><iframe src="${esc(v.embed)}" title="${esc(v.text)}" loading="lazy" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe></div><figcaption>${esc(v.text)}</figcaption></figure>`);
const SHOW = 8;
fill("photos", S.photos, (p, i) => `<button class="ph" aria-label="Open photo" ${i >= SHOW ? "hidden" : ""}>${img(p, "", "Gallery photo")}</button>`);
if (S.photos.length <= SHOW) $("morePhotos").hidden = true;
$("morePhotos").addEventListener("click", (ev) => { $("photos").querySelectorAll(".ph").forEach((b) => { b.hidden = false; }); ev.target.hidden = true; });
const lb = $("lightbox");
$("photos").addEventListener("click", (ev) => {
  const b = ev.target.closest(".ph"); if (!b) return;
  lb.querySelector("img").src = b.querySelector("img").src; lb.showModal();
});
lb.addEventListener("click", (ev) => { if (ev.target !== lb.querySelector("img")) lb.close(); });

$("year").textContent = new Date().getFullYear();
$("updated").textContent = S.updated;
