#!/usr/bin/env node
/* Builds the static site from assets/data.js into ./dist
   node build.js            → dist/     (clean URLs: /works/koukitsa/)
   node build.js --preview  → preview/  (explicit index.html links, for previews that don't resolve folders)
*/
const fs = require("fs"), path = require("path"), vm = require("vm");
const ROOT = __dirname;
const PREVIEW = process.argv.includes("--preview");
const OUT = path.join(ROOT, PREVIEW ? "preview" : "dist");

const ctx = { window: {} }; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(ROOT, "assets/data.js"), "utf8"), ctx);
const { SITE, FORMATS, WORKS, EVENTS, INTERVIEWS, ABOUT } = ctx.window;
const BASE = (SITE.url || "").replace(/\/$/, "");
const TODAY = new Date().toISOString().slice(0, 10);
const fmtLabel = Object.fromEntries(FORMATS.map(f => [f.key, f.label]));
const byId = Object.fromEntries(WORKS.map(w => [w.id, w]));
const SELECTED = ["film", "sound", "exhibition", "programme", "production"];
const PERSON_ID = `${BASE}/#person`;

/* ---------- helpers ---------- */
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const formats = w => w.formats.map(k => fmtLabel[k]).join(", ");
const places = w => (w.places || []).join(", ");
const isReading = w => w.formats.every(f => f === "text" || f === "translation");
const firstYear = w => (String(w.year).match(/\d{4}/) || [])[0];
const clip = (s, n = 158) => { s = String(s || "").replace(/\s+/g, " ").trim(); return s.length <= n ? s : s.slice(0, s.lastIndexOf(" ", n - 1)) + "…"; };
const sorted = [...WORKS].sort((a, b) => b.sort - a.sort);

/* image size from the file header (JPEG / PNG), so <img> tags carry width and height and the page doesn't jump while loading */
const dimCache = {};
function dims(rel) {
  if (rel in dimCache) return dimCache[rel];
  let r = null;
  try {
    const b = fs.readFileSync(path.join(ROOT, rel));
    if (b[0] === 0x89 && b[1] === 0x50) r = [b.readUInt32BE(16), b.readUInt32BE(20)];
    else if (b[0] === 0xff && b[1] === 0xd8) {
      let i = 2;
      while (i < b.length) {
        if (b[i] !== 0xff) { i++; continue; }
        const m = b[i + 1], len = b.readUInt16BE(i + 2);
        if (m >= 0xc0 && m <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(m)) { r = [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)]; break; }
        i += 2 + len;
      }
    }
  } catch (e) {}
  return (dimCache[rel] = r);
}
const wh = rel => { const d = dims(rel); return d ? ` width="${d[0]}" height="${d[1]}"` : ""; };
const small = src => { const v = src.replace(/\.(jpe?g|png)$/i, ".w800.jpg"); return v !== src && fs.existsSync(path.join(ROOT, v)) ? v : null; };
// audio sources: absolute URLs pass through; "r2/…" paths resolve to the audio host (Cloudflare R2); anything else is a file in this repo
const audioSrc = (rel, src) => /^https?:/i.test(src) ? src : src.startsWith("r2/") ? `${(SITE.audioBase || "").replace(/\/$/, "")}/${src.slice(3)}` : `${rel}${src}`;
const heroCls = w => { const d = w.image && dims(w.image); return d && d[1] > d[0] * 1.05 ? " portrait" : ""; };
const heroImg = (rel, w) => { const sm = small(w.image); return `<img src="${rel}${esc(w.image)}"${sm ? ` srcset="${rel}${esc(sm)} 800w, ${rel}${esc(w.image)} ${(dims(w.image) || [1800])[0]}w" sizes="(max-width: 720px) 100vw, 760px"` : ""} alt="${esc(heroAlt(w))}"${wh(w.image)} fetchpriority="high">`; };
const heroAlt = w => w.imageAlt || (w.formats[0] === "film" || w.vimeo ? `Still from ${w.title}` : w.title);

// URL helpers: `rel` is the path back to the site root from the current page
const pageHref = (rel, p) => p === "" ? (PREVIEW ? `${rel}index.html` : (rel || "./")) : (PREVIEW ? `${rel}${p}/index.html` : `${rel}${p}/`);
const workPath = id => `works/${id}`;
const abs = p => `${BASE}/${p ? p + "/" : ""}`;
const asset = (rel, p) => `${rel}${p}`;

