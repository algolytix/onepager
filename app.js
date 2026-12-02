"use strict";

const CAT_COLOR = {
  "Mindset & Psychology": "#4b3fd6",
  "Focus & Discipline": "#c0502a",
  "Habits & Productivity": "#0f8e6c",
  "Money & Wealth": "#b4810f",
  "Communication & Influence": "#1d6fa5",
  "Stoicism & Philosophy": "#5b5170",
  "Spirituality, Health & Purpose": "#7a3ea8",
};

const state = {
  data: null,
  lang: localStorage.getItem("op_lang") || "en",
  theme: localStorage.getItem("op_theme") || "light",
  fontSize: localStorage.getItem("op_fs") || "m",
  saved: new Set(JSON.parse(localStorage.getItem("op_saved") || "[]")),
  added: new Set(JSON.parse(localStorage.getItem("op_added") || "[]")),
  route: "home",
  query: "",
  catFilter: null,
};

const $ = (s) => document.querySelector(s);
const view = $("#view");
const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const darker = (hex) => `color-mix(in srgb, ${hex} 58%, #000)`;

function saveSaved() { localStorage.setItem("op_saved", JSON.stringify([...state.saved])); }
function saveAdded() { localStorage.setItem("op_added", JSON.stringify([...state.added])); }
function recsList() { return state.data.recs || []; }
function findBook(slug) {
  return state.data.books.find((x) => x.slug === slug) || recsList().find((x) => x.slug === slug);
}
// recommendations the user has added to their library (shown among owned shelves)
function addedRecs() { return recsList().filter((b) => state.added.has(b.slug)); }

function tile(b) {
  const col = CAT_COLOR[b.category] || "#4b3fd6";
  return `<div class="tile" style="background:linear-gradient(160deg,${col},${darker(col)})">
    <div class="rule"></div>
    <div class="tt">${esc(b.title)}</div>
    <div class="ta">${esc(b.author)}</div>
    <div class="wm">1</div>
  </div>`;
}

function coverInner(b) {
  const saved = state.saved.has(b.slug) ? '<div class="star">&#9733;</div>' : "";
  const stub = !b.en ? '<div class="badge">verify</div>' : "";
  const img = b.cover ? `<img loading="lazy" src="${esc(b.cover)}" alt="">` : tile(b);
  return img + saved + stub;
}

function card(b) {
  const el = document.createElement("div");
  el.className = "card";
  el.innerHTML = `<div class="cover">${coverInner(b)}</div>
    <div class="c-title">${esc(b.title)}</div>
    <div class="c-auth">${esc(b.author)}</div>`;
  el.onclick = () => openDetail(b.slug);
  return el;
}

function catStrip() {
  const d = state.data;
  const strip = document.createElement("div");
  strip.className = "catstrip";
  const chip = (label, active, onclick, cls = "") => {
    const b = document.createElement("button");
    b.className = "catchip" + (active ? " on" : "") + (cls ? " " + cls : "");
    b.innerHTML = label;
    b.onclick = onclick;
    return b;
  };
  strip.appendChild(chip(`All <span class="cc-n">${d.count}</span>`,
    state.catFilter === null && state.route === "home",
    () => { state.catFilter = null; setBack(false); openSearchBar(false); renderHome(); }));
  for (const cat of d.categories) {
    const n = d.books.filter((b) => b.category === cat).length;
    if (!n) continue;
    const col = CAT_COLOR[cat] || "#4b3fd6";
    const b = chip(`<span class="cc-dot" style="background:${col}"></span>${esc(cat)}`,
      state.catFilter === cat && state.route === "home",
      () => { state.catFilter = cat; setBack(false); openSearchBar(false); renderHome(); });
    strip.appendChild(b);
  }
  if (recsList().length) {
    strip.appendChild(chip(`&#10022; Recommended`, state.route === "recs",
      () => { setBack(false); openSearchBar(false); renderRecs(); }, "rec"));
  }
  return strip;
}

