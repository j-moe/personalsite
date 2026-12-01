/* Progressive enhancement for the static pages: filters and search on the index,
   hover previews, the audio player and the page viewer. Every page works without it. */
(() => {
  const root = document.body.dataset.root || "";
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  // Embedded players (Vimeo, SoundCloud) are blocked in sandboxed previews; keep the link there.
  const CAN_EMBED = /^https?:$/.test(location.protocol) && !/claude|anthropic|usercontent/i.test(location.hostname);

  /* ---------- legacy #work links → real pages ---------- */
  const legacy = () => {
    const r = location.hash.length > 1 && document.querySelector(`.row[data-id="${CSS.escape(location.hash.slice(1))}"]`);
    if (r) { location.replace(r.dataset.href); return true; }
  };
  addEventListener("hashchange", legacy);
  if (legacy()) return;

  /* ---------- email: rebuild the address from its encoded parts ---------- */
  document.querySelectorAll("a.em[data-u]").forEach(a => {
    const dec = s => [...atob(s)].reverse().join("");
    const addr = dec(a.dataset.u) + "@" + dec(a.dataset.d);
    a.textContent = addr; a.href = "mailto:" + addr;
    a.removeAttribute("data-u"); a.removeAttribute("data-d");
  });

  /* ---------- hover preview ---------- */
  const peek = document.querySelector(".peek"), peekInner = peek && peek.querySelector(".peek-inner");
  const G = {}; // marker glyphs are copied from the page so they stay in one place
  document.querySelectorAll(".filters [data-filter] svg").forEach(s => G[s.parentElement.dataset.filter] = s.outerHTML);
  function bindPeek(scope) {
    if (!peek || matchMedia("(hover: none)").matches) return;
    scope.querySelectorAll("[data-img], [data-title]").forEach(el => {
      if (el.closest(".tracks")) return;
      el.addEventListener("mouseenter", () => {
        peekInner.innerHTML = el.dataset.img ? `<img src="${esc(el.dataset.img)}" alt="">`
          : `<div class="plate"><span>${G[el.dataset.k] || ""} ${esc(el.dataset.kicker)}</span><b>${esc(el.dataset.title)}</b></div>`;
        peek.classList.add("on");
      });
      el.addEventListener("mouseleave", () => peek.classList.remove("on"));
    });
    document.addEventListener("mousemove", e => {
      if (!peek.classList.contains("on")) return;
      const w = 340, x = e.clientX + 24 + w > innerWidth ? e.clientX - w - 24 : e.clientX + 24;
      peek.style.transform = `translate(${x}px, ${Math.min(e.clientY + 18, innerHeight - 160)}px)`;
    });
  }
  bindPeek(document);

  /* ---------- index: filter, search, sort, episodes ---------- */
  const rowsEl = document.getElementById("rows");
  if (rowsEl) {
    const SELECTED = ["film", "sound", "exhibition", "programme", "production"];
    const rows = [...rowsEl.querySelectorAll(".row:not(.ep)")];
    const state = { filter: "selected", q: "", sort: "year", dir: -1, open: [] };
    try { Object.assign(state, JSON.parse(sessionStorage.getItem("jm-index") || "{}")); } catch (e) {}
    const save = () => { try { sessionStorage.setItem("jm-index", JSON.stringify(state)); } catch (e) {} };
    const q = document.getElementById("q"); q.value = state.q;
    const match = r => {
      const f = r.dataset.formats.split(" ");
      const okF = state.filter === "all" || (state.filter === "selected" ? f.some(k => SELECTED.includes(k)) : f.includes(state.filter));
      return okF && (!state.q || r.dataset.search.includes(state.q.trim().toLowerCase()));
    };
    function apply() {
      const key = state.sort === "year" ? r => +r.dataset.sort : r => r.dataset.title.toLowerCase();
      rows.sort((a, b) => (key(a) > key(b) ? 1 : key(a) < key(b) ? -1 : 0) * (state.sort === "year" ? state.dir : -state.dir));
      let shown = 0;
      rows.forEach(r => {
        const on = match(r); r.hidden = !on; if (on) shown++;
        rowsEl.appendChild(r);
        const eps = rowsEl.querySelectorAll(`.ep[data-parent="${r.dataset.id}"]`);
        const open = on && state.open.includes(r.dataset.id);
        eps.forEach(ep => { ep.hidden = !open; rowsEl.appendChild(ep); });
        const t = r.querySelector(".toggle");
        if (t) { t.textContent = (open ? "–" : "+") + eps.length; t.setAttribute("aria-expanded", open); }
      });
      document.querySelectorAll("[data-filter]").forEach(b => b.setAttribute("aria-pressed", b.dataset.filter === state.filter));
      document.querySelectorAll("[data-sort-key]").forEach(b => {
        const on = b.dataset.sortKey === state.sort; b.dataset.active = on;
        b.textContent = b.dataset.sortKey === "year" ? "Year" : "Title";
        if (on) b.textContent += (state.sort === "year" ? state.dir === 1 : state.dir === -1) ? " ↑" : " ↓";
      });
      document.querySelector(".ledger .empty").hidden = shown > 0;
      save();
    }
    document.querySelectorAll("[data-filter]").forEach(b => b.onclick = () => { state.filter = b.dataset.filter; apply(); });
    document.querySelectorAll("[data-sort-key]").forEach(b => b.onclick = () => {
      if (state.sort === b.dataset.sortKey) state.dir *= -1; else { state.sort = b.dataset.sortKey; state.dir = -1; } apply();
    });
    q.oninput = () => { state.q = q.value; apply(); };
    rowsEl.addEventListener("click", e => {
      const t = e.target.closest(".toggle");
      if (t) { const id = t.dataset.toggle; state.open = state.open.includes(id) ? state.open.filter(x => x !== id) : [...state.open, id]; apply(); return; }
      if (e.target.closest("a")) return;
      const r = e.target.closest(".row"); if (r) location.href = r.dataset.href;
    });
    apply();
  }

  /* ---------- embeds (Vimeo, SoundCloud) ---------- */
  if (CAN_EMBED) document.querySelectorAll("[data-embed]").forEach(el => {
    if (!el.dataset.embed) return;
    el.innerHTML = `<iframe src="${esc(el.dataset.embed)}" title="${esc(el.dataset.title)}" allow="fullscreen; picture-in-picture; autoplay" allowfullscreen loading="lazy"></iframe>`;
  });

  /* ---------- audio ---------- */
  const bar = document.querySelector(".player");
  const buttons = [...document.querySelectorAll(".play[data-src]")];
  if (bar && buttons.length) {
    const audio = new Audio(); audio.preload = "metadata";
    let cur = null;
    const t2 = t => !isFinite(t) ? "--:--" : `${String(Math.floor(t / 60)).padStart(2, "0")}:${String(Math.floor(t % 60)).padStart(2, "0")}`;
    const sync = () => {
      const playing = !audio.paused;
      bar.querySelector(".pp").textContent = playing ? "❚❚" : "▶";
      buttons.forEach(b => {
        const on = b === cur; b.classList.toggle("on", on); b.textContent = on && playing ? "❚❚" : "▶";
        const p = b.parentElement.querySelector(".prog"); if (p) p.style.width = on && audio.duration ? `${audio.currentTime / audio.duration * 100}%` : "0";
      });
    };
    function play(b) {
      if (cur === b) { audio.paused ? audio.play().catch(() => {}) : audio.pause(); return; }
      cur = b; audio.src = b.dataset.src; audio.play().catch(() => {});
      bar.hidden = false;
      bar.querySelector(".pt").innerHTML = `${esc(b.dataset.work)} <span class="mute">· ${esc(b.dataset.track)}</span>${b.dataset.note ? ` <span class="tag">${esc(b.dataset.note)}</span>` : ""}`;
    }
    buttons.forEach(b => {
      b.onclick = () => play(b);
      const a = new Audio(); a.preload = "metadata"; a.src = b.dataset.src;
      a.onloadedmetadata = () => { const d = b.parentElement.querySelector(".dur"); if (d) d.textContent = t2(a.duration); };
    });
    audio.addEventListener("timeupdate", () => {
      bar.querySelector(".ptime").textContent = `${t2(audio.currentTime)} / ${t2(audio.duration)}`;
      const s = bar.querySelector(".seek"); if (!s.matches(":active")) s.value = audio.duration ? audio.currentTime / audio.duration * 1000 : 0;
      sync();
    });
    ["play", "pause", "loadedmetadata"].forEach(ev => audio.addEventListener(ev, sync));
    audio.addEventListener("ended", () => { const i = buttons.indexOf(cur); if (buttons[i + 1]) play(buttons[i + 1]); else sync(); });
    bar.querySelector(".pp").onclick = () => audio.paused ? audio.play().catch(() => {}) : audio.pause();
    bar.querySelector(".seek").oninput = e => { if (audio.duration) audio.currentTime = e.target.value / 1000 * audio.duration; };
    bar.querySelector(".px").onclick = () => { audio.pause(); audio.removeAttribute("src"); cur = null; bar.hidden = true; sync(); };
  }


  /* ---------- photo lightbox ---------- */
  const grid = document.querySelector(".photos");
  if (grid) {
    const items = [...grid.querySelectorAll("figure")].map(f => ({ href: f.querySelector("a").href, cap: (f.querySelector("figcaption") || {}).textContent || "", alt: f.querySelector("img").alt }));
    let box = null, i = 0, back = null;
    const show = () => { box.querySelector("img").src = items[i].href; box.querySelector("img").alt = items[i].alt; box.querySelector("figcaption").textContent = items[i].cap; box.querySelector(".lc").textContent = `${i + 1} / ${items.length}`; };
    const go = d => { i = (i + d + items.length) % items.length; show(); };
    const close = () => { box.remove(); box = null; document.removeEventListener("keydown", key); document.body.style.overflow = ""; back && back.focus(); };
    const key = e => { if (e.key === "Escape") close(); if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); };
    grid.addEventListener("click", e => {
      const a = e.target.closest("a"); if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault(); back = a; i = [...grid.querySelectorAll("figure a")].indexOf(a);
      box = document.createElement("div"); box.className = "lb"; box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "true"); box.setAttribute("aria-label", "Photo viewer");
      box.innerHTML = `<span class="lc"></span><img alt=""><figcaption></figcaption><button type="button" class="lp" aria-label="Previous photo">←</button><button type="button" class="ln" aria-label="Next photo">→</button><button type="button" class="lx" aria-label="Close">×</button>`;
      box.querySelector(".lx").onclick = close; box.querySelector(".lp").onclick = () => go(-1); box.querySelector(".ln").onclick = () => go(1);
      box.addEventListener("click", ev => { if (ev.target === box) close(); });
      let x0 = null;
      box.addEventListener("touchstart", ev => { x0 = ev.touches[0].clientX; }, { passive: true });
      box.addEventListener("touchend", ev => { if (x0 === null) return; const dx = ev.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1); });
      document.body.appendChild(box); document.body.style.overflow = "hidden"; document.addEventListener("keydown", key); show(); box.querySelector(".lx").focus();
    });
  }

  /* ---------- previous / next with the arrow keys ---------- */
  const prevA = document.querySelector('.pn-nav a[rel="prev"]'), nextA = document.querySelector('.pn-nav a[rel="next"]');
  if (prevA && nextA) document.addEventListener("keydown", e => {
    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (e.target.closest("input, textarea, select, .reader, .lb, [contenteditable]") || document.querySelector(".lb")) return;
    if (e.key === "ArrowLeft") location.href = prevA.href;
    if (e.key === "ArrowRight") location.href = nextA.href;
  });

  /* ---------- page viewer ---------- */
  const reader = document.querySelector(".reader");
  if (reader) (async () => {
    const spread = reader.querySelector(".spread");
    let pages = JSON.parse(reader.dataset.pages || "[]");
    if (!pages.length && reader.dataset.pdf) {
      spread.innerHTML = `<p class="mono mute">Loading PDF…</p>`;
      try {
        if (!window.pdfjsLib) {
          await new Promise((ok, no) => { const s = document.createElement("script"); s.src = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js"; s.onload = ok; s.onerror = no; document.head.appendChild(s); });
          pdfjsLib.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
        }
        const doc = await pdfjsLib.getDocument(reader.dataset.pdf).promise;
        for (let n = 1; n <= doc.numPages; n++) {
          const pg = await doc.getPage(n), vp = pg.getViewport({ scale: 1.6 }), c = document.createElement("canvas");
          c.width = vp.width; c.height = vp.height; await pg.render({ canvasContext: c.getContext("2d"), viewport: vp }).promise;
          pages.push(c.toDataURL("image/jpeg", 0.85));
        }
      } catch (e) { spread.innerHTML = `<p class="mono"><a href="${esc(reader.dataset.pdf)}">Open the PDF</a></p>`; return; }
    }
    let p = 0;
    const two = () => matchMedia("(min-width: 900px)").matches;
    const draw = () => {
      const show = two() && p > 0 ? [p, p + 1].filter(i => i < pages.length) : [p];
      spread.innerHTML = show.map(i => `<img src="${esc(pages[i])}" alt="${esc(reader.dataset.title)}, page ${i + 1}">`).join("");
      spread.classList.toggle("single", show.length === 1);
      reader.querySelector(".rpos").textContent = `${show.map(i => i + 1).join("–")} / ${pages.length}`;
      reader.querySelector(".rprev").disabled = p === 0;
      reader.querySelector(".rnext").disabled = show[show.length - 1] >= pages.length - 1;
    };
    const step = () => (two() && p > 0 ? 2 : 1);
    const next = () => { if (p === 0) p = 1; else if (p + step() < pages.length) p += step(); draw(); };
    const prev = () => { p = p <= 1 ? 0 : Math.max(1, p - step()); draw(); };
    reader.querySelector(".rnext").onclick = next;
    reader.querySelector(".rprev").onclick = prev;
    const full = reader.querySelector(".rfull");
    full.onclick = () => { reader.classList.toggle("big"); full.textContent = reader.classList.contains("big") ? "Close" : "Enlarge"; };
    spread.onclick = e => { if (matchMedia("(hover: none)").matches) return; const r = spread.getBoundingClientRect(); (e.clientX - r.left < r.width / 2 ? prev : next)(); };
    let x0 = null;
    spread.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; }, { passive: true });
    spread.addEventListener("touchend", e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(dx) > 40) { e.preventDefault(); (dx < 0 ? next : prev)(); } });
    reader.onkeydown = e => { if (e.key === "ArrowRight") next(); if (e.key === "ArrowLeft") prev(); if (e.key === "Escape" && reader.classList.contains("big")) full.click(); };
    draw();
  })();
})();