const G = {
  film: '<rect x="1.5" y="2.5" width="9" height="7"/><path d="M5 4.3 8 6 5 7.7z" class="fill"/>',
  sound: '<path d="M2.5 4.5v3M5 2v8M7.5 3.5v5M10 5v2"/>',
  exhibition: '<rect x="1.5" y="1.5" width="9" height="9"/><rect x="4.25" y="4.25" width="3.5" height="3.5" class="fill"/>',
  programme: '<path d="M4.5 3h6M4.5 6h6M4.5 9h6"/><circle cx="2.2" cy="3" r=".9" class="fill"/><circle cx="2.2" cy="6" r=".9" class="fill"/><circle cx="2.2" cy="9" r=".9" class="fill"/>',
  production: '<circle cx="6" cy="6" r="4.5"/><circle cx="6" cy="6" r="1.4" class="fill"/>',
  research: '<rect x="1.5" y="1.5" width="4" height="4"/><rect x="6.5" y="1.5" width="4" height="4"/><rect x="1.5" y="6.5" width="4" height="4"/><rect x="6.5" y="6.5" width="4" height="4" class="fill"/>',
  text: '<path d="M2.5 1.5h7v9h-7z"/><path d="M4 4.5h4M4 6.5h4M4 8.5h2.5"/>',
  translation: '<rect x="1.5" y="1.5" width="6" height="6"/><rect x="4.5" y="4.5" width="6" height="6" class="fill"/>',
};
const mark = k => `<svg class="mk" viewBox="0 0 12 12" width="12" height="12" aria-hidden="true">${G[k] || ""}</svg>`;
const marks = w => w.formats.map(mark).join("");

/* ---------- email, kept out of the HTML as plain text ----------
   The address is stored reversed and base64-encoded and put back together in the browser.
   Without JavaScript, readers see "name [at] domain [dot] tld". */
const emailLink = cls => {
  const [u, d] = SITE.email.split("@");
  const enc = x => Buffer.from([...x].reverse().join("")).toString("base64");
  return `<a class="em${cls ? " " + cls : ""}" href="#" data-u="${enc(u)}" data-d="${enc(d)}">${esc(u)} [at] ${esc(d.replace(/\./g, " [dot] "))}</a>`;
};