function renderHome() {
  state.route = "home";
  const d = state.data;
  const frag = document.createDocumentFragment();
  frag.appendChild(catStrip());

  const added = addedRecs();
  const cats = state.catFilter ? [state.catFilter] : d.categories;

  if (!state.catFilter) {
    const hero = document.createElement("div");
    hero.className = "count-hero";
    hero.innerHTML = `<div class="big-n">${d.count}</div><p>books · ${d.full_en} full summaries · tap any cover</p>`;
    frag.appendChild(hero);
  }

  for (const cat of cats) {
    const owned = d.books.filter((b) => b.category === cat);
    const mine = added.filter((b) => b.category === cat);
    const books = owned.concat(mine);
    if (!books.length) continue;
    const sec = document.createElement("section");
    sec.className = "cat";
    const col = CAT_COLOR[cat] || "#4b3fd6";
    sec.innerHTML = `<div class="cat-h"><span class="cat-dot" style="background:${col}"></span>
      <h2>${esc(cat)}</h2><span class="n">${books.length}</span></div>`;
    const grid = document.createElement("div");
    grid.className = "grid";
    books.forEach((b) => grid.appendChild(card(b)));
    sec.appendChild(grid);
    frag.appendChild(sec);
  }
  view.replaceChildren(frag);
  window.scrollTo(0, 0);
}

function recCard(b) {
  const el = document.createElement("div");
  el.className = "card rec-card";
  const inLib = state.added.has(b.slug);
  const sig = b.signal ? `<span class="rec-sig">${esc(b.signal)}</span>` : "";
  el.innerHTML = `<div class="cover">${coverInner(b)}${sig}</div>
    <div class="c-title">${esc(b.title)}</div>
    <div class="c-auth">${esc(b.author)}</div>
    ${b.because ? `<div class="c-because">${esc(b.because)}</div>` : ""}
    <button class="addlib ${inLib ? "in" : ""}" data-slug="${esc(b.slug)}">${inLib ? "&#10003; In library" : "&#43; Add to Library"}</button>`;
  el.querySelector(".cover").onclick = () => openDetail(b.slug);
  el.querySelector(".c-title").onclick = () => openDetail(b.slug);
  el.querySelector(".addlib").onclick = (e) => {
    e.stopPropagation();
    toggleAdded(b.slug);
    renderRecs();
  };
  return el;
}

function toggleAdded(slug) {
  if (state.added.has(slug)) state.added.delete(slug); else state.added.add(slug);
  saveAdded();
}

function renderRecs() {
  state.route = "recs";
  const d = state.data;
  const recs = recsList();
  const frag = document.createDocumentFragment();
  frag.appendChild(catStrip());

  const intro = document.createElement("div");
  intro.className = "recs-intro";
  intro.innerHTML = `<div class="ri-spark">&#10022;</div>
    <h2>Recommended to read</h2>
    <p>${recs.length} books hand-picked from what you already own. These aren't in your
       library yet &mdash; browse the full one-pager, and tap <b>Add to Library</b> to keep any.</p>`;
  frag.appendChild(intro);

  for (const cat of d.categories) {
    const books = recs.filter((b) => b.category === cat);
    if (!books.length) continue;
    const sec = document.createElement("section");
    sec.className = "cat";
    const col = CAT_COLOR[cat] || "#4b3fd6";
    sec.innerHTML = `<div class="cat-h"><span class="cat-dot" style="background:${col}"></span>
      <h2>${esc(cat)}</h2><span class="n">${books.length}</span></div>`;
    const grid = document.createElement("div");
    grid.className = "grid";
    books.forEach((b) => grid.appendChild(recCard(b)));
    sec.appendChild(grid);
    frag.appendChild(sec);
  }
  view.replaceChildren(frag);
  window.scrollTo(0, 0);
}

function renderGrid(books, emptyMsg) {
  const frag = document.createDocumentFragment();
  if (!books.length) {
    const e = document.createElement("div");
    e.className = "empty";
    e.textContent = emptyMsg;
    frag.appendChild(e);
  } else {
    const grid = document.createElement("div");
    grid.className = "grid";
    books.forEach((b) => grid.appendChild(card(b)));
    frag.appendChild(grid);
  }
  view.replaceChildren(frag);
  window.scrollTo(0, 0);
}