/* ---------- structured data (schema.org) ---------- */
const MON = { jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, june: 6, jul: 7, july: 7, aug: 8, sep: 9, sept: 9, oct: 10, nov: 11, dec: 12 };
const iso = (y, m, d) => `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
// "16 Aug 2026" -> {start, end}; "4 Jul – 21 Sep 2024", "17–21 Sep 2024" -> range; month-only dates -> null (not a full date)
function parseDates(str) {
  const s = String(str || "").replace(/\s+/g, " ").trim();
  let m = s.match(/^(\d{1,2}) ([A-Za-z]+) – (\d{1,2}) ([A-Za-z]+) (\d{4})$/);
  if (m && MON[m[2].toLowerCase()] && MON[m[4].toLowerCase()]) return { start: iso(m[5], MON[m[2].toLowerCase()], m[1]), end: iso(m[5], MON[m[4].toLowerCase()], m[3]) };
  m = s.match(/^(\d{1,2})[–-](\d{1,2}) ([A-Za-z]+) (\d{4})$/);
  if (m && MON[m[3].toLowerCase()]) return { start: iso(m[4], MON[m[3].toLowerCase()], m[1]), end: iso(m[4], MON[m[3].toLowerCase()], m[2]) };
  m = s.match(/^(\d{1,2}) ([A-Za-z]+) (\d{4})$/);
  if (m && MON[m[2].toLowerCase()]) { const d = iso(m[3], MON[m[2].toLowerCase()], m[1]); return { start: d, end: d }; }
  return null;
}
const personInline = () => ({ "@type": "Person", name: SITE.name, url: `${BASE}/` });
const placeLD = venue => ({ "@type": "Place", name: venue.split(",")[0].trim(), address: venue });
const person = { "@type": "Person", "@id": PERSON_ID, name: SITE.name, url: `${BASE}/` };
function workLD(w) {
  const url = abs(workPath(w.id));
  const k = w.formats[0];
  const base = { "@id": url + "#work", url, name: w.title, description: w.summary || clip((w.text || [])[0]), inLanguage: "en" };
  if (firstYear(w)) base.dateCreated = firstYear(w);
  if (w.image) base.image = { "@type": "ImageObject", contentUrl: `${BASE}/${w.image}`, copyrightNotice: `© ${SITE.name} and the named rights holders`, license: `${BASE}/about/#rights`, acquireLicensePage: `${BASE}/about/#rights`, creditText: SITE.name };
  if ((w.places || []).length) base.locationCreated = w.places.map(p => ({ "@type": "Place", name: p }));
  const role = { "@type": "Role", roleName: w.role, contributor: { "@id": PERSON_ID } };
  if (w.links) base.sameAs = w.links.map(l => l.url).filter(u => !/vimeo\.com\/archipelagonetwork/.test(u));
  if (k === "film" && w.episodes) return { ...base, "@type": "CreativeWorkSeries", director: { "@id": PERSON_ID }, hasPart: w.episodes.map(e => ({ "@type": "Movie", name: `${w.title}: ${e.title}`, duration: "PT" + e.dur.replace(":", "M") + "S", director: { "@id": PERSON_ID } })) };
  if (k === "film") return { ...base, "@type": "Movie", director: { "@id": PERSON_ID } };
  if (k === "production") return { ...base, "@type": "Movie", contributor: role, ...(w.role === "Producer" ? { producer: { "@id": PERSON_ID } } : {}) };
  if (k === "sound") return { ...base, "@type": /radio|KSPC|USP/i.test(w.platform + w.title) ? "RadioSeries" : "CreativeWork", genre: "Sound", creator: { "@id": PERSON_ID }, contributor: role };
  if (k === "exhibition") {
    // Only venues with full dates become events; an exhibition without them is described as a creative work
    const shows = (w.venues || []).map(v => { const [where, when] = v.split(" — "); return { where, d: parseDates(when) }; }).filter(x => x.d);
    if (!shows.length) return { ...base, "@type": "CreativeWork", genre: "Exhibition", creator: { "@id": PERSON_ID }, contributor: role };
    const ev = x => ({ "@type": "ExhibitionEvent", name: `${w.title}, ${x.where.split(",").pop().trim()}`, startDate: x.d.start, endDate: x.d.end, eventStatus: "https://schema.org/EventScheduled", eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode", location: placeLD(x.where.replace(/^Exhibition, /, "")), organizer: personInline(), url });
    if (shows.length === 1) return { ...base, ...ev(shows[0]), name: w.title, contributor: role };
    return { ...base, "@type": "CreativeWork", genre: "Exhibition", creator: { "@id": PERSON_ID }, contributor: role, subjectOf: shows.map(ev) };
  }
  // Programmes span years, so they are series of curated work rather than single dated events
  if (k === "programme") return { ...base, "@type": "CreativeWorkSeries", genre: w.id === "siff" ? "Film festival" : "Screening programme", creator: { "@id": PERSON_ID }, contributor: role };
  if (k === "research") return { ...base, "@type": "ResearchProject", member: { "@id": PERSON_ID }, contributor: role };
  if (k === "translation") { const [author, ...t] = w.title.split(", "); return { ...base, "@type": "Book", name: t.join(", ") || w.title, author: { "@type": "Person", name: author }, translator: { "@id": PERSON_ID }, publisher: w.platform ? { "@type": "Organization", name: w.platform } : undefined }; }
  return { ...base, "@type": "CreativeWork", [/editor/i.test(w.role) ? "editor" : "author"]: { "@id": PERSON_ID }, publisher: w.platform ? { "@type": "Organization", name: w.platform } : undefined };
}
function personLD() {
  return {
    ...person,
    description: ABOUT.bio.join(" "),
    jobTitle: ["Filmmaker", "Researcher", "Translator"],
    knowsLanguage: ["en", "el", "it", "pt", "fr", "es"],
    alumniOf: [
      { "@type": "CollegeOrUniversity", name: "University of California, Santa Cruz" },
      { "@type": "Organization", name: "Academy of Athens" },
      { "@type": "CollegeOrUniversity", name: "Pomona College" },
    ],
    affiliation: [
      { "@type": "Organization", name: "Archipelago Network", url: "https://archipelagonetwork.org/", founder: { "@id": PERSON_ID } },
      { "@type": "Organization", name: "Syros International Film Festival", url: "https://syrosfilmfestival.org/", founder: { "@id": PERSON_ID } },
    ],
    award: ABOUT.cv.find(b => /Awards/.test(b.head))?.items.map(([y, t]) => `${t} (${y})`),
    sameAs: SITE.sameAs || [],
  };
}
const ld = obj => `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, "\\u003c")}</script>`;

/* ---------- layout ---------- */
function layout({ rel, path: p, title, description, image, section, body, jsonld, extraHead = "", hasPlayer = false }) {
  const url = abs(p);
  const og = image ? `${BASE}/${image}` : `${BASE}/og/site.jpg`;
  const nav = [["", "Index", "index"], ["places", "Places", "places"], ["events", "Events", "events"], ["about", "About", "about"]]
    .map(([to, label, key]) => `<a href="${pageHref(rel, to)}"${section === key ? ' aria-current="page"' : ""}>${label}</a>`).join("");
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${esc(url)}">
<meta name="author" content="${esc(SITE.name)}">
<meta name="robots" content="noimageai">
<meta property="og:type" content="${p.startsWith("works/") ? "article" : "website"}">
<meta property="og:site_name" content="${esc(SITE.name)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${esc(url)}">
<meta property="og:image" content="${esc(og)}">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${asset(rel, "favicon.svg")}" type="image/svg+xml">
<link rel="apple-touch-icon" href="${asset(rel, "apple-touch-icon.png")}">
<meta name="theme-color" content="#f1f2ef">
<link rel="preload" href="${asset(rel, "fonts/hanken-grotesk-latin-500-normal.woff2")}" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${asset(rel, "fonts/ibm-plex-mono-latin-400-normal.woff2")}" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${asset(rel, "fonts/fonts.css")}">
<link rel="stylesheet" href="${asset(rel, "assets/style.css")}">
<link rel="sitemap" type="application/xml" href="${BASE}/sitemap.xml">
${extraHead}${jsonld ? ld(jsonld) : ""}
</head>
<body data-root="${rel}">
<a class="skip" href="#main">Skip to content</a>
<header class="masthead">
  <a class="name" href="${pageHref(rel, "")}">${esc(SITE.name)}</a>
  <nav aria-label="Sections">${nav}</nav>
</header>
<main id="main" tabindex="-1">
${body}
</main>
<figure class="peek" aria-hidden="true"><div class="peek-inner"></div></figure>
${hasPlayer ? `<div class="player" hidden role="region" aria-label="Audio player">
  <button type="button" class="pp" aria-label="Play">▶</button>
  <span class="pt"></span>
  <input class="seek" type="range" min="0" max="1000" value="0" aria-label="Seek">
  <span class="ptime mono">00:00 / --:--</span>
  <button type="button" class="px" aria-label="Close player">×</button>
</div>` : ""}
<footer class="foot">
  <span>${esc(SITE.name)}</span>
  <span class="mono">Athens · Syros · Elsewhere</span>
  ${emailLink("mono")}
  <a class="mono" href="${rel}about/#rights">© ${new Date().getFullYear()} · Rights</a>
</footer>
<script src="${asset(rel, "assets/app.js")}" defer></script>
${!PREVIEW && SITE.cfAnalytics ? `<script type="module" src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token": "${SITE.cfAnalytics}"}'></script>` : ""}
</body>
</html>
`;
}

/* ---------- pages ---------- */
function rowHTML(w, rel) {
  const eps = w.episodes || [];
  const sub = isReading(w) && w.platform ? `<span class="sub">${esc(w.platform)}</span>` : "";
  const tog = eps.length ? `<button type="button" class="toggle" data-toggle="${w.id}" aria-expanded="false" aria-label="Show ${eps.length} films">+${eps.length}</button>` : "";
  const img = w.image || (w.pages && w.pages[0]) || "";
  const search = [w.title, w.role, places(w), w.platform, w.credits, w.summary, eps.map(e => e.title).join(" ")].join(" ").toLowerCase();
  const href = pageHref(rel, workPath(w.id));
  let h = `<div class="row" data-id="${w.id}" data-href="${href}" data-formats="${w.formats.join(" ")}" data-sort="${w.sort}" data-search="${esc(search)}"${img ? ` data-img="${esc(rel + img)}"` : ""} data-kicker="${esc(formats(w) + " · " + w.year)}" data-title="${esc(w.title)}" data-k="${w.formats[0]}">
  <span class="y">${esc(w.year)}</span>
  <span class="t"><a href="${href}">${esc(w.title)}</a>${sub}${tog}<span class="mrole">${esc(w.role)}</span></span>
  <span class="f" title="${esc(formats(w))}"><span class="mks">${marks(w)}</span><span class="visually-hidden">${esc(formats(w))}</span></span>
  <span class="r">${esc(w.role)}</span>
  <span class="p">${esc(places(w))}</span>
</div>`;
  h += eps.map(e => `<div class="row ep" hidden data-parent="${w.id}" data-href="${href}"${e.image ? ` data-img="${esc(rel + e.image)}"` : ""}>
  <span class="y"></span><span class="t">${esc(e.title)}</span><span class="f">${esc(e.dur)}</span><span class="r"></span><span class="p"></span>
</div>`).join("");
  return h;
}

function homePage() {
  const rel = "";
  const count = k => WORKS.filter(w => k === "all" || (k === "selected" ? w.formats.some(f => SELECTED.includes(f)) : w.formats.includes(k))).length;
  const btn = (k, label, m) => `<button type="button" data-filter="${k}" aria-pressed="${k === "selected"}">${m ? mark(k) : ""}${label}<sup>${count(k)}</sup></button>`;
  const body = `<h1 class="lede">${esc(SITE.tagline)}</h1>
<div class="tools">
  <div class="filters" role="group" aria-label="Filter by format">${btn("selected", "Selected")}${btn("all", "All")}<span class="sep" aria-hidden="true"></span>${FORMATS.map(f => btn(f.key, f.label, true)).join("")}</div>
  <label class="mono find"><span class="mute">Find</span><input id="q" class="search" type="search" placeholder="title, island, person"></label>
</div>
<div class="ledger">
  <div class="head"><span><button type="button" data-sort-key="year" data-active="true">Year ↓</button></span><span><button type="button" data-sort-key="title">Title</button></span><span class="f">Format</span><span>Role</span><span class="p">Place</span></div>
  <div id="rows">
${sorted.map(w => rowHTML(w, rel)).join("\n")}
  </div>
  <p class="empty" hidden>Nothing matches.</p>
</div>`;
  const jsonld = { "@context": "https://schema.org", "@graph": [
    { "@type": "WebSite", "@id": `${BASE}/#website`, url: `${BASE}/`, name: SITE.name, description: SITE.tagline, publisher: { "@id": PERSON_ID }, inLanguage: "en" },
    personLD(),
    { "@type": "ItemList", name: "Works", itemListElement: sorted.map((w, i) => ({ "@type": "ListItem", position: i + 1, url: abs(workPath(w.id)), name: w.title })) },
  ] };
  return layout({ rel, path: "", section: "index", title: `${SITE.name} · Filmmaker, researcher and translator`, description: clip(ABOUT.bio.slice(0, 2).join(" ")), body, jsonld });
}