function renderSearch() {
  state.route = "search";
  const q = state.query.trim().toLowerCase();
  const pool = state.data.books.concat(recsList());
  const books = q
    ? pool.filter((b) => (b.title + " " + b.author).toLowerCase().includes(q))
    : state.data.books;
  renderGrid(books, "No books match that search.");
}

function renderBookmarks() {
  state.route = "bookmarks";
  const books = state.data.books.filter((b) => state.saved.has(b.slug));
  renderGrid(books, "No saved books yet. Tap the star on a book to save it.");
}

const FEEDBACK_EMAIL = "dharmesh.rathod.pmp@gmail.com";
const FEEDBACK_NAME = "Dharmesh Rathod";
function feedbackHref() {
  const subj = encodeURIComponent("OnePager feedback");
  const body = encodeURIComponent("Hi " + FEEDBACK_NAME.split(" ")[0] + ",\n\nHere's my feedback on OnePager:\n\n");
  return `mailto:${FEEDBACK_EMAIL}?subject=${subj}&body=${body}`;
}
function falconImg(cls) {
  return `<img class="falcon falcon-l${cls ? " " + cls : ""}" src="icons/algolytix-falcon.svg" alt="" aria-hidden="true">
    <img class="falcon falcon-d${cls ? " " + cls : ""}" src="icons/algolytix-falcon-white.svg" alt="" aria-hidden="true">`;
}

function renderAbout() {
  state.route = "about";
  const d = state.data;
  const mail = feedbackHref();
  const initials = FEEDBACK_NAME.split(" ").map((s) => s[0]).join("").slice(0, 2).toUpperCase();
  view.innerHTML = `<div class="about">
    <div class="mark">1</div>
    <h2>OnePager</h2>
    <div class="algo-by">${falconImg("")}<span>by <b>ALGOLYTIX</b></span></div>
    <p>${esc(d.tagline)}. A personal reading digest — each book distilled to a single page,
       in English, ગુજરાતી and हिन्दी, written in our own words (never the books' own text).</p>
    <div class="stats">
      <div class="stat"><b>${d.count}</b><span>books</span></div>
      <div class="stat"><b>${d.full_en}</b><span>summaries</span></div>
      <div class="stat"><b>3</b><span>languages</span></div>
    </div>
    <a class="creator" href="${mail}">
      <span class="av">${esc(initials)}</span>
      <span class="ctext"><b>${esc(FEEDBACK_NAME)}</b><small>Creator &middot; Algolytix</small></span>
      <span class="cmail"><i-mail>&#9993;</i-mail></span>
    </a>
    <a class="fbk" href="${mail}"><span>&#9993;</span> Send feedback</a>
    <p class="brand-note">Questions or ideas? Tap <b>Send feedback</b> — it opens your mail app, addressed to me. Made with love for family.</p>
    <div class="algo-stamp">${falconImg("sm")}<span>An <b>Algolytix</b> app &middot; v1.0</span></div>
  </div>`;
  window.scrollTo(0, 0);
}

function openDetail(slug) {
  const b = findBook(slug);
  if (!b) return;
  state.prevRoute = state.route;
  state.route = "detail";
  state.current = b;
  setBack(true);
  renderDetail();
}

const SCRIPT = { en: "", gu: " gu", hi: " hi" };
const LABELS = {
  en: { key: "Key ideas", impl: "What to implement", who: "Suggested for whom", big: "The one big thing" },
  gu: { key: "મુખ્ય વિચારો", impl: "અમલમાં મૂકવા જેવું", who: "કોના માટે", big: "સૌથી મહત્ત્વની વાત" },
  hi: { key: "मुख्य विचार", impl: "क्या अमल में लाएँ", who: "किसके लिए", big: "सबसे ज़रूरी बात" },
};
const LANG_NOTE = {
  gu: "આ પુસ્તકનો ગુજરાતી સારાંશ હજી તૈયાર નથી — અત્યારે English માં બતાવ્યું છે.",
  hi: "इस पुस्तक का हिन्दी सारांश अभी तैयार नहीं है — फ़िलहाल English में दिखाया गया है।",
};

function renderDetail() {
  const b = state.current;
  const col = CAT_COLOR[b.category] || "#4b3fd6";
  const has = { en: !!b.en, gu: !!b.gu, hi: !!b.hi };
  let lang = state.lang;
  if (!has[lang]) lang = has.en ? "en" : (["gu", "hi"].find((k) => has[k]) || "en");
  const c = b[lang] || b.en;
  const gcls = SCRIPT[lang] || "";
  const lab = LABELS[lang] || LABELS.en;

  const coverBox = b.cover
    ? `<div class="d-cover"><img src="${esc(b.cover)}" alt=""></div>`
    : `<div class="d-cover">${tile(b)}</div>`;

  const saveOn = state.saved.has(b.slug);
  const isRec = !!b.recommended;
  const inLib = state.added.has(b.slug);

  let body;
  if (!c) {
    body = `<div class="verify">This title is an obscure or self-published book I couldn't summarize
      from a reliable source. Rather than invent content, it's left for you to verify — check the exact
      title and author, then look it up directly.</div>`;
  } else {
    const ideas = (c.key_ideas || []).map((k) =>
      `<div class="idea"><h4 class="${gcls}">${esc(k.heading)}</h4><p class="${gcls}">${esc(k.detail)}</p></div>`).join("");
    const fw = (c.frameworks || []).length
      ? `<div class="chips">${c.frameworks.map((x) => `<span class="chip${gcls}">${esc(x)}</span>`).join("")}</div>` : "";
    const impl = (c.takeaways || []).map((t) => `<li class="${gcls}">${esc(t)}</li>`).join("");
    body = `
      <p class="tagline${gcls}">${esc(c.tagline)}</p>
      <p class="overview${gcls}">${esc(c.overview)}</p>
      ${fw}
      <div class="sec-h">${esc(lab.key)}</div>
      ${ideas}
      <div class="sec-h">${esc(lab.impl)}</div>
      <ul class="impl">${impl}</ul>
      <div class="aside">
        <div class="sec-h">${esc(lab.who)}</div>
        <p class="${gcls}">${esc(c.best_for)}</p>
        <div class="sec-h">${esc(lab.big)}</div>
        <p class="big ${gcls}">${esc(c.one_big_thing)}</p>
      </div>`;
  }

  const guNote = (state.lang !== "en" && !has[state.lang] && has.en)
    ? `<div class="notice${SCRIPT[state.lang] || ""}">${LANG_NOTE[state.lang] || ""}</div>` : "";

  const recBanner = isRec
    ? `<div class="rec-banner">
         <span class="rb-tag">&#10022; Recommended${b.signal ? ` &middot; ${esc(b.signal)}` : ""}</span>
         ${b.because ? `<p class="rb-because">${esc(b.because)}</p>` : ""}
         <p class="rb-note">Not in your library yet.</p>
       </div>`
    : "";

  const actions = isRec
    ? `<button class="addlib big ${inLib ? "in" : ""}" id="addBtn">${inLib ? "&#10003; In your library" : "&#43; Add to Library"}</button>
       <button class="save ${saveOn ? "on" : ""}" id="saveBtn">${saveOn ? "&#9733; Saved" : "&#9734; Save"}</button>`
    : `<button class="save ${saveOn ? "on" : ""}" id="saveBtn">${saveOn ? "&#9733; Saved" : "&#9734; Save"}</button>`;

  const wrap = document.createElement("div");
  wrap.className = "detail";
  wrap.innerHTML = `
    <div class="d-hero">
      ${coverBox}
      <div class="d-head">
        <div class="d-title">${esc(b.title)}</div>
        <div class="d-auth">${esc(b.author)}</div>
        <span class="d-cat" style="background:${col}">${esc(b.category)}</span>
      </div>
    </div>
    ${recBanner}
    <div class="d-actions">${actions}</div>
    ${guNote}
    ${body}`;
  view.replaceChildren(wrap);

  const sb = $("#saveBtn");
  sb.onclick = () => {
    if (state.saved.has(b.slug)) state.saved.delete(b.slug); else state.saved.add(b.slug);
    saveSaved(); renderDetail();
  };
  const ab = $("#addBtn");
  if (ab) ab.onclick = () => { toggleAdded(b.slug); renderDetail(); };
  window.scrollTo(0, 0);
}