function workPage(w) {
  const rel = "../../";
  const idx = sorted.findIndex(x => x.id === w.id);
  const prev = sorted[(idx - 1 + sorted.length) % sorted.length], next = sorted[(idx + 1) % sorted.length];
  const dl = [["Year", esc(w.year)], ["Format", `<span class="mks">${marks(w)}</span>${esc(formats(w))}`], ["Role", esc(w.role)], ["Place", esc(places(w))], ["Platform", esc(w.platform)], ["Length", w.episodes ? `${w.episodes.length} films` : ""]]
    .filter(([, v]) => v).map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("");
  let hero = "";
  if (w.vimeo) {
    const m = w.vimeo.match(/vimeo\.com\/(\d+)(?:\/([a-z0-9]+))?/i);
    const src = m ? `https://player.vimeo.com/video/${m[1]}${m[2] ? "?h=" + m[2] : ""}` : "";
    hero = `<figure class="hero${heroCls(w)}" data-embed="${esc(src)}" data-title="${esc(w.title)}">${w.image ? heroImg(rel, w) : `<div class="plate"><span>${mark(w.formats[0])} ${esc(formats(w))} · ${esc(w.year)}</span><b>${esc(w.title)}</b></div>`}<figcaption class="mono"><a href="${esc(w.vimeo)}" rel="noopener">Watch on Vimeo ↗</a></figcaption></figure>`;
  } else if (w.image) hero = `<figure class="hero${heroCls(w)}">${heroImg(rel, w)}</figure>`;
  else if (!isReading(w) && !w.audio) hero = `<figure class="hero"><div class="plate"><span>${mark(w.formats[0])} ${esc(formats(w))} · ${esc(places(w) || w.year)}</span><b>${esc(w.title)}</b></div></figure>`;

  const listen = w.audio || w.embeds ? `<section class="sect"><h2>Listen</h2><ul class="list tracks">${(w.audio || []).map((t, i) =>
    `<li><button type="button" class="play" data-src="${esc(audioSrc(rel, t.src))}" data-track="${esc(t.title)}" data-work="${esc(w.title)}"${t.note ? ` data-note="${esc(t.note)}"` : ""} aria-label="Play ${esc(t.title)}">▶</button><span class="tt">${esc(t.title)}${t.desc ? `<span class="td">${esc(t.desc)}</span>` : ""}</span>${t.note ? `<span class="tag">${esc(t.note)}</span>` : ""}<span class="mono mute dur">${esc(t.dur || "")}</span><span class="prog"></span></li>`).join("")}</ul>
    ${(w.embeds || []).map(e => `<div class="embed" data-embed="${esc(e.src)}" data-title="${esc(e.title)}"><a class="mono" href="${esc(e.url || e.src)}" rel="noopener">${esc(e.title)} ↗</a></div>`).join("")}</section>` : "";
  const eps = w.episodes ? `<section class="sect"><h2>Films in the series · ${w.episodes.length}</h2><div class="eps">${w.episodes.map(e =>
    { const fig = `${e.image ? `<img src="${rel}${esc(e.image)}" alt="${esc(e.title)}, from ${esc(w.title)}" loading="lazy" width="672" height="266">` : ""}<figcaption><span>${esc(e.title)}</span><span class="mono mute">${esc(e.dur)}</span></figcaption>`;
      return `<figure>${e.url ? `<a href="${esc(e.url)}" rel="noopener" aria-label="Watch ${esc(e.title)} on Vimeo">${fig}</a>` : fig}</figure>`; }).join("")}</div>
    <p class="mono mute" style="margin-top:14px"><a href="${esc(w.showcase || SITE.vimeoChannel)}" rel="noopener">Watch the series on Vimeo ↗</a></p></section>` : "";
  const reader = (w.pages && w.pages.length) || w.pdf ? `<section class="sect"><h2>${esc(w.pagesLabel || "Read")}</h2>
    <div class="reader" tabindex="0" aria-label="Page viewer, use the arrow keys to turn pages" data-pages='${esc(JSON.stringify((w.pages || []).map(p => rel + p)))}'${w.pdf ? ` data-pdf="${rel}${esc(w.pdf)}"` : ""} data-title="${esc(w.title)}">
      <div class="spread">${w.pages ? `<img src="${rel}${esc(w.pages[0])}" alt="${esc(w.title)}, page 1">` : ""}</div>
      <div class="rbar mono"><button type="button" class="rprev" aria-label="Previous pages">←</button><span class="rpos"></span><button type="button" class="rnext" aria-label="Next pages">→</button><button type="button" class="rfull">Enlarge</button></div>
    </div>${w.pdf ? `<p class="mono mute"><a href="${rel}${esc(w.pdf)}">Download PDF</a></p>` : ""}</section>` : "";
  const photos = w.photos && w.photos.length ? `<section class="sect"><h2>${esc(w.photosLabel || "Photos")}</h2><div class="photos">${w.photos.map(p =>
    { const sm = small(p.src); return `<figure><a href="${rel}${esc(p.src)}" target="_blank" rel="noopener"><img src="${rel}${esc(sm || p.src)}"${sm ? ` srcset="${rel}${esc(sm)} 800w, ${rel}${esc(p.src)} ${dims(p.src) ? dims(p.src)[0] : 1600}w" sizes="(max-width: 720px) 100vw, 50vw"` : ""} alt="${esc(p.caption || w.title)}"${wh(p.src)} loading="lazy" decoding="async"></a>${p.caption ? `<figcaption class="mono mute">${esc(p.caption)}</figcaption>` : ""}</figure>`; }).join("")}</div></section>` : "";
  const venues = w.venues ? `<section class="sect"><h2>${esc(w.venuesLabel || "Presented")}</h2><ul class="list">${w.venues.map(v => `<li>${esc(v)}</li>`).join("")}</ul></section>` : "";
  const links = w.links ? `<section class="sect"><h2>Links</h2><ul class="list">${w.links.map(l => `<li><a href="${esc(l.url)}" rel="noopener">${esc(l.label)} ↗</a></li>`).join("")}</ul></section>` : "";
  const rel2 = w.related ? `<section class="sect"><h2>${w.id === "archipelago-network" ? "Works and projects" : "Related"}</h2><ul class="list">${w.related.filter(r => byId[r]).map(r => { const x = byId[r]; return `<li class="rl"${x.image ? ` data-img="${rel}${esc(x.image)}"` : ""} data-kicker="${esc(formats(x) + " · " + x.year)}" data-title="${esc(x.title)}" data-k="${x.formats[0]}"><span class="mks">${marks(x)}</span><a href="${pageHref(rel, workPath(r))}">${esc(x.title)}</a> <span class="mono mute">${esc(x.year)} · ${esc(x.role)}</span></li>`; }).join("")}</ul></section>` : "";
  const text = (w.text || []).map(p => `<p>${esc(p)}</p>`).join("");
  const body = `<div class="workbar mono">
  <nav class="crumbs" aria-label="Breadcrumb"><a href="${pageHref(rel, "")}">Index</a> / <span>${esc(formats(w))}</span></nav>
  <nav class="pn-nav" aria-label="More works">
    <a href="${pageHref(rel, workPath(prev.id))}" rel="prev" title="${esc(prev.title)}"><span aria-hidden="true">←</span> <span class="lbl">Previous</span></a>
    <span class="pos">${idx + 1} / ${sorted.length}</span>
    <a href="${pageHref(rel, workPath(next.id))}" rel="next" title="${esc(next.title)}"><span class="lbl">Next</span> <span aria-hidden="true">→</span></a>
  </nav>
</div>
<article class="work">
  <h1>${esc(w.title)}</h1>
  <aside class="meta"><dl>${dl}</dl></aside>
  <div class="body">
    ${w.summary ? `<p class="sum">${esc(w.summary)}</p>` : ""}
    ${hero}${listen}
    ${text ? `<div class="prose">${text}</div>` : ""}
    ${w.credits ? `<p class="credits">${esc(w.credits)}</p>` : ""}
    ${reader}${eps}${photos}${venues}${links}${rel2}
    <p class="endnext mono"><a href="${pageHref(rel, workPath(next.id))}">Next: ${esc(next.title)} →</a></p>
  </div>
</article>`;
  const desc = clip(`${w.summary || ""} ${w.role} · ${formats(w)} · ${w.year}${places(w) ? " · " + places(w) : ""}.`);
  const jsonld = { "@context": "https://schema.org", "@graph": [
    { ...workLD(w) },
    person,
    { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Index", item: `${BASE}/` }, { "@type": "ListItem", position: 2, name: w.title, item: abs(workPath(w.id)) }] },
  ] };
  const ogImg = fs.existsSync(path.join(ROOT, "og", `${w.id}.jpg`)) ? `og/${w.id}.jpg` : (w.image || null);
  return layout({ rel, path: workPath(w.id), section: "index", title: [`${w.title} (${w.year}) · ${SITE.name}`, `${w.title} · ${SITE.name}`, `${w.title} (${w.year})`].find(t => t.length <= 60) || w.title, description: desc, image: ogImg, body, jsonld, hasPlayer: !!w.audio });
}

const PLACE_GROUPS = [
  ["Islands", ["Amorgos", "Antiparos", "Delos", "Koufonisia", "Milos", "Mykonos", "Naxos", "Paros", "Santorini", "Serifos", "Sifnos", "Syros", "Tinos"]],
  ["Across the archipelago", ["Cyclades", "Aegean", "Mediterranean"]],
  ["Athens and Piraeus", ["Athens", "Piraeus"]],
  ["Elsewhere", ["São Paulo", "Santa Cruz", "Los Angeles", "Berlin", "Cairo", "Beirut"]],
];
function placesPage() {
  const rel = "../";
  const body = `<h1 class="lede">Works by the place they were made or shown.</h1><div class="places">${PLACE_GROUPS.map(([g, ps]) => {
    const rows = ps.map(p => {
      const ws = WORKS.filter(w => (w.places || []).includes(p)).sort((a, b) => b.sort - a.sort);
      if (!ws.length) return "";
      return `<div class="prow"><h3 class="pn">${esc(p)}</h3><span class="pc">${String(ws.length).padStart(2, "0")}</span>
        <span class="pw">${ws.map(w => `<a href="${pageHref(rel, workPath(w.id))}" class="rl"${w.image ? ` data-img="${rel}${esc(w.image)}"` : ""} data-kicker="${esc(formats(w) + " · " + w.year)}" data-title="${esc(w.title)}" data-k="${w.formats[0]}">${mark(w.formats[0])}${esc(w.title)}</a>`).join(" ")}</span></div>`;
    }).join("");
    return `<section class="pgroup"><h2>${g}</h2>${rows}</section>`;
  }).join("")}</div>`;
  return layout({ rel, path: "places", section: "places", title: `Places · ${SITE.name}`, description: "Jacob Moe's films, sound works, exhibitions and research by island and city: Syros, Sifnos, Tinos, Serifos, Milos, Athens, São Paulo and more.", body, jsonld: { "@context": "https://schema.org", "@type": "CollectionPage", name: "Places", url: abs("places"), about: { "@id": PERSON_ID } } });
}

function eventsPage() {
  const rel = "../";
  const iv = SITE.showInterviews && INTERVIEWS ? `<section class="pgroup" id="interviews"><h2>Interviews · ${INTERVIEWS.length}</h2>${INTERVIEWS.map(t => `<div class="trow"><span class="d">${esc(t.date)}</span><span><a href="${esc(t.link)}" rel="noopener">${esc(t.title)}</a> <span class="tag">${esc(t.lang)}</span></span><span class="v">${esc(t.outlet)}${t.by ? `, with ${esc(t.by)}` : ""} · ${esc(t.kind)}</span></div>`).join("")}</section>` : "";
  const body = `<h1 class="lede">Talks, screenings and presentations, newest first.</h1>
<section class="pgroup"><h2>Events · ${EVENTS.length}</h2>
${EVENTS.map(t => `<div class="trow"><span class="d">${esc(t.date)}</span><span>${t.link ? `<a href="${esc(t.link)}" rel="noopener">${esc(t.title)}</a>` : esc(t.title)}</span><span class="v">${esc(t.venue)}</span></div>`).join("\n")}
</section>${iv}`;
  // Events with a full date are marked up as Events; month-only entries are listed by name and link only
  const evLD = e => {
    const d = parseDates(e.date);
    if (!d) return { "@type": "CreativeWork", name: e.title, ...(e.link ? { url: e.link } : {}) };
    const online = /\(online\)/i.test(e.venue);
    return { "@type": "Event", name: e.title, startDate: d.start, endDate: d.end, eventStatus: "https://schema.org/EventScheduled",
      eventAttendanceMode: `https://schema.org/${online ? "Online" : "Offline"}EventAttendanceMode`,
      location: online ? { "@type": "VirtualLocation", url: e.link || abs("events") } : placeLD(e.venue),
      performer: personInline(), organizer: { "@type": "Organization", name: e.venue.split(",")[0].trim() }, ...(e.link ? { url: e.link } : {}) };
  };
  const jsonld = { "@context": "https://schema.org", "@type": "ItemList", name: "Events", itemListElement: EVENTS.map((e, i) => ({ "@type": "ListItem", position: i + 1, item: evLD(e) })) };
  return layout({ rel, path: "events", section: "events", title: `Events · ${SITE.name}`, description: "Talks, lectures, screenings and presentations by Jacob Moe, from Delos and Athens to Berlin, Amsterdam, Tokyo and Philadelphia.", body, jsonld });
}

function aboutPage() {
  const rel = "../";
  const body = `<h1 class="visually-hidden">About ${esc(SITE.name)}</h1><div class="about">
  <div class="bio">${ABOUT.bio.map(p => `<p>${esc(p)}</p>`).join("")}
    <p class="contact"><span class="mono mute">Contact</span><br>${emailLink()}</p>
    <p class="rights" id="rights"><span class="mono mute">Rights and reuse</span><br>${esc(RIGHTS)}</p></div>
  <div>${ABOUT.cv.map(b => `<section class="cvblock"><h2>${esc(b.head)}</h2>${b.items.map(([y, t]) => `<div class="cvrow"><span>${esc(y)}</span><span>${esc(t)}</span></div>`).join("")}</section>`).join("")}</div>
</div>`;
  return layout({ rel, path: "about", section: "about", title: `About · ${SITE.name}`, description: `Biography and CV of ${SITE.name}: experience, education, awards and fellowships, publications, translations and contact details.`, body, jsonld: { "@context": "https://schema.org", "@type": "ProfilePage", url: abs("about"), mainEntity: personLD() } });
}

function notFound() {
  const rel = "/"; // 404s can be served at any depth, so use root-absolute paths
  return layout({ rel, path: "404", section: "", title: `Not found · ${SITE.name}`, description: "Page not found.", body: `<h1 class="lede">That page isn't here. Try the <a href="/">index</a>.</h1>` }).replace(/<link rel="canonical"[^>]*>\n/, "").replace("<head>", '<head>\n<meta name="robots" content="noindex">');
}

/* ---------- machine-readable files ---------- */
function llmsTxt() {
  const group = (label, keys) => {
    const ws = sorted.filter(w => keys.includes(w.formats[0]));
    return ws.length ? `## ${label}\n\n${ws.map(w => `- [${w.title}](${abs(workPath(w.id))}) (${w.year}, ${w.role}): ${clip(w.summary || (w.text || [])[0] || "", 220)}`).join("\n")}\n` : "";
  };
  return `# ${SITE.name}

> ${clip(ABOUT.bio.join(" "), 700)}

Every work has its own page with credits, places, venues and dates. Roles are stated per work: where an organisation is named (Archipelago Network, Syros International Film Festival), it is the platform, and the role column says what Jacob Moe did.

- [About and CV](${abs("about")})
- [Events: talks and screenings](${abs("events")})
- [Works by place](${abs("places")})
- [Sitemap](${BASE}/sitemap.xml)

${group("Films", ["film"])}
${group("Sound and radio", ["sound"])}
${group("Exhibitions", ["exhibition"])}
${group("Programmes and festivals", ["programme"])}
${group("Production", ["production"])}
${group("Research", ["research"])}
${group("Texts", ["text"])}
${group("Translations", ["translation"])}
## Use of this site

${RIGHTS} Full terms: ${abs("about")}#rights

## Contact

Contact details are on the About page: ${abs("about")}
`;
}
function sitemap() {
  const urls = ["", "places", "events", "about", ...sorted.map(w => workPath(w.id))];
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls.map(u => { const w = u.startsWith("works/") ? byId[u.slice(6)] : null; return `  <url><loc>${abs(u)}</loc><lastmod>${TODAY}</lastmod>${w && w.image ? `<image:image><image:loc>${BASE}/${w.image}</image:loc></image:image>` : ""}</url>`; }).join("\n")}
</urlset>
`;
}
const RIGHTS = `Text on this site may be quoted and summarised with a link back. Photographs, film stills, scans, archival material and audio are © ${SITE.name}, Archipelago Network or the named rights holders and the communities they come from. They may not be downloaded, republished, or used to train or prompt AI systems without written permission. For licensing, write to ${SITE.email}.`;
// Pages are open to search engines and AI agents; media folders are closed to AI crawlers and agents.
// Content-Signal (contentsignals.org): search and answering yes, model training no.
const AI_AGENTS = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "Claude-User", "anthropic-ai", "Google-Extended", "Applebot-Extended", "PerplexityBot", "Perplexity-User", "CCBot", "Bytespider", "meta-externalagent", "meta-externalfetcher", "Amazonbot", "cohere-ai", "cohere-training-data-crawler", "Diffbot", "ImagesiftBot", "omgili", "Timpibot", "YouBot", "MistralAI-User", "DuckAssistBot"];
const robots = () => `# ${SITE.name}: pages may be read, indexed and cited by search engines and AI agents.
# Images, scans and audio are not licensed for AI training or reuse: ${BASE}/about/#rights

User-agent: *
Content-Signal: search=yes, ai-input=yes, ai-train=no
Allow: /

${AI_AGENTS.map(a => `User-agent: ${a}`).join("\n")}
Content-Signal: search=yes, ai-input=yes, ai-train=no
Disallow: /img/
Disallow: /scans/
Disallow: /audio/
Allow: /

Sitemap: ${BASE}/sitemap.xml
`;
const favicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="4" fill="#141617"/><path d="M8 11h16M8 16h16M8 21h10" stroke="#f1f2ef" stroke-width="2.4"/></svg>`;

/* ---------- write ---------- */
function write(rel, content) { const f = path.join(OUT, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, content); }
function copyDir(src) { const s = path.join(ROOT, src); if (!fs.existsSync(s)) return; fs.cpSync(s, path.join(OUT, src), { recursive: true }); }

fs.rmSync(OUT, { recursive: true, force: true });
write("index.html", homePage());
WORKS.forEach(w => write(`${workPath(w.id)}/index.html`, workPage(w)));
write("places/index.html", placesPage());
write("events/index.html", eventsPage());
write("about/index.html", aboutPage());
write("404.html", notFound());
write("sitemap.xml", sitemap());
write("robots.txt", robots());
write("llms.txt", llmsTxt());
write("favicon.svg", favicon);
if (fs.existsSync(path.join(ROOT, "apple-touch-icon.png"))) fs.copyFileSync(path.join(ROOT, "apple-touch-icon.png"), path.join(OUT, "apple-touch-icon.png"));
if (SITE.domain && !PREVIEW) write("CNAME", SITE.domain + "\n");
write(".nojekyll", "");
fs.mkdirSync(path.join(OUT, "assets"), { recursive: true });
["style.css", "app.js"].forEach(f => fs.copyFileSync(path.join(ROOT, "assets", f), path.join(OUT, "assets", f)));
["img", "audio", "scans", "fonts", "og"].forEach(copyDir);
console.log(`Built ${WORKS.length + 5} pages into ${path.relative(ROOT, OUT)}/`);