function setBack(on) {
  const bk = $("#backBtn");
  bk.hidden = !on;
}
function goBack() {
  setBack(false);
  if (state.prevRoute === "search") { openSearchBar(true); renderSearch(); }
  else if (state.prevRoute === "bookmarks") renderBookmarks();
  else if (state.prevRoute === "recs") renderRecs();
  else renderHome();
}

function openSearchBar(on) {
  $("#searchbar").hidden = !on;
  $("#searchBtn").classList.toggle("on", on);
  if (on) setTimeout(() => $("#searchInput").focus(), 30);
}

function setLang(l) { state.lang = l; localStorage.setItem("op_lang", l); syncLangSeg(); if (state.route === "detail") renderDetail(); }
function syncLangSeg() {
  for (const l of ["en", "gu", "hi"]) {
    const btn = document.getElementById("lang" + l[0].toUpperCase() + l.slice(1));
    if (btn) btn.classList.toggle("on", state.lang === l);
  }
}

function applyTheme() {
  document.documentElement.setAttribute("data-theme", state.theme);
  $("#themeBtn").innerHTML = state.theme === "dark" ? "&#9728;" : "&#9789;";
  const tc = state.theme === "dark" ? "#1a1b2e" : "#4b3fd6";
  document.querySelector('meta[name="theme-color"]').setAttribute("content", "#4b3fd6");
  void tc;
}

function setFontSize(s) { state.fontSize = s; localStorage.setItem("op_fs", s); applyFontSize(); }
function applyFontSize() {
  document.documentElement.setAttribute("data-fs", state.fontSize);
  for (const [id, s] of [["fsS", "s"], ["fsM", "m"], ["fsL", "l"]]) {
    const btn = document.getElementById(id);
    if (btn) btn.classList.toggle("on", state.fontSize === s);
  }
}

function wireChrome() {
  $("#backBtn").onclick = goBack;
  $("#themeBtn").onclick = () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    localStorage.setItem("op_theme", state.theme); applyTheme();
  };
  $("#langEn").onclick = () => setLang("en");
  $("#langGu").onclick = () => setLang("gu");
  $("#langHi").onclick = () => setLang("hi");
  $("#fsS").onclick = () => setFontSize("s");
  $("#fsM").onclick = () => setFontSize("m");
  $("#fsL").onclick = () => setFontSize("l");
  $("#bookmarkBtn").onclick = () => { setBack(false); openSearchBar(false); state.catFilter = null; renderBookmarks(); };
  $("#aboutBtn").onclick = () => { setBack(false); openSearchBar(false); renderAbout(); };
  $("#searchBtn").onclick = () => {
    const open = $("#searchbar").hidden;
    openSearchBar(open);
    if (open) { setBack(false); renderSearch(); }
  };
  $("#searchInput").oninput = (e) => { state.query = e.target.value; renderSearch(); };
  $(".brand").onclick = () => { setBack(false); openSearchBar(false); state.catFilter = null; renderHome(); };
}

function hideSplash() {
  const sp = $("#splash");
  if (!sp) return;
  sp.addEventListener("click", () => sp.classList.add("hide"));
  setTimeout(() => sp.classList.add("hide"), 950);
  setTimeout(() => sp.remove(), 1600);
}

async function init() {
  applyTheme(); applyFontSize(); syncLangSeg(); wireChrome();
  try {
    const res = await fetch("data/books.json");
    state.data = await res.json();
  } catch (e) {
    view.innerHTML = '<div class="empty">Could not load the library data.</div>';
    hideSplash();
    return;
  }
  renderHome();
  hideSplash();
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("service-worker.js").catch(() => {});
  }
}

init();
