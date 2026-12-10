"use strict";

const CAT_COLOR = {
  "Mindset & Psychology": "#4b3fd6",
  "Thinking & Decision-Making": "#276b7a",
  "Focus & Discipline": "#c0502a",
  "Habits & Productivity": "#0f8e6c",
  "Money & Wealth": "#b4810f",
  "Communication & Influence": "#1d6fa5",
  "Stoicism & Philosophy": "#5b5170",
  "Spirituality, Health & Purpose": "#7a3ea8",
  "Sales & Marketing": "#a83e63",
  "The Science of Selling": "#4b3fd6",
  "Big Ideas in Philosophy": "#4b3fd6",
  "Mystics & Modern Teachers": "#4b3fd6",
  // Recommended-shelf lanes (batch-2)
  "Science": "#1f7a8c", "History & World": "#8a6d3b", "Biography": "#6a4c93",
  "Eastern Wisdom": "#c0802a", "Thinking & Writing": "#2f6f6b", "Leadership": "#b4502a",
  "Money": "#0f8e6c", "Startup & Business": "#1d6fa5",
  // Recommended-shelf lane (batch-3)
  "Psychology — Go Deeper": "#6d3fd6",
};
// Recommended-shelf lane order (batch-2 curated reading order first, then batch-1 categories).
const REC_LANES = [
  "Science", "History & World", "Biography", "Eastern Wisdom",
  "Thinking & Writing", "Leadership", "Money", "Startup & Business",
  "Psychology — Go Deeper",
  "Mindset & Psychology", "Thinking & Decision-Making", "Focus & Discipline",
  "Habits & Productivity", "Money & Wealth", "Communication & Influence",
  "Stoicism & Philosophy", "Spirituality, Health & Purpose",
];

const SCI_CAT = "The Science of Selling";
const PHIL_CAT = "Big Ideas in Philosophy";
const MYS_CAT = "Mystics & Modern Teachers";
const SOM_CAT = "Science of the Mind";

// Go-deeper (Layer 2) render schemas per shelf: ordered {key, type, lbl} where
// type is "para" (heading+paragraph), "quote" (in_their_words), "cr" (claim/reply), "q" (highlighted prompt).
const DEEP_PHIL = [
  { key: "worked_example", type: "para", lbl: "eg" },
  { key: "in_their_words", type: "quote" },
  { key: "the_objection", type: "cr", lbl: "obj" },
  { key: "why_it_matters", type: "para", lbl: "why" },
  { key: "a_question_to_sit_with", type: "q", lbl: "q" },
];
const DEEP_MYS = [
  { key: "the_practice", type: "para", lbl: "practice", bookLbl: "bookarg" },
  { key: "in_their_words", type: "quote" },
  { key: "the_critique", type: "cr", lbl: "crit" },
  { key: "why_it_resonates", type: "para", lbl: "resonate" },
  { key: "a_practice_to_try", type: "q", lbl: "trypractice" },
];
const DEEP_SOM = [
  { key: "the_idea", type: "para", lbl: "idea" },
  { key: "the_evidence", type: "para", lbl: "evidence" },
  { key: "in_practice", type: "para", lbl: "inpractice" },
  { key: "the_caveat", type: "para", lbl: "caveat" },
  { key: "why_it_matters", type: "para", lbl: "why" },
  { key: "a_question_to_sit_with", type: "q", lbl: "q" },
];

// Reusable "distilled ideas" shelves: a 2-way toggle shelf (ideas | in-practice),
// their cards sit in a category that is NOT in d.categories (reached via their own chip).
const IDEA_SHELVES = [
  {
    cat: SCI_CAT, sub: "the evidence behind the pitch", icon: "&#128300;",
    tab1: "The Research", tab2: "In Practice",
    ideasIntro: (n) => `${n} research cards — each a real study or idea from the science of selling, distilled to one honest page.`,
    practiceIntro: "The method-defining books that put the research to work — cross-linked to the one-pagers already in your library.",
    practice: ["spin-selling", "the-challenger-sale", "influence", "pre-suasion",
      "never-split-the-difference", "gap-selling", "to-sell-is-human",
      "made-to-stick", "how-to-win-friends-influence-people"],
    moreShelf: "Sales & Marketing", deepSchema: DEEP_PHIL,
  },
  {
    cat: PHIL_CAT, sub: "the questions that won't go away", icon: "&#127963;",
    tab1: "The Ideas", tab2: "In Practice",
    ideasIntro: (n) => `${n} big ideas — each a thinker or problem distilled to one page. Open a card, then tap “Go deeper” for the full picture.`,
    practiceIntro: "The accessible texts that let you actually read the ideas — cross-linked from your Stoicism & Philosophy shelf.",
    practice: ["meditations", "the-daily-stoic", "the-obstacle-is-the-way-the-timeless-art-of-turning-trials-i",
      "nausea", "all-men-are-mortal", "notes-from-underground",
      "a-treatise-of-human-nature", "the-varieties-of-religious-experience-a-study-in-human-natur",
      "the-courage-to-be-disliked", "chanakya-neeti", "the-denial-of-death"],
    moreShelf: null, deepSchema: DEEP_PHIL,
  },
  {
    cat: MYS_CAT, sub: "living wisdom, in their own words", icon: "&#128330;",
    single: true, deepSchema: DEEP_MYS,
    ideasIntro: (n) => `${n} teachers and their core books. Open a card, then tap “Go deeper” for the practice, an honest critique, and a practice to try.`,
    banner: "Living teachers and mystics — their ideas and practices, in their own words. This is spiritual teaching, not academic philosophy: take what speaks to you, question the rest.",
  },
  {
    cat: SOM_CAT, sub: "how your mind actually works", icon: "&#129504;",
    tab1: "The Ideas", tab2: "In Practice",
    ideasIntro: (n) => `${n} ideas about how the mind really works — each distilled to one honest page. Open a card, then tap “Go deeper” for the evidence, the caveat, and a question to sit with.`,
    practiceIntro: "The books behind the science — cross-linked from across your library.",
    practice: ["thinking-fast-and-slow", "rec-the-invisible-gorilla", "rec-you-are-not-so-smart",
      "rec-the-man-who-mistook-his-wife-for-a-hat", "rec-incognito-the-secret-lives-of-the-brain",
      "rec-make-it-stick", "rec-a-mind-for-numbers", "rec-moonwalking-with-einstein", "rec-the-talent-code",
      "rec-how-emotions-are-made", "rec-emotions-revealed", "rec-permission-to-feel",
      "mindset-changing-the-way-you-think-to-fulfil-your-potential", "rec-how-children-succeed", "flow",
      "rec-attached", "rec-the-whole-brain-child", "rec-the-lucifer-effect", "rec-mistakes-were-made-but-not-by-me",
      "rec-the-social-animal", "rec-the-resilience-factor", "the-power-of-habit", "rec-subliminal",
      "rec-flourish", "rec-the-how-of-happiness", "rec-hardwiring-happiness", "rec-why-zebras-don-t-get-ulcers",
      "rec-the-upside-of-stress"],
    moreShelf: null, deepSchema: DEEP_SOM,
    banner: {
      en: "The science of the mind — honestly, including where findings are debated or didn't replicate. Take the ideas, keep the caveats.",
      gu: "મનનું વિજ્ઞાન — પ્રામાણિકપણે, જ્યાં તારણો વિવાદિત છે કે ફરી સાબિત ન થયાં ત્યાં પણ. વિચારો લો, સાવચેતી રાખો.",
      hi: "मन का विज्ञान — ईमानदारी से, वहाँ भी जहाँ निष्कर्ष विवादित हैं या दोबारा सिद्ध नहीं हुए. विचार लें, चेतावनियाँ याद रखें।",
    },
  },
];
function ideaShelf(cat) { return IDEA_SHELVES.find((s) => s.cat === cat); }

// Featured "standing book" spines for the Ideas rail (approved home redesign, Option C).
// 3 distilled idea-shelves + the Sales & Marketing owned category, shown as spines the user
// can swipe through. Colors per the approved mock: teal / purple / indigo / deep-purple.
const SHELF_SPINES = [
  { cat: SCI_CAT,  label: "Science of Selling",        icon: "&#128300;", color: "#1f8a8a", kind: "idea" },
  { cat: PHIL_CAT, label: "Big Ideas in Philosophy",   icon: "&#127963;", color: "#4b3fd6", kind: "idea" },
  { cat: MYS_CAT,  label: "Mystics & Modern Teachers", icon: "&#128330;", color: "#3a2a6b", kind: "idea" },
  { cat: SOM_CAT,  label: "Science of the Mind",       icon: "&#129504;", color: "#2b74c9", kind: "idea" },
];
function spineAvail(s) {
  return s.kind === "idea"
    ? ideaCards(s.cat).length > 0
    : (state.data.books || []).some((b) => b.category === s.cat || (b.shelves || []).includes(s.cat));
}

// ---- Start-here journeys (curated cross-category paths; titles resolved to slugs at runtime) ----
const JOURNEYS = [
  { id: "think", color: "#4b3fd6",
    title: { en: "Ideas that change how you think", gu: "વિચારવાની રીત બદલે એવા વિચારો", hi: "सोचने का तरीका बदलने वाले विचार" },
    titles: ["Atomic Habits", "Thinking, Fast and Slow", "Mindset", "The 7 Habits of Highly Effective People", "Deep Work", "Man's Search for Meaning", "The Almanack of Naval Ravikant", "Meditations", "Give and Take", "Range"] },
  { id: "teens", color: "#1f8a8a",
    title: { en: "For teens", gu: "કિશોરો માટે", hi: "किशोरों के लिए" },
    titles: ["I Am Malala", "Wings of Fire", "The Boy Who Harnessed the Wind", "Grit", "Mindset", "A Mind for Numbers", "How Children Succeed", "Make It Stick", "The Diary of a Young Girl", "Atomic Habits"] },
  { id: "money", color: "#0f8e6c",
    title: { en: "Money, simply", gu: "પૈસા, સરળ રીતે", hi: "पैसा, सरलता से" },
    titles: ["The Psychology of Money", "The Richest Man in Babylon", "I Will Teach You to Be Rich", "The Barefoot Investor", "Naked Economics", "The Millionaire Next Door", "The Simple Path to Wealth"] },
  { id: "calm", color: "#7a3ea8",
    title: { en: "Calm & focus", gu: "શાંતિ અને ધ્યાન", hi: "शांति और एकाग्रता" },
    titles: ["Deep Work", "Flow", "Four Thousand Weeks", "Digital Minimalism", "Why We Sleep", "The Power of Now", "Self-Compassion", "Stolen Focus"] },
  { id: "lives", color: "#b4502a",
    title: { en: "Big minds, big lives", gu: "મોટા મન, મોટાં જીવન", hi: "बड़े दिमाग़, बड़ी ज़िंदगियाँ" },
    titles: ["Steve Jobs", "Shoe Dog", "Einstein: His Life and Universe", "Becoming", "Long Walk to Freedom", "Open", "The Snowball"] },
];
const JRN_T = {
  en: { journeys: "Start-here journeys", journeysSub: "Curated paths through the library.", books: "books", done: "done" },
  gu: { journeys: "શરૂઆતની યાત્રાઓ", journeysSub: "લાઇબ્રેરીમાંથી પસંદ કરેલા રસ્તા.", books: "પુસ્તકો", done: "પૂર્ણ" },
  hi: { journeys: "शुरुआती यात्राएँ", journeysSub: "लाइब्रेरी के चुनिंदा रास्ते.", books: "पुस्तकें", done: "पूर्ण" },
};
const jrnL = (k) => (JRN_T[state.lang] || JRN_T.en)[k] || JRN_T.en[k] || k;
const jTitle = (j) => j.title[state.lang] || j.title.en;
function normTitle(s) { return String(s || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim(); }
function findByTitle(title) {
  const nt = normTitle(title);
  const all = [...(state.data.books || []), ...recsList()];
  return all.find((b) => normTitle(b.title) === nt)
    || all.find((b) => normTitle(b.title).startsWith(nt + " "))
    || all.find((b) => nt.startsWith(normTitle(b.title) + " ") && normTitle(b.title).length > 6)
    || null;
}
function journeyBooks(j) {
  const seen = new Set(), out = [];
  for (const t of j.titles) { const b = findByTitle(t); if (b && !seen.has(b.slug)) { seen.add(b.slug); out.push(b); } }
  return out;
}

const state = {
  data: null,
  lang: localStorage.getItem("op_lang") || "en",
  theme: localStorage.getItem("op_theme") || "light",
  fontSize: localStorage.getItem("op_fs") || "m",
  paper: localStorage.getItem("op_paper") || "day",   // reading-page skin: 'day' (cream) | 'night' (warm charcoal); independent of app theme
  detailLang: null,   // per-book one-pager language override; null = follow the global language
  saved: new Set(),   // per-profile; populated by loadProfileState()
  added: new Set(),   // per-profile
  read: new Set(),    // distinct one-pagers opened (per profile)
  recents: [],        // recently opened slugs, newest-first (per profile)
  readLangs: new Set(),
  streak: { last: null, count: 0, best: 0 },
  badges: new Set(),
  pid: null,
  route: "home",
  query: "",
  catFilter: null,
  recLane: null,  // Recommended tab: when set, show just this one lane's full grid
  shelfCat: null,
  shelfTab: {},   // per-shelf active tab: cat -> "ideas" | "practice"
};
const PREVIEW_SLOTS = 5;   // 5 cover previews + a 6th "See all" tile per capped section

const $ = (s) => document.querySelector(s);
const view = $("#view");
const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const darker = (hex) => `color-mix(in srgb, ${hex} 58%, #000)`;

// ---- Local profiles + per-profile reading state (ALL on-device; nothing leaves the device) ----
const AVATAR_COLORS = ["#4b3fd6", "#1f8a8a", "#b4502a", "#0f8e6c", "#a83e63", "#6a4c93", "#b4810f", "#1d6fa5"];
function loadLS(k, def) { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? def : v; } catch (e) { return def; } }
function saveLS(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }

function getProfiles() { return loadLS("op_profiles", []); }
function setProfiles(p) { saveLS("op_profiles", p); }
function activeId() { return localStorage.getItem("op_active") || "default"; }
function setActive(id) { localStorage.setItem("op_active", id); }
function activeProfile() { const ps = getProfiles(); return ps.find((p) => p.id === activeId()) || ps[0]; }
function pk(suffix) { return `op_p_${activeId()}_${suffix}`; }
function profInitial(name) { return (name || "?").trim().charAt(0).toUpperCase() || "?"; }

function ensureProfiles() {
  let profs = getProfiles();
  if (!profs.length) {
    profs = [{ id: "default", name: "Reader", color: AVATAR_COLORS[0], langDefault: state.lang }];
    setProfiles(profs); setActive("default");
    // migrate legacy single-profile data so nothing is lost
    const legA = loadLS("op_added", null), legS = loadLS("op_saved", null);
    if (legA) saveLS("op_p_default_added", legA);
    if (legS) saveLS("op_p_default_saved", legS);
  }
  return profs;
}
function loadProfileState() {
  state.pid = activeId();
  state.added = new Set(loadLS(pk("added"), []));
  state.saved = new Set(loadLS(pk("saved"), []));
  // Unify "Add to Library" into "Save": fold any previously-added books into saved,
  // once per profile, non-destructively, so nothing the user added disappears.
  if (!loadLS(pk("savedmig"), false)) {
    state.added.forEach((s) => state.saved.add(s));
    saveLS(pk("saved"), [...state.saved]);
    saveLS(pk("savedmig"), true);
  }
  state.read = new Set(loadLS(pk("read"), []));
  state.recents = loadLS(pk("recents"), []);
  state.readLangs = new Set(loadLS(pk("langs"), []));
  state.streak = loadLS(pk("streak"), { last: null, count: 0, best: 0 });
  state.badges = new Set(loadLS(pk("badges"), []));
}
function switchProfile(id) {
  setActive(id);
  const p = activeProfile();
  if (p && p.langDefault && p.langDefault !== state.lang) setLang(p.langDefault);
  loadProfileState();
}
function addProfile(name, color, lang) {
  const profs = getProfiles();
  const id = "p" + Date.now().toString(36);
  profs.push({ id, name: name || "Reader", color: color || AVATAR_COLORS[profs.length % AVATAR_COLORS.length], langDefault: lang || "en" });
  setProfiles(profs); return id;
}
function updateProfile(id, patch) {
  const profs = getProfiles().map((p) => p.id === id ? { ...p, ...patch } : p);
  setProfiles(profs);
}

function saveSaved() { saveLS(pk("saved"), [...state.saved]); }
function saveAdded() { saveLS(pk("added"), [...state.added]); }

// ---- Tracking: opening a one-pager marks it explored (idempotent) → feeds all You-screen stats ----
function todayStr() { const d = new Date(); return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); }
function daysBetween(a, b) {
  const pa = a.split("-").map(Number), pb = b.split("-").map(Number);
  return Math.round((new Date(pb[0], pb[1] - 1, pb[2]) - new Date(pa[0], pa[1] - 1, pa[2])) / 86400000);
}
function totalIdeas() { return (state.data ? state.data.books.length + recsList().length : 0); }

function markExplored(slug, lang) {
  if (!state.read.has(slug)) { state.read.add(slug); saveLS(pk("read"), [...state.read]); }
  state.recents = [slug, ...state.recents.filter((s) => s !== slug)].slice(0, 5);
  saveLS(pk("recents"), state.recents);
  if (lang && !state.readLangs.has(lang)) { state.readLangs.add(lang); saveLS(pk("langs"), [...state.readLangs]); }
  const t = todayStr(), st = state.streak;
  if (st.last !== t) {
    st.count = (st.last && daysBetween(st.last, t) === 1) ? (st.count || 0) + 1 : 1;
    st.last = t; st.best = Math.max(st.best || 0, st.count);
    saveLS(pk("streak"), st);
  }
  checkMilestones();
}

const MILESTONES = [
  { id: "m10", type: "count", n: 10 }, { id: "m25", type: "count", n: 25 },
  { id: "m50", type: "count", n: 50 }, { id: "m100", type: "count", n: 100 },
  { id: "polyglot", type: "polyglot" }, { id: "shelf", type: "shelf" },
];
const MILESTONE_T = {
  en: { m10: "First 10 ideas", m25: "25 ideas", m50: "50 ideas", m100: "100 ideas", polyglot: "Polyglot", shelf: "Shelf finisher",
        unlocked: "Milestone unlocked" },
  gu: { m10: "પહેલા 10 વિચારો", m25: "25 વિચારો", m50: "50 વિચારો", m100: "100 વિચારો", polyglot: "ત્રિભાષી", shelf: "શેલ્ફ પૂરી",
        unlocked: "સિદ્ધિ મળી" },
  hi: { m10: "पहले 10 विचार", m25: "25 विचार", m50: "50 विचार", m100: "100 विचार", polyglot: "त्रिभाषी", shelf: "शेल्फ़ पूरी",
        unlocked: "उपलब्धि अनलॉक" },
};
function anyShelfComplete() {
  for (const sh of IDEA_SHELVES) {
    const cards = ideaCards(sh.cat);
    if (cards.length && cards.every((b) => state.read.has(b.slug))) return true;
  }
  for (const cat of (state.data.categories || [])) {
    const bs = state.data.books.filter((b) => b.category === cat || (b.shelves || []).includes(cat));
    if (bs.length >= 3 && bs.every((b) => state.read.has(b.slug))) return true;
  }
  return false;
}
function milestoneHit(m) {
  if (m.type === "count") return state.read.size >= m.n;
  if (m.type === "polyglot") return state.readLangs.size >= 3;
  if (m.type === "shelf") return anyShelfComplete();
  return false;
}
function checkMilestones() {
  for (const m of MILESTONES) {
    if (milestoneHit(m) && !state.badges.has(m.id)) {
      state.badges.add(m.id); saveLS(pk("badges"), [...state.badges]);
      const mt = MILESTONE_T[state.lang] || MILESTONE_T.en;
      toast("🏅 " + (mt.unlocked) + " — " + (mt[m.id] || m.id));
    }
  }
}
function recsList() { return state.data.recs || []; }
function findBook(slug) {
  return state.data.books.find((x) => x.slug === slug) || recsList().find((x) => x.slug === slug);
}
// recommendations the user has added to their library (shown among owned shelves)
function addedRecs() { return recsList().filter((b) => state.added.has(b.slug)); }

const IDEA_OF_DAY = { en: "Idea of the day", gu: "આજનો વિચાર", hi: "आज का विचार" };
// Top-level nav + home labels (approved home redesign). Trilingual via the existing i18n.
const UI = {
  library:     { en: "Library",          gu: "લાઇબ્રેરી",   hi: "लाइब्रेरी" },
  recommended: { en: "Recommended",      gu: "ભલામણ",       hi: "सुझाव" },
  ideas:       { en: "Ideas",            gu: "વિચારો",       hi: "विचार" },
  shelves:     { en: "Big-idea shelves", gu: "મોટા વિચારો",  hi: "बड़े विचार" },
  shelvesSub:  { en: "Tap a shelf to open its distilled ideas.",
                 gu: "એના સારભૂત વિચારો ખોલવા શેલ્ફ પર ટૅપ કરો.",
                 hi: "इसके सार विचार खोलने के लिए शेल्फ़ पर टैप करें।" },
  seeAll:      { en: "See all",  gu: "બધા જુઓ",  hi: "सभी देखें" },
  more:        { en: "more",     gu: "વધુ",       hi: "और" },
  searchBooks: { en: "Search books", gu: "પુસ્તકો શોધો", hi: "पुस्तकें खोजें" },
  myAddedReads:{ en: "My Added Reads", gu: "મેં ઉમેરેલાં પુસ્તકો", hi: "मेरी जोड़ी गई किताबें" },
  mySaved:     { en: "My Saved Books", gu: "મેં સાચવેલાં પુસ્તકો", hi: "मेरी सहेजी किताबें" },
  recHint:     { en: "Tap any book to read it now · Save it for later",
                 gu: "કોઈપણ પુસ્તક પર ટૅપ કરી અત્યારે જ વાંચો · પછી માટે સાચવો",
                 hi: "किसी भी किताब पर टैप करके अभी पढ़ें · बाद के लिए सहेजें" },
};
const uiL = (k) => (UI[k] || {})[state.lang] || (UI[k] || {}).en || k;
const BIG_LABEL = { en: "The one big thing", gu: "સૌથી મહત્ત્વની વાત", hi: "सबसे ज़रूरी बात" };
const REMIND = { en: ["Remind me daily", "Reminder on"], gu: ["રોજ યાદ કરાવો", "રિમાઇન્ડર ચાલુ"], hi: ["रोज़ याद दिलाएँ", "रिमाइंडर चालू"] };
// Deep Dive (3rd depth tier) chrome — body is already trilingual from the bundled files.
const DD_UI = {
  read:  { en: "Read the Deep Dive",          gu: "ડીપ ડાઇવ વાંચો",              hi: "डीप डाइव पढ़ें" },
  sub:   { en: "The full breakdown · ~15 min", gu: "સંપૂર્ણ વિશ્લેષણ · ~15 મિનિટ", hi: "पूरा विश्लेषण · ~15 मिनट" },
  badge: { en: "DEEP DIVE",                     gu: "ડીપ ડાઇવ",                    hi: "डीप डाइव" },
};
const ddL = (k) => (DD_UI[k] || {})[state.lang] || (DD_UI[k] || {}).en || k;
const DD_LANG = { en: "EN", gu: "GJ", hi: "HI" }; // Latin labels on the deep-dive toggle (match the globe + share card)
// Deep-dive header co-credit: distinguishes the BOOK's author from the guide's makers.
// "by" is a localized prefix; the author name itself stays Latin. "note" is the small muted credit line.
const DD_CREDIT = {
  by: { en: "Based on the book by", gu: "મૂળ પુસ્તકના લેખક:", hi: "मूल पुस्तक के लेखक:" },
  note: {
    en: "A OnePager Deep Dive by Dharmesh Rathod & a team of Claude AI agents — ideas retold in our own words, not a substitute for the book; where a detail is uncertain, we keep it general.",
    gu: "એક OnePager Deep Dive — Dharmesh Rathod અને Claude AI એજન્ટોની ટીમ દ્વારા — વિચારો અમારા પોતાના શબ્દોમાં ફરી રજૂ કર્યા છે, પુસ્તકનો વિકલ્પ નથી; જ્યાં કોઈ વિગત અનિશ્ચિત હોય ત્યાં અમે તેને સામાન્ય રાખીએ છીએ.",
    hi: "एक OnePager Deep Dive — Dharmesh Rathod और Claude AI एजेंट्स की टीम द्वारा — विचार हमारे अपने शब्दों में फिर से प्रस्तुत किए गए हैं, पुस्तक का विकल्प नहीं; जहाँ कोई विवरण अनिश्चित हो वहाँ हम उसे सामान्य रखते हैं.",
  },
};
// Split a deep-dive markdown into {author, body}: drops the H1 title, the "### [Authors] · a OnePager
// masterclass" byline, the intro-italic line and the leading "---" — everything up to & incl. the first rule.
function ddSplit(md) {
  const lines = (md || "").replace(/\r\n/g, "\n").split("\n");
  let cut = lines.findIndex((l) => /^-{3,}\s*$/.test(l));
  const headLines = cut >= 0 ? lines.slice(0, cut) : lines;
  let author = "";
  for (const l of headLines) {
    const m = l.match(/^###\s+(.+?)\s*·\s*a OnePager masterclass\s*$/i);
    if (m) { author = m[1].trim(); break; }
  }
  const body = cut >= 0 ? lines.slice(cut + 1).join("\n") : (md || "");
  return { author, body };
}
// Compact S/M/L reading-size control reused inside both reading views (live via --fs, no re-render).
function fsControlHTML() {
  return `<span class="fs-mini">${["s", "m", "l"].map((v) =>
    `<button type="button" data-fs="${v}" class="${state.fontSize === v ? "on" : ""}">${esc((YOU_T[state.lang] || YOU_T.en)["size" + v.toUpperCase()] || v.toUpperCase())}</button>`).join("")}</span>`;
}
function wireFsControl(root) {
  root.querySelectorAll(".fs-mini button").forEach((b) => b.onclick = () => {
    setFontSize(b.dataset.fs);
    root.querySelectorAll(".fs-mini button").forEach((x) => x.classList.toggle("on", x === b));
  });
}
// Reading-page day/night skin (independent of the app theme; applied live via data-paper on :root).
function paperControlHTML() {
  return `<button type="button" class="paper-toggle" aria-label="Day or night reading page" title="Day / Night">${state.paper === "night" ? "&#9728;" : "&#9790;"}</button>`;
}
function wirePaper(root) {
  const btn = root.querySelector(".paper-toggle");
  if (!btn) return;
  btn.onclick = () => { setPaper(state.paper === "night" ? "day" : "night"); btn.innerHTML = state.paper === "night" ? "&#9728;" : "&#9790;"; };
}
function setPaper(p) { state.paper = p; try { localStorage.setItem("op_paper", p); } catch (e) {} applyPaper(); }
function applyPaper() { document.documentElement.setAttribute("data-paper", state.paper); }

function ideaSlots() {
  if (state._slots) return state._slots;
  const slots = [];
  for (const b of state.data.books) {
    const c = b.en; if (!c) continue;
    if (c.one_big_thing) slots.push({ slug: b.slug, kind: "big" });
    (c.key_ideas || []).forEach((_, i) => slots.push({ slug: b.slug, kind: "idea", idx: i }));
  }
  state._slots = slots; return slots;
}
function daySeed(d) { d = d || new Date(); return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate(); }
function ideaForSeed(seed, lang) {
  lang = lang || state.lang;
  const slots = ideaSlots(); if (!slots.length) return null;
  const s = slots[seed % slots.length];
  const b = findBook(s.slug); if (!b) return null;
  const c = (b[lang] && b[lang].overview) ? b[lang] : b.en;
  if (s.kind === "big") return { book: b, text: c.one_big_thing || b.en.one_big_thing };
  const k = (c.key_ideas || [])[s.idx] || (b.en.key_ideas || [])[s.idx] || {};
  return { book: b, text: k.detail || "" };
}
function renderIdeaHero() {
  const it = ideaForSeed(daySeed());
  if (!it || !it.text) return null;
  const on = localStorage.getItem("op_idea_notify") === "1";
  const base = (REMIND[state.lang] || REMIND.en)[on ? 1 : 0];
  const lbl = on ? base + " · " + (LANGCODE[reminderLang()] || "") : base;
  const el = document.createElement("div");
  el.className = "idea-hero";
  el.innerHTML = `<div class="ih-top"><span class="ih-kick">${esc(IDEA_OF_DAY[state.lang] || IDEA_OF_DAY.en)}</span>
    <button class="ih-bell${on ? " on" : ""}" id="ideaBell">${esc(lbl)}</button></div>
    <p class="ih-text">&ldquo;${esc(it.text)}&rdquo;</p>
    <div class="ih-from">${esc(it.book.title)} &middot; ${esc(it.book.author)}</div>`;
  el.querySelector(".ih-text").onclick = () => openDetail(it.book.slug);
  el.querySelector(".ih-from").onclick = () => openDetail(it.book.slug);
  el.querySelector("#ideaBell").onclick = (e) => { e.stopPropagation(); openReminderSheet(); };
  return el;
}

const LANGCODE = { en: "EN", gu: "ગુ", hi: "हि" };
const LANGNAME = { en: "English", gu: "ગુજરાતી", hi: "हिन्दी" };
function reminderLang() { return localStorage.getItem("op_idea_lang") || state.lang; }
function reminderTime() { return localStorage.getItem("op_idea_time") || "08:00"; }
function isNativeApp() { try { return !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform()); } catch (e) { return false; } }

function openReminderSheet() {
  const on = localStorage.getItem("op_idea_notify") === "1";
  const cur = reminderLang();
  const ov = document.createElement("div");
  ov.className = "sheet-ov";
  ov.innerHTML = `<div class="sheet">
    <div class="sh-h">${esc(IDEA_OF_DAY[state.lang] || IDEA_OF_DAY.en)}</div>
    <div class="sh-sub">One idea every day. Which language should the reminder be in?</div>
    <div class="sh-langs">${["en", "gu", "hi"].map((l) =>
      `<button data-l="${l}" class="${l === cur ? "on" : ""}">${esc(LANGNAME[l])}</button>`).join("")}</div>
    ${isNativeApp() ? `<div class="sh-time"><label for="shTime">Remind me at</label><input type="time" id="shTime" value="${reminderTime()}"></div>` : ""}
    ${on ? `<button class="sh-off" id="shOff">Turn off reminder</button>` : ""}
    <button class="sh-cancel" id="shCancel">Cancel</button>
  </div>`;
  const close = () => ov.remove();
  ov.onclick = (e) => { if (e.target === ov) close(); };
  ov.querySelectorAll(".sh-langs button").forEach((b) => {
    b.onclick = () => enableReminder(b.getAttribute("data-l"), close);
  });
  const timeInput = ov.querySelector("#shTime");
  if (timeInput) timeInput.onchange = () => {
    localStorage.setItem("op_idea_time", timeInput.value || "08:00");
    if (localStorage.getItem("op_idea_notify") === "1") {
      try { if (window.__opNativeSchedule) window.__opNativeSchedule(window.__opIdea.state()); } catch (e) {}
      toast("Reminder time updated");
    }
  };
  const off = ov.querySelector("#shOff");
  if (off) off.onclick = () => { localStorage.setItem("op_idea_notify", "0"); close(); if (state.route === "home") renderHome(); toast("Daily reminder off"); try { if (window.__opNativeSchedule) window.__opNativeSchedule(window.__opIdea.state()); } catch (e) {} };
  ov.querySelector("#shCancel").onclick = close;
  document.body.appendChild(ov);
}
async function enableReminder(lang, close) {
  const ti = document.getElementById("shTime");
  if (ti && ti.value) localStorage.setItem("op_idea_time", ti.value);
  if (isNativeApp()) {
    // Native (Android): skip the web Notification gate; the Capacitor layer handles permission + scheduling.
    localStorage.setItem("op_idea_notify", "1");
    localStorage.setItem("op_idea_lang", lang);
    if (close) close();
    if (state.route === "home") renderHome();
    try { if (window.__opNativeSchedule) await window.__opNativeSchedule(window.__opIdea.state()); } catch (e) {}
    toast("Daily reminder on in " + (LANGNAME[lang] || lang) + " at " + reminderTime());
    return;
  }
  if (!("Notification" in window)) { toast("Notifications aren't supported here"); if (close) close(); return; }
  let perm = Notification.permission;
  if (perm !== "granted") { try { perm = await Notification.requestPermission(); } catch (e) {} }
  if (perm !== "granted") { toast("Allow notifications to get the daily idea"); if (close) close(); return; }
  localStorage.setItem("op_idea_notify", "1");
  localStorage.setItem("op_idea_lang", lang);
  const it = ideaForSeed(daySeed(), lang);
  const title = IDEA_OF_DAY[lang] || IDEA_OF_DAY.en;
  const body = it ? (it.text.length > 140 ? it.text.slice(0, 137) + "…" : it.text) : "";
  try {
    const reg = navigator.serviceWorker && await navigator.serviceWorker.ready;
    if (reg && reg.showNotification) reg.showNotification(title, { body, tag: "idea-of-day", icon: "icons/icon-512.jpg", badge: "icons/icon-512.jpg", lang });
    else new Notification(title, { body, lang });
  } catch (e) { try { new Notification(title, { body }); } catch (_) {} }
  if (close) close();
  if (state.route === "home") renderHome();
  toast("Daily idea on in " + (LANGNAME[lang] || lang) + " — sample sent");
  try { if (window.__opNativeSchedule) window.__opNativeSchedule(window.__opIdea.state()); } catch (e) {}
}
function toast(msg) {
  let t = document.getElementById("op-toast");
  if (!t) { t = document.createElement("div"); t.id = "op-toast"; document.body.appendChild(t); }
  t.textContent = msg; t.classList.add("show");
  clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("show"), 2800);
}

// Stable bridge for the native (Capacitor) layer to schedule daily notifications.
// The native side implements window.__opNativeSchedule(state) and may read window.__opIdea.
window.__opIdea = {
  daySeed,
  forDate(d, lang) {
    lang = lang || reminderLang();
    const it = ideaForSeed(daySeed(d), lang);
    return { title: IDEA_OF_DAY[lang] || IDEA_OF_DAY.en, body: it ? it.text : "", book: it ? it.book.title : "" };
  },
  state() { return { on: localStorage.getItem("op_idea_notify") === "1", lang: reminderLang(), time: reminderTime() }; },
};

// Deterministic gradient angle (120-150deg) from the slug/title so a shelf of
// coverless tiles isn't identical wallpaper.
function tileAngle(b) {
  const s = b.slug || b.title || "x";
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = (h * 16777619) >>> 0; }
  return 120 + (h % 31);
}
// Branded no-cover tile: hero-purple gradient + white falcon watermark.
//  B = concept/research cards (faded falcon behind title, gold bar, big faded number + source).
//  D = a real book with no cover (falcon rising from the base, title + author, no number).
function tile(b) {
  const bg = `background:linear-gradient(${tileAngle(b)}deg,#5b4be3,#4b3fd6 60%,#4335c4)`;
  const falcon = `<img class="tl-falc" src="icons/algolytix-falcon-white.svg" alt="" aria-hidden="true">`;
  const research = b.category === SCI_CAT || !!b.source;
  if (research) {
    return `<div class="tile tl-b" style="${bg}">${falcon}
      <div class="rule"></div>
      <div class="tt">${esc(b.title)}</div>
      <div class="ta">${esc(b.author)}</div>
      <div class="wm">1</div></div>`;
  }
  return `<div class="tile tl-d" style="${bg}">${falcon}
    <div class="tt">${esc(b.title)}</div>
    <div class="ta">${esc(b.author)}</div></div>`;
}

function coverInner(b) {
  const saved = state.saved.has(b.slug) ? '<div class="star">&#9733;</div>' : "";
  const stub = (!b.en && !b.recommended) ? (b.cover ? '<div class="badge">verify</div>' : '<div class="badge badge-low">verify</div>') : "";
  const ctx = b.tag === "context" ? '<div class="badge ctx">context</div>' : "";
  const mat = b.mature ? '<div class="badge mature">18+</div>' : "";
  const con = b.badge === "Contested" ? `<div class="badge contested">${esc(CONTESTED[state.lang] || CONTESTED.en)}</div>` : "";
  const dd = b.dd ? `<div class="badge dd">${esc(ddL("badge"))}</div>` : "";
  const img = b.cover ? `<img loading="lazy" src="${esc(b.cover)}" alt="">` : tile(b);
  return img + saved + stub + ctx + mat + con + dd;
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

// Top-level 3-tab segmented switcher (Library · Recommended · Ideas). Active = white pill on purple.
function tabBar(active) {
  const bar = document.createElement("div");
  bar.className = "tabbar";
  const tab = (key, on, go) => {
    const b = document.createElement("button");
    b.className = "tb-tab" + (on ? " on" : "");
    b.textContent = uiL(key);
    b.onclick = go;
    return b;
  };
  bar.appendChild(tab("library", active === "library",
    () => { state.catFilter = null; setBack(false); openSearchBar(false); renderHome(); }));
  if (recsList().length) {
    bar.appendChild(tab("recommended", active === "recs",
      () => { state.recLane = null; setBack(false); openSearchBar(false); renderRecs(); }));
  }
  if (SHELF_SPINES.some(spineAvail)) {
    bar.appendChild(tab("ideas", active === "ideas",
      () => { setBack(false); openSearchBar(false); state.catFilter = null; renderIdeasTab(); }));
  }
  return bar;
}

// Library-tab category filter chips: "Library" (all owned) + each category.
function catChips() {
  const d = state.data;
  const strip = document.createElement("div");
  strip.className = "catstrip nostick";
  const chip = (label, active, onclick) => {
    const b = document.createElement("button");
    b.className = "catchip" + (active ? " on" : "");
    b.innerHTML = label;
    b.onclick = onclick;
    return b;
  };
  strip.appendChild(chip(`${esc(uiL("library"))} <span class="cc-n">${totalIdeas()}</span>`,
    state.catFilter === null && state.route === "home",
    () => { state.catFilter = null; setBack(false); openSearchBar(false); renderHome(); }));
  for (const cat of d.categories) {
    const n = d.books.filter((b) => b.category === cat || (b.shelves || []).includes(cat)).length;
    if (!n) continue;
    const col = CAT_COLOR[cat] || "#4b3fd6";
    strip.appendChild(chip(`<span class="cc-dot" style="background:${col}"></span>${esc(cat)}`,
      state.catFilter === cat && state.route === "home",
      () => { state.catFilter = cat; setBack(false); openSearchBar(false); renderHome(); }));
  }
  return strip;
}

// Horizontally-scrollable row of "standing book" spines (the signature idea-shelf treatment).
function spineRail(big) {
  const wrap = document.createElement("div");
  wrap.className = "rail-wrap" + (big ? " big" : "");
  const rail = document.createElement("div");
  rail.className = "spine-rail";
  SHELF_SPINES.filter(spineAvail).forEach((s) => {
    const el = document.createElement("button");
    el.className = "spine";
    el.style.setProperty("--spine", s.color);
    el.innerHTML = `<span class="sp-icon">${s.icon}</span>
      <span class="sp-name">${esc(s.label)}</span>
      <span class="sp-pages" aria-hidden="true"></span>`;
    el.onclick = () => {
      setBack(false); openSearchBar(false);
      if (s.kind === "idea") renderIdeaShelf(s.cat);
      else { state.catFilter = s.cat; renderHome(); }
    };
    rail.appendChild(el);
  });
  wrap.appendChild(rail);
  return wrap;
}

// Slim one-line "idea of the day" strip; taps open to the full quote + source + reminder.
function ideaStrip() {
  const it = ideaForSeed(daySeed());
  if (!it || !it.text) return null;
  const el = document.createElement("div");
  el.className = "idea-strip";
  const draw = (open) => {
    el.classList.toggle("open", open);
    const lbl = esc(IDEA_OF_DAY[state.lang] || IDEA_OF_DAY.en);
    if (open) {
      const on = localStorage.getItem("op_idea_notify") === "1";
      const base = (REMIND[state.lang] || REMIND.en)[on ? 1 : 0];
      const rl = on ? base + " · " + (LANGCODE[reminderLang()] || "") : base;
      el.innerHTML = `<div class="is-row"><span class="is-bulb">&#128161;</span>
          <span class="is-lbl">${lbl}</span><span class="is-chev">&#9652;</span></div>
        <p class="is-full">&ldquo;${esc(it.text)}&rdquo;</p>
        <div class="is-foot"><span class="is-from">${esc(it.book.title)} &middot; ${esc(it.book.author)}</span>
          <button class="is-bell${on ? " on" : ""}" id="ideaBell">${esc(rl)}</button></div>`;
      el.querySelector(".is-from").onclick = (e) => { e.stopPropagation(); openDetail(it.book.slug); };
      el.querySelector("#ideaBell").onclick = (e) => { e.stopPropagation(); openReminderSheet(); };
    } else {
      el.innerHTML = `<div class="is-row"><span class="is-bulb">&#128161;</span>
        <span class="is-lbl">${lbl}</span>
        <span class="is-quote">${esc(it.text)}</span>
        <span class="is-chev">&#9662;</span></div>`;
    }
    el.querySelector(".is-row").onclick = () => draw(!open);
  };
  draw(false);
  return el;
}

// Ideas tab: the standing-book shelves as the primary (full) view.
function renderIdeasTab() {
  state.route = "ideas";
  state.catFilter = null;
  setBack(false);
  clearReadBar();
  const frag = document.createDocumentFragment();
  frag.appendChild(tabBar("ideas"));
  const head = document.createElement("div");
  head.className = "ideas-head";
  head.innerHTML = `<h2>${esc(uiL("shelves"))}</h2><p>${esc(uiL("shelvesSub"))}</p>`;
  frag.appendChild(head);
  frag.appendChild(spineRail(true));

  // Start-here journeys
  const g = SCRIPT[state.lang] || "";
  const jh = document.createElement("div");
  jh.className = "ideas-head jr-sec";
  jh.innerHTML = `<h2 class="${g}">${esc(jrnL("journeys"))}</h2><p class="${g}">${esc(jrnL("journeysSub"))}</p>`;
  frag.appendChild(jh);
  const jwrap = document.createElement("div");
  jwrap.className = "jr-cards";
  JOURNEYS.forEach((j) => {
    const books = journeyBooks(j);
    if (!books.length) return;
    const done = books.filter((b) => state.read.has(b.slug)).length;
    const pct = Math.round(done / books.length * 100);
    const card = document.createElement("button");
    card.className = "jr-card";
    card.style.setProperty("--jr", j.color);
    card.innerHTML = `<div class="jc-t ${g}">${esc(jTitle(j))}</div>
      <div class="jc-sub">${books.length} ${esc(jrnL("books"))} &middot; ${done}/${books.length} ${esc(jrnL("done"))}</div>
      <div class="jc-bar"><span style="width:${pct}%"></span></div>`;
    card.onclick = () => renderJourney(j.id);
    jwrap.appendChild(card);
  });
  frag.appendChild(jwrap);

  view.replaceChildren(frag);
  window.scrollTo(0, 0);
}

function renderJourney(id) {
  const j = JOURNEYS.find((x) => x.id === id);
  if (!j) return renderIdeasTab();
  state.route = "journey"; state.journeyId = id;
  setBack(false); clearReadBar(); openSearchBar(false);
  const g = SCRIPT[state.lang] || "";
  const books = journeyBooks(j);
  const done = books.filter((b) => state.read.has(b.slug)).length;
  const pct = books.length ? Math.round(done / books.length * 100) : 0;
  const frag = document.createDocumentFragment();
  frag.appendChild(tabBar("ideas"));
  const back = document.createElement("button");
  back.className = "lane-back";
  back.innerHTML = `&#8249; ${esc(uiL("ideas"))}`;
  back.onclick = () => renderIdeasTab();
  frag.appendChild(back);
  const hero = document.createElement("div");
  hero.className = "jr-hero";
  hero.style.setProperty("--jr", j.color);
  hero.innerHTML = `<h2 class="${g}">${esc(jTitle(j))}</h2>
    <div class="jr-prog"><div class="jr-bar"><span style="width:${pct}%"></span></div>
    <span class="jr-n">${done}/${books.length} ${esc(jrnL("done"))}</span></div>`;
  frag.appendChild(hero);
  const list = document.createElement("div");
  list.className = "jr-list";
  books.forEach((b, i) => {
    const read = state.read.has(b.slug);
    const row = document.createElement("button");
    row.className = "jr-item" + (read ? " read" : "");
    row.innerHTML = `<span class="jr-num">${read ? "&#10003;" : (i + 1)}</span>
      <div class="jr-cv"><div class="cover">${coverInner(b)}</div></div>
      <div class="jr-meta"><div class="jr-t">${esc(b.title)}</div><div class="jr-a">${esc(b.author)}</div></div>`;
    row.onclick = () => openDetail(b.slug);
    list.appendChild(row);
  });
  frag.appendChild(list);
  view.replaceChildren(frag);
  window.scrollTo(0, 0);
}

function ideaCards(cat) {
  return (state.data && state.data.books || [])
    .filter((b) => b.category === cat)
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
}

// Render a shelf grouped by its books' A-D `section`, with a trailing
// "Also in your library" group for cross-tagged books that carry no section.
function appendSectioned(sec, books) {
  const names = [...new Set(books.filter((b) => b.section).map((b) => b.section))].sort();
  const addGroup = (label, list) => {
    if (!list.length) return;
    const sh = document.createElement("div");
    sh.className = "subhead";
    sh.textContent = label;
    sec.appendChild(sh);
    const grid = document.createElement("div");
    grid.className = "grid";
    list.forEach((b) => grid.appendChild(card(b)));
    sec.appendChild(grid);
  };
  for (const s of names) {
    addGroup(s.replace(/^[A-Z]\.\s*/, ""), books.filter((b) => b.section === s));
  }
  addGroup("Also in your library", books.filter((b) => !b.section));
}

// Preview ordering: real covers first (so the bounded home always looks polished), order else stable.
function previewOrder(books) {
  return books.filter((b) => b.cover).concat(books.filter((b) => !b.cover));
}
// The 6th "See all N" tile (distinct dashed-accent tile) that opens the full section.
function seeAllTile(total, onClick) {
  const el = document.createElement("button");
  el.className = "see-all-tile";
  el.innerHTML = `<span class="sa-chev">&#8594;</span>
    <span class="sa-top">${esc(uiL("seeAll"))} ${total}</span>
    <span class="sa-more">+${total - PREVIEW_SLOTS} ${esc(uiL("more"))}</span>`;
  el.onclick = onClick;
  return el;
}
// "See all →" affordance appended to a section header.
function headerSeeAll(sec, onClick) {
  const h = sec.querySelector(".cat-h");
  if (!h) return;
  const b = document.createElement("button");
  b.className = "cat-seeall";
  b.innerHTML = `${esc(uiL("seeAll"))} &#8594;`;
  b.onclick = onClick;
  h.appendChild(b);
}

function renderHome() {
  state.route = "home";
  setBack(false);
  clearReadBar();
  const d = state.data;
  const frag = document.createDocumentFragment();
  frag.appendChild(tabBar("library"));
  // Prominent-but-light search affordance at the top of the Library content.
  const searchCta = document.createElement("button");
  searchCta.className = "search-cta";
  searchCta.innerHTML = `<span class="sc-ico">&#9906;</span><span class="sc-ph ${SCRIPT[state.lang] || ""}">${esc(uiL("searchBooks"))}</span>`;
  searchCta.onclick = () => { setBack(false); state.query = ""; openSearchBar(true); renderSearch(); };
  frag.appendChild(searchCta);
  frag.appendChild(catChips());

  const cats = state.catFilter ? [state.catFilter] : d.categories;

  if (!state.catFilter) {
    // "My Added Reads" sits at the very top of Library — the single home for every +Added book.
    const ar = addedReadsShelf();
    if (ar) frag.appendChild(ar);
    const topRow = document.createElement("div");
    topRow.className = "home-top";
    const strip = ideaStrip();
    if (strip) topRow.appendChild(strip);
    const dice = document.createElement("button");
    dice.className = "dice-btn";
    dice.innerHTML = "&#127922;";
    dice.setAttribute("aria-label", youL("surprise"));
    dice.onclick = surpriseMe;
    topRow.appendChild(dice);
    frag.appendChild(topRow);

    const jb = jumpBackRail();
    if (jb) frag.appendChild(jb);

    if (SHELF_SPINES.some(spineAvail)) {
      const rh = document.createElement("div");
      rh.className = "rail-head";
      rh.textContent = uiL("shelves");
      frag.appendChild(rh);
      frag.appendChild(spineRail());
    }
  }

  for (const cat of cats) {
    // Owned books only. Added recs no longer scatter into category grids — they live once in
    // "My Added Reads" at the top, so an added book shows in exactly one consistent place.
    const books = d.books.filter((b) => b.category === cat || (b.shelves || []).includes(cat));
    if (!books.length) continue;
    const sec = document.createElement("section");
    sec.className = "cat";
    const col = CAT_COLOR[cat] || "#4b3fd6";
    sec.innerHTML = `<div class="cat-h"><span class="cat-dot" style="background:${col}"></span>
      <h2>${esc(cat)}</h2><span class="n">${books.length}</span></div>`;
    // On the multi-category overview, cap each section to a 6-slot preview; opening a
    // category (catFilter set) shows its full grid on its own screen.
    const openFull = () => { state.catFilter = cat; setBack(false); openSearchBar(false); renderHome(); };
    if (!state.catFilter && books.length > PREVIEW_SLOTS + 1) {
      const grid = document.createElement("div");
      grid.className = "grid";
      previewOrder(books).slice(0, PREVIEW_SLOTS).forEach((b) => grid.appendChild(card(b)));
      grid.appendChild(seeAllTile(books.length, openFull));
      sec.appendChild(grid);
      headerSeeAll(sec, openFull);
    } else if (books.some((b) => b.section)) {
      appendSectioned(sec, books);
    } else {
      const grid = document.createElement("div");
      grid.className = "grid";
      books.forEach((b) => grid.appendChild(card(b)));
      sec.appendChild(grid);
    }
    frag.appendChild(sec);
  }
  view.replaceChildren(frag);
  window.scrollTo(0, 0);
}

function recCard(b) {
  const el = document.createElement("div");
  el.className = "card rec-card";
  const saved = state.saved.has(b.slug);
  const sig = b.signal ? `<span class="rec-sig">${esc(b.signal)}</span>` : "";
  el.innerHTML = `<div class="cover">${coverInner(b)}${sig}</div>
    <div class="c-title">${esc(b.title)}</div>
    <div class="c-auth">${esc(b.author)}</div>
    ${b.because ? `<div class="c-because">${esc(b.because)}</div>` : ""}
    <button class="addlib ${saved ? "in" : ""}" data-slug="${esc(b.slug)}">${saved ? "&#9733; Saved" : "&#9734; Save"}</button>`;
  el.querySelector(".cover").onclick = () => openDetail(b.slug);
  el.querySelector(".c-title").onclick = () => openDetail(b.slug);
  el.querySelector(".addlib").onclick = (e) => {
    e.stopPropagation();
    toggleSaved(b.slug);
    renderRecs();
  };
  return el;
}

function toggleAdded(slug) {
  if (state.added.has(slug)) state.added.delete(slug); else state.added.add(slug);
  saveAdded();
}

function toggleSaved(slug) {
  if (state.saved.has(slug)) state.saved.delete(slug); else state.saved.add(slug);
  saveSaved();
}

function renderRecs() {
  state.route = "recs";
  const d = state.data;
  const recs = recsList();
  const frag = document.createDocumentFragment();
  frag.appendChild(tabBar("recs"));
  if (!state.recLane) frag.appendChild(tabHint("recHint")); // clarify: tapping reads now; Add only saves

  if (!state.recLane) {
    const intro = document.createElement("div");
    intro.className = "recs-intro";
    intro.innerHTML = `<div class="ri-spark">&#10022;</div>
      <h2>Recommended to read</h2>
      <p>${recs.length} books worth reading next, hand-picked across ${REC_LANES.filter((c) => recs.some((b) => b.category === c)).length} shelves.
         Tap <b>&#9734; Save</b> to keep any on your list.</p>`;
    frag.appendChild(intro);
  }

  const laneSec = (cat, books, capped) => {
    const sec = document.createElement("section");
    sec.className = "cat";
    const col = CAT_COLOR[cat] || "#4b3fd6";
    sec.innerHTML = `<div class="cat-h"><span class="cat-dot" style="background:${col}"></span>
      <h2>${esc(cat)}</h2><span class="n">${books.length}</span></div>`;
    const grid = document.createElement("div");
    grid.className = "grid";
    const openFull = () => { state.recLane = cat; renderRecs(); };
    if (capped && books.length > PREVIEW_SLOTS + 1) {
      previewOrder(books).slice(0, PREVIEW_SLOTS).forEach((b) => grid.appendChild(recCard(b)));
      grid.appendChild(seeAllTile(books.length, openFull));
      sec.appendChild(grid);
      headerSeeAll(sec, openFull);
    } else {
      books.forEach((b) => grid.appendChild(recCard(b)));
      sec.appendChild(grid);
    }
    return sec;
  };

  if (state.recLane) {
    const cat = state.recLane;
    const books = recs.filter((b) => b.category === cat);
    const back = document.createElement("button");
    back.className = "lane-back";
    back.innerHTML = `&#8249; ${esc(uiL("recommended"))}`;
    back.onclick = () => { state.recLane = null; renderRecs(); };
    frag.appendChild(back);
    frag.appendChild(laneSec(cat, books, false));
    view.replaceChildren(frag);
    window.scrollTo(0, 0);
    return;
  }

  const laneCats = [...new Set(recs.map((b) => b.category))].sort((a, b) => {
    const ia = REC_LANES.indexOf(a), ib = REC_LANES.indexOf(b);
    return (ia < 0 ? 999 : ia) - (ib < 0 ? 999 : ib);
  });
  for (const cat of laneCats) {
    const books = recs.filter((b) => b.category === cat);
    if (!books.length) continue;
    frag.appendChild(laneSec(cat, books, true));
  }
  view.replaceChildren(frag);
  window.scrollTo(0, 0);
}

function renderIdeaShelf(cat) {
  const sh = ideaShelf(cat);
  if (!sh) return renderHome();
  state.route = "shelf";
  state.shelfCat = cat;
  setBack(false);
  clearReadBar();
  const tab = state.shelfTab[cat] === "practice" ? "practice" : "ideas";
  const frag = document.createDocumentFragment();
  frag.appendChild(tabBar("ideas"));
  const back = document.createElement("button");
  back.className = "lane-back";
  back.innerHTML = `&#8249; ${esc(uiL("ideas"))}`;
  back.onclick = () => renderIdeasTab();
  frag.appendChild(back);

  const hero = document.createElement("div");
  hero.className = "sci-hero";
  hero.innerHTML = `<div class="sci-emoji">${sh.icon}</div>
    <h2>${esc(sh.cat)}</h2>
    <p class="sci-sub">${esc(sh.sub)}</p>`;
  frag.appendChild(hero);

  if (sh.banner) {
    const ban = document.createElement("div");
    ban.className = "shelf-banner " + (SCRIPT[state.lang] || "").trim();
    ban.textContent = typeof sh.banner === "string" ? sh.banner : (sh.banner[state.lang] || sh.banner.en);
    frag.appendChild(ban);
  }

  if (!sh.single) {
    const seg = document.createElement("div");
    seg.className = "sci-seg";
    seg.innerHTML = `<button class="ss-btn${tab === "ideas" ? " on" : ""}" data-t="ideas">${esc(sh.tab1)}</button>
      <button class="ss-btn${tab === "practice" ? " on" : ""}" data-t="practice">${esc(sh.tab2)}</button>`;
    seg.querySelectorAll(".ss-btn").forEach((b) => {
      b.onclick = () => { state.shelfTab[cat] = b.dataset.t; renderIdeaShelf(cat); };
    });
    frag.appendChild(seg);
  }

  const intro = document.createElement("p");
  intro.className = "sci-intro";

  if (tab === "ideas") {
    const cards = ideaCards(cat);
    intro.textContent = sh.ideasIntro(cards.length);
    frag.appendChild(intro);
    const grid = document.createElement("div");
    grid.className = "grid";
    cards.forEach((b) => grid.appendChild(card(b)));
    frag.appendChild(grid);
  } else {
    intro.textContent = sh.practiceIntro;
    frag.appendChild(intro);
    const books = sh.practice.map((s) => findBook(s)).filter(Boolean);
    if (books.length) {
      const grid = document.createElement("div");
      grid.className = "grid";
      books.forEach((b) => grid.appendChild(card(b)));
      frag.appendChild(grid);
    }
    if (sh.moreShelf && state.data.categories.includes(sh.moreShelf)) {
      const more = document.createElement("button");
      more.className = "sci-more";
      more.innerHTML = `Browse the full <b>${esc(sh.moreShelf)}</b> shelf &#8594;`;
      more.onclick = () => { state.catFilter = sh.moreShelf; setBack(false); renderHome(); };
      frag.appendChild(more);
    }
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
  // Saved spans BOTH owned books and recommendations; owned first, dedupe shared slugs.
  const seen = new Set();
  const books = state.data.books.concat(recsList()).filter((b) => {
    if (!state.saved.has(b.slug) || seen.has(b.slug)) return false;
    seen.add(b.slug); return true;
  });
  renderGrid(books, "No saved books yet. Tap the star on a book to save it.");
}

const FEEDBACK_NAME = "Dharmesh Rathod";
function feedbackHref() {
  // Uses the public domain contact (not the personal address); keeps "OnePager" in the subject.
  const subj = encodeURIComponent("OnePager — Feedback");
  const body = encodeURIComponent("Hi " + FEEDBACK_NAME.split(" ")[0] + ",\n\nHere's my feedback on OnePager:\n\n");
  return `mailto:${PUBLIC_CONTACT}?subject=${subj}&body=${body}`;
}
function falconImg(cls) {
  return `<img class="falcon falcon-l${cls ? " " + cls : ""}" src="icons/algolytix-falcon.svg" alt="" aria-hidden="true">
    <img class="falcon falcon-d${cls ? " " + cls : ""}" src="icons/algolytix-falcon-white.svg" alt="" aria-hidden="true">`;
}

// ---- Legal / credits / privacy copy (trilingual). EN is the authoritative/legal version. ----
// Creator name is a user-confirmed placeholder; the public privacy contact email is NOT the
// personal feedback address (user to provide) — shown as a clearly-marked placeholder.
const CREATOR_NAME = "Dharmesh Rathod";
// Public contact address on the user's own domain (chosen for public use; NOT the personal gmail).
// Every in-app email link keeps "OnePager" in the subject so one inbox filter catches them all.
const PUBLIC_CONTACT = "dharmesh.rathod@algolytix.us";
const PRIVACY_CONTACT = PUBLIC_CONTACT;
const PRIVACY_UPDATED = "4 December 2026";
function contactHref(tag) {
  return `mailto:${PUBLIC_CONTACT}?subject=${encodeURIComponent("OnePager — " + tag)}`;
}

const ABOUT_T = {
  en: {
    intro: "OnePager is a free, non-commercial reading companion built for one family and shared with love. It distills a personal library of 600+ books into short, trilingual one-pagers (English · ગુજરાતી · हिन्दी) so big ideas are easy to revisit — for grown-ups and kids alike.",
    inLib: "in library", recommended: "recommended", languages: "languages",
    createdBy: "Created & curated by", creatorRole: "Creator · Algolytix",
    creditsH: "Credits & sources",
    credits: [
      "Book cover images and details are provided by Google Books and the Open Library — © their respective publishers and authors.",
      "The books themselves belong to their authors and publishers. OnePager is not affiliated with or endorsed by them.",
      "Summaries are original, written for learning, and are not a substitute for the books.",
    ],
    disclaimerH: "About the summaries",
    license: "Free for personal, non-commercial use — licensed CC BY-NC (credit the creator, don't sell it).",
    privacyLink: "Privacy policy", feedback: "Send feedback",
    feedbackNote: "Questions or ideas? Tap Send feedback — it opens your mail app. Made with love for family and friends.",
  },
  gu: {
    intro: "OnePager એક મફત, બિન-વ્યાવસાયિક વાંચન-સાથી છે — એક પરિવાર માટે બનાવેલું અને પ્રેમથી વહેંચેલું. એ 600+ પુસ્તકોની અંગત લાઇબ્રેરીને ટૂંકા, ત્રિભાષી વન-પેજર (English · ગુજરાતી · हिन्दी) માં નિચોવે છે, જેથી મોટા વિચારો ફરી જોવા સરળ બને — મોટેરાં અને બાળકો બંને માટે.",
    inLib: "લાઇબ્રેરીમાં", recommended: "ભલામણ", languages: "ભાષાઓ",
    createdBy: "બનાવ્યું અને પસંદ કર્યું", creatorRole: "સર્જક · Algolytix",
    creditsH: "શ્રેય અને સ્રોત",
    credits: [
      "પુસ્તકોના કવર-ચિત્રો અને વિગતો Google Books અને Open Library દ્વારા પૂરા પાડવામાં આવ્યા છે — © તેમના સંબંધિત પ્રકાશકો અને લેખકો.",
      "પુસ્તકો પોતે તેમના લેખકો અને પ્રકાશકોની માલિકીના છે. OnePager તેમની સાથે સંલગ્ન કે તેમના દ્વારા સમર્થિત નથી.",
      "સારાંશો મૂળ છે, શીખવા માટે લખાયેલા, અને પુસ્તકોનો વિકલ્પ નથી.",
    ],
    disclaimerH: "સારાંશો વિશે",
    license: "અંગત, બિન-વ્યાવસાયિક ઉપયોગ માટે મફત — CC BY-NC લાઇસન્સ (સર્જકને શ્રેય આપો, વેચો નહીં).",
    privacyLink: "ગોપનીયતા નીતિ", feedback: "પ્રતિસાદ મોકલો",
    feedbackNote: "પ્રશ્નો કે વિચારો? પ્રતિસાદ મોકલો પર ટૅપ કરો — એ તમારી મેઇલ એપ ખોલશે. પરિવાર અને મિત્રો માટે પ્રેમથી બનાવ્યું.",
  },
  hi: {
    intro: "OnePager एक निःशुल्क, ग़ैर-व्यावसायिक पठन-साथी है — एक परिवार के लिए बनाया और प्रेम से साझा किया गया। यह 600+ पुस्तकों की निजी लाइब्रेरी को छोटे, त्रिभाषी वन-पेजर (English · ગુજરાતી · हिन्दी) में समेटता है, ताकि बड़े विचार दोबारा देखना आसान हो — बड़ों और बच्चों दोनों के लिए।",
    inLib: "लाइब्रेरी में", recommended: "अनुशंसित", languages: "भाषाएँ",
    createdBy: "बनाया और चुना", creatorRole: "निर्माता · Algolytix",
    creditsH: "श्रेय और स्रोत",
    credits: [
      "पुस्तकों के कवर-चित्र और विवरण Google Books और Open Library द्वारा उपलब्ध कराए गए हैं — © उनके संबंधित प्रकाशक और लेखक।",
      "पुस्तकें स्वयं उनके लेखकों और प्रकाशकों की संपत्ति हैं। OnePager उनसे संबद्ध या उनके द्वारा समर्थित नहीं है।",
      "सारांश मूल हैं, सीखने के लिए लिखे गए, और पुस्तकों का विकल्प नहीं हैं।",
    ],
    disclaimerH: "सारांशों के बारे में",
    license: "निजी, ग़ैर-व्यावसायिक उपयोग के लिए निःशुल्क — CC BY-NC लाइसेंस (निर्माता को श्रेय दें, बेचें नहीं)।",
    privacyLink: "गोपनीयता नीति", feedback: "प्रतिक्रिया भेजें",
    feedbackNote: "प्रश्न या विचार? प्रतिक्रिया भेजें पर टैप करें — यह आपका मेल ऐप खोलेगा। परिवार और मित्रों के लिए प्रेम से बनाया।",
  },
};
// Copyright notice (short) — trilingual, as provided in the legal copy.
const COPYRIGHT_T = {
  en: "© 2026 " + CREATOR_NAME + " · Algolytix. App design, curation, and original summaries. Book titles, cover images, and all book content are the property of their respective authors and publishers. A free, non-commercial educational project — not affiliated with or endorsed by them.",
  gu: "© 2026 ધર્મેશ રાઠોડ · Algolytix. એપ ડિઝાઇન, પસંદગી અને મૂળ સારાંશો. પુસ્તકોના શીર્ષક, કવર છબીઓ અને તમામ પુસ્તક-સામગ્રી તેમના સંબંધિત લેખકો અને પ્રકાશકોની માલિકીની છે. આ એક મફત, બિન-વ્યાવસાયિક શૈક્ષણિક પ્રોજેક્ટ છે — તેમની સાથે સંલગ્ન કે તેમના દ્વારા સમર્થિત નથી.",
  hi: "© 2026 धर्मेश राठौड़ · Algolytix. ऐप डिज़ाइन, चयन और मूल सारांश। पुस्तकों के शीर्षक, कवर चित्र और समस्त पुस्तक-सामग्री उनके संबंधित लेखकों और प्रकाशकों की संपत्ति हैं। यह एक निःशुल्क, ग़ैर-व्यावसायिक शैक्षिक परियोजना है — उनसे संबद्ध या उनके द्वारा समर्थित नहीं।",
};
// Summaries disclaimer (one line) — trilingual, as provided.
const DISCLAIMER_T = {
  en: "Original summaries written for learning — a starting point, not a substitute for reading the book.",
  gu: "શીખવા માટે લખાયેલા મૂળ સારાંશો — શરૂઆતનો આધાર, પુસ્તક વાંચવાનો વિકલ્પ નથી.",
  hi: "सीखने के लिए लिखे गए मूल सारांश — एक शुरुआत, पुस्तक पढ़ने का विकल्प नहीं।",
};

function renderAbout() {
  state.route = "about";
  const d = state.data;
  const t = ABOUT_T[state.lang] || ABOUT_T.en;
  const g = SCRIPT[state.lang] || "";
  const mail = feedbackHref();
  const initials = CREATOR_NAME.split(" ").map((s) => s[0]).join("").slice(0, 2).toUpperCase();
  view.innerHTML = `<div class="about">
    <div class="about-hero">
      <div class="ah-tile"><img src="icons/algolytix-falcon-white.svg" alt=""></div>
      <h2>OnePager</h2>
      <div class="ah-by">by Algolytix</div>
    </div>
    <div class="about-body">
      <p class="${g}">${esc(t.intro)}</p>
      <div class="stats">
        <div class="stat"><b>${d.count}</b><span class="${g}">${esc(t.inLib)}</span></div>
        <div class="stat"><b>${recsList().length}</b><span class="${g}">${esc(t.recommended)}</span></div>
        <div class="stat"><b>3</b><span class="${g}">${esc(t.languages)}</span></div>
      </div>
      <a class="creator" href="${mail}">
        <span class="av">${esc(initials)}</span>
        <span class="ctext"><b>${esc(CREATOR_NAME)}</b><small class="${g}">${esc(t.creatorRole)}</small></span>
        <span class="cmail">&#9993;</span>
      </a>
      <a class="fbk" href="${mail}"><span>&#9993;</span> ${esc(t.feedback)}</a>
      <p class="brand-note ${g}">${esc(t.feedbackNote)}</p>

      <div class="legal-sec">
        <h3 class="${g}">${esc(t.creditsH)}</h3>
        <ul class="legal-list">${t.credits.map((c) => `<li class="${g}">${esc(c)}</li>`).join("")}</ul>
      </div>
      <div class="legal-sec">
        <h3 class="${g}">${esc(t.disclaimerH)}</h3>
        <p class="legal-note ${g}">${esc(DISCLAIMER_T[state.lang] || DISCLAIMER_T.en)}</p>
      </div>

      <button class="privacy-link" id="privacyLink">${esc(t.privacyLink)} &#8594;</button>
      <button class="privacy-link" id="replayIntro">${esc((ONB_T[state.lang] || ONB_T.en).replay)} &#8594;</button>

      <p class="copyright ${g}">${esc(COPYRIGHT_T[state.lang] || COPYRIGHT_T.en)}</p>
      <p class="license ${g}">${esc(t.license)}</p>
      <div class="algo-stamp"><span>An <b>Algolytix</b> app &middot; v1.0</span></div>
    </div>
  </div>`;
  const pl = document.getElementById("privacyLink");
  if (pl) pl.onclick = () => { state.prevRoute = "about"; setBack(true); renderPrivacy(); };
  const ri = document.getElementById("replayIntro");
  if (ri) ri.onclick = () => showOnboarding(true);
  window.scrollTo(0, 0);
}

const PRIVACY_T = {
  en: {
    title: "Privacy Policy", updated: "Last updated: " + PRIVACY_UPDATED,
    intro: "OnePager is a free, non-commercial educational app made for families, including children.",
    secs: [
      ["What we collect: Nothing.", "OnePager has no user accounts, no sign-in, no ads, and no analytics or third-party tracking. We do not collect, store, or transmit any personal information about you."],
      ["On-device storage", "The app saves a few preferences — your chosen language, light or dark theme, and any books you Save — only on your own device, using its local storage. This stays on your device and is not sent to us or anyone else. Clearing the app's data removes it."],
      ["Fonts & content", "Everything the app needs — book covers, all book data, and the typefaces — is bundled inside the app itself. Nothing is requested from any third party, so simply using OnePager sends nothing anywhere and nothing about you leaves your device."],
      ["Children's privacy", "Because the app collects no personal data, it collects nothing from children or anyone else. It is designed to comply with children's-privacy principles."],
      ["Changes", "If this policy ever changes (for example, if a future version adds analytics), we will update this page and the date above."],
    ],
    contactH: "Contact",
    contact: PRIVACY_CONTACT || "A public contact email will be added here before the Google Play release.",
  },
  gu: {
    title: "ગોપનીયતા નીતિ", updated: "છેલ્લે અપડેટ: " + PRIVACY_UPDATED,
    intro: "OnePager એક મફત, બિન-વ્યાવસાયિક શૈક્ષણિક એપ છે, જે પરિવારો માટે — બાળકો સહિત — બનાવેલી છે.",
    secs: [
      ["અમે શું એકત્ર કરીએ છીએ: કશું જ નહીં.", "OnePager માં કોઈ યુઝર એકાઉન્ટ નથી, સાઇન-ઇન નથી, જાહેરાતો નથી, અને કોઈ analytics કે ત્રીજા-પક્ષનું ટ્રેકિંગ નથી. અમે તમારી કોઈ અંગત માહિતી એકત્ર, સંગ્રહ કે પ્રસારિત કરતા નથી."],
      ["ઉપકરણ પર સંગ્રહ", "એપ થોડીક પસંદગીઓ સાચવે છે — તમારી ભાષા, આછો કે ઘેરો થીમ, અને તમે Save કરેલાં પુસ્તકો — ફક્ત તમારા જ ઉપકરણ પર, તેના local storage માં. એ તમારા ઉપકરણ પર જ રહે છે, અમને કે બીજા કોઈને મોકલાતું નથી. એપનો ડેટા સાફ કરવાથી એ દૂર થાય છે."],
      ["ફૉન્ટ અને સામગ્રી", "એપને જે જોઈએ તે બધું — પુસ્તકોના કવર, તમામ પુસ્તક-ડેટા અને ટાઇપફેસ — એપમાં જ બંડલ કરેલું છે. કોઈ ત્રીજા-પક્ષ પાસેથી કશું મંગાવાતું નથી, એટલે OnePager વાપરવાથી ક્યાંય કશું મોકલાતું નથી અને તમારા વિશે કશું તમારા ઉપકરણમાંથી બહાર જતું નથી."],
      ["બાળકોની ગોપનીયતા", "એપ કોઈ અંગત ડેટા એકત્ર કરતી ન હોવાથી, એ બાળકો કે બીજા કોઈ પાસેથી કશું એકત્ર કરતી નથી. બાળ-ગોપનીયતા સિદ્ધાંતોને અનુસરવા માટે ડિઝાઇન કરેલી છે."],
      ["ફેરફારો", "જો આ નીતિ ક્યારેય બદલાય (દા.ત. ભવિષ્યની આવૃત્તિ analytics ઉમેરે), તો અમે આ પાનું અને ઉપરની તારીખ અપડેટ કરીશું."],
    ],
    contactH: "સંપર્ક",
    contact: PRIVACY_CONTACT || "Google Play રિલીઝ પહેલાં અહીં એક જાહેર સંપર્ક ઇમેઇલ ઉમેરાશે.",
  },
  hi: {
    title: "गोपनीयता नीति", updated: "अंतिम अद्यतन: " + PRIVACY_UPDATED,
    intro: "OnePager एक निःशुल्क, ग़ैर-व्यावसायिक शैक्षिक ऐप है, जो परिवारों के लिए — बच्चों सहित — बनाई गई है।",
    secs: [
      ["हम क्या एकत्र करते हैं: कुछ भी नहीं।", "OnePager में कोई यूज़र अकाउंट नहीं, साइन-इन नहीं, विज्ञापन नहीं, और कोई analytics या तीसरे-पक्ष की ट्रैकिंग नहीं है। हम आपकी कोई भी व्यक्तिगत जानकारी एकत्र, संग्रहित या प्रेषित नहीं करते।"],
      ["डिवाइस पर संग्रह", "ऐप कुछ प्राथमिकताएँ सहेजता है — आपकी भाषा, हल्का या गहरा थीम, और आपके Save किए हुए पुस्तकें — केवल आपके ही डिवाइस पर, उसके local storage में। यह आपके डिवाइस पर ही रहता है, हमें या किसी और को नहीं भेजा जाता। ऐप का डेटा साफ़ करने पर यह हट जाता है।"],
      ["फ़ॉन्ट और सामग्री", "ऐप को जो कुछ चाहिए — पुस्तकों के कवर, सभी पुस्तक-डेटा और टाइपफ़ेस — सब ऐप में ही बंडल है। किसी तीसरे-पक्ष से कुछ भी नहीं मँगाया जाता, इसलिए OnePager इस्तेमाल करने से कहीं कुछ नहीं भेजा जाता और आपके बारे में कुछ भी आपके डिवाइस से बाहर नहीं जाता।"],
      ["बच्चों की गोपनीयता", "चूँकि ऐप कोई व्यक्तिगत डेटा एकत्र नहीं करता, यह बच्चों या किसी और से कुछ भी एकत्र नहीं करता। बाल-गोपनीयता सिद्धांतों के अनुरूप डिज़ाइन किया गया है।"],
      ["परिवर्तन", "यदि यह नीति कभी बदलती है (उदाहरण के लिए, भविष्य का संस्करण analytics जोड़ता है), तो हम इस पृष्ठ और ऊपर की तारीख़ को अद्यतन करेंगे।"],
    ],
    contactH: "संपर्क",
    contact: PRIVACY_CONTACT || "Google Play रिलीज़ से पहले यहाँ एक सार्वजनिक संपर्क ईमेल जोड़ा जाएगा।",
  },
};

function renderPrivacy() {
  state.route = "privacy";
  const t = PRIVACY_T[state.lang] || PRIVACY_T.en;
  const g = SCRIPT[state.lang] || "";
  const rt = document.getElementById("rbTitle"); if (rt) rt.textContent = t.title;
  const secs = t.secs.map((s) =>
    `<div class="pp-sec"><h3 class="${g}">${esc(s[0])}</h3><p class="${g}">${esc(s[1])}</p></div>`).join("");
  const contactLine = PRIVACY_CONTACT
    ? `<a href="${contactHref("Privacy")}">${esc(PRIVACY_CONTACT)}</a>`
    : `<span class="${g}">${esc(t.contact)}</span>`;
  view.innerHTML = `<div class="privacy">
    <h2 class="${g}">OnePager — ${esc(t.title)}</h2>
    <p class="pp-upd">${esc(t.updated)}</p>
    <p class="pp-intro ${g}">${esc(t.intro)}</p>
    ${secs}
    <div class="pp-sec"><h3 class="${g}">${esc(t.contactH)}</h3><p>${contactLine}</p></div>
  </div>`;
  window.scrollTo(0, 0);
}

// ---- You screen i18n ----
const YOU_T = {
  en: { you: "You", explored: "ideas explored", of: "of", streak: "day streak", saved: "saved",
        languages: "languages", milestones: "Milestones", inProgress: "Shelves in progress",
        reminder: "Daily idea reminder", remindOn: "On", remindOff: "Off",
        who: "Who's reading?", onDevice: "Saved on this device only", add: "Add",
        newProfile: "New profile", editProfile: "Edit profile", name: "Name", color: "Color",
        readLang: "Default reading language", save: "Save", cancel: "Cancel", del: "Remove",
        jumpBack: "Jump back in", surprise: "Surprise me", start: "Open a one-pager to begin.",
        settings: "Settings", darkMode: "Dark mode", lightMode: "Light mode", textSize: "Text size",
        savedList: "Saved books", about: "About & privacy", search: "Search", sizeS: "S", sizeM: "M", sizeL: "L" },
  gu: { you: "તમે", explored: "વિચારો જોયા", of: "માંથી", streak: "દિવસની શૃંખલા", saved: "સાચવ્યા",
        languages: "ભાષાઓ", milestones: "સિદ્ધિઓ", inProgress: "ચાલુ શેલ્ફ",
        reminder: "રોજનું વિચાર રિમાઇન્ડર", remindOn: "ચાલુ", remindOff: "બંધ",
        who: "કોણ વાંચે છે?", onDevice: "ફક્ત આ ઉપકરણ પર સાચવેલું", add: "ઉમેરો",
        newProfile: "નવી પ્રોફાઇલ", editProfile: "પ્રોફાઇલ સંપાદિત કરો", name: "નામ", color: "રંગ",
        readLang: "વાંચવાની મૂળ ભાષા", save: "સાચવો", cancel: "રદ કરો", del: "દૂર કરો",
        jumpBack: "ફરી શરૂ કરો", surprise: "કંઈક નવું", start: "શરૂ કરવા એક વન-પેજર ખોલો.",
        settings: "સેટિંગ્સ", darkMode: "ડાર્ક મોડ", lightMode: "લાઇટ મોડ", textSize: "લખાણનું કદ",
        savedList: "સાચવેલાં પુસ્તકો", about: "વિશે અને ગોપનીયતા", search: "શોધો", sizeS: "S", sizeM: "M", sizeL: "L" },
  hi: { you: "आप", explored: "विचार देखे", of: "में से", streak: "दिन की श्रृंखला", saved: "सहेजे",
        languages: "भाषाएँ", milestones: "उपलब्धियाँ", inProgress: "जारी शेल्फ़",
        reminder: "रोज़ का विचार रिमाइंडर", remindOn: "चालू", remindOff: "बंद",
        who: "कौन पढ़ रहा है?", onDevice: "केवल इसी डिवाइस पर सहेजा गया", add: "जोड़ें",
        newProfile: "नई प्रोफ़ाइल", editProfile: "प्रोफ़ाइल संपादित करें", name: "नाम", color: "रंग",
        readLang: "डिफ़ॉल्ट पढ़ने की भाषा", save: "सहेजें", cancel: "रद्द करें", del: "हटाएँ",
        jumpBack: "फिर से शुरू करें", surprise: "कुछ नया", start: "शुरू करने के लिए एक वन-पेजर खोलें।",
        settings: "सेटिंग्स", darkMode: "डार्क मोड", lightMode: "लाइट मोड", textSize: "टेक्स्ट आकार",
        savedList: "सहेजी पुस्तकें", about: "परिचय और गोपनीयता", search: "खोजें", sizeS: "S", sizeM: "M", sizeL: "L" },
};
const youL = (k) => (YOU_T[state.lang] || YOU_T.en)[k] || YOU_T.en[k] || k;

function updateAvatar() {
  const p = activeProfile(); if (!p) return;
  const btn = document.getElementById("youBtn"); if (!btn) return;
  btn.style.background = p.color;
  const ini = btn.querySelector(".av-ini"); if (ini) ini.textContent = profInitial(p.name);
}

function surpriseMe() {
  const cur = state.current && state.current.slug;
  const pool = [...state.data.books, ...recsList()].filter((b) => b.en && b.slug !== cur);
  if (!pool.length) return;
  const b = pool[Math.floor(Math.random() * pool.length)];
  setBack(false); openSearchBar(false); openDetail(b.slug);
}

// "Jump back in" rail: the active profile's recently-opened one-pagers (hidden when empty).
function jumpBackRail() {
  const books = (state.recents || []).map((s) => findBook(s)).filter(Boolean).slice(0, 5);
  if (!books.length) return null;
  const wrap = document.createElement("div");
  const head = document.createElement("div");
  head.className = "rail-head";
  head.textContent = youL("jumpBack");
  wrap.appendChild(head);
  const rail = document.createElement("div");
  rail.className = "jb-rail";
  books.forEach((b) => {
    const el = document.createElement("button");
    el.className = "jb-item";
    el.innerHTML = `<div class="cover">${coverInner(b)}</div>`;
    el.onclick = () => openDetail(b.slug);
    rail.appendChild(el);
  });
  wrap.appendChild(rail);
  return wrap;
}

// One-line clarifying hint under the tab switcher (read-vs-save on Recommended).
function tabHint(key) {
  const el = document.createElement("div");
  el.className = "tab-hint" + (SCRIPT[state.lang] || "");
  el.textContent = uiL(key);
  return el;
}

// "My Added Reads": every book the user has +Added, from ANY lane (owned-looking recs too).
// The single, consistent home for added books; hidden when nothing is added.
function addedReadsShelf() {
  const seen = new Set();
  const books = state.data.books.concat(recsList()).filter((b) => {
    if (!state.saved.has(b.slug) || seen.has(b.slug)) return false;
    seen.add(b.slug); return true;
  });
  if (!books.length) return null;
  const wrap = document.createElement("div");
  wrap.className = "added-shelf";
  const head = document.createElement("div");
  head.className = "rail-head";
  head.innerHTML = `${esc(uiL("mySaved"))} <span class="ar-n">${books.length}</span>`;
  wrap.appendChild(head);
  const rail = document.createElement("div");
  rail.className = "added-rail";
  books.forEach((b) => {
    const el = document.createElement("button");
    el.className = "added-item";
    el.innerHTML = `<div class="cover">${coverInner(b)}</div><div class="ar-t">${esc(b.title)}</div>`;
    el.onclick = () => openDetail(b.slug);
    rail.appendChild(el);
  });
  wrap.appendChild(rail);
  return wrap;
}

function shelfMeters() {
  const rows = [];
  for (const sh of IDEA_SHELVES) {
    const cards = ideaCards(sh.cat); if (!cards.length) continue;
    rows.push({ label: sh.cat, done: cards.filter((b) => state.read.has(b.slug)).length, total: cards.length });
  }
  const add = (cat, bs) => {
    const done = bs.filter((b) => state.read.has(b.slug)).length;
    if (done > 0) rows.push({ label: cat, done, total: bs.length });
  };
  [...new Set(recsList().map((b) => b.category))].forEach((c) => add(c, recsList().filter((b) => b.category === c)));
  (state.data.categories || []).forEach((c) => add(c, state.data.books.filter((b) => b.category === c || (b.shelves || []).includes(c))));
  rows.sort((a, b) => {
    const ap = a.done > 0 && a.done < a.total, bp = b.done > 0 && b.done < b.total;
    return (bp ? 1 : 0) - (ap ? 1 : 0) || b.done - a.done;
  });
  return rows.slice(0, 7);
}

function renderYou() {
  state.route = "you";
  setBack(false); clearReadBar(); openSearchBar(false);
  const p = activeProfile();
  const g = SCRIPT[state.lang] || "";
  const explored = state.read.size, total = totalIdeas();
  const remindOn = localStorage.getItem("op_idea_notify") === "1";
  const frag = document.createDocumentFragment();
  frag.appendChild(tabBar("you"));

  const hero = document.createElement("div");
  hero.className = "you-hero";
  const dark = state.theme === "dark";
  hero.innerHTML = `<button class="you-av" style="background:${p.color}">${esc(profInitial(p.name))}</button>
    <div class="you-who"><b>${esc(p.name)}</b><button class="you-switch" id="youSwitch">${esc(youL("who"))} &#8594;</button></div>
    <button class="you-theme" id="youTheme" aria-label="${esc(dark ? youL("lightMode") : youL("darkMode"))}">${dark ? "&#9728;" : "&#9790;"}</button>`;
  frag.appendChild(hero);

  const big = document.createElement("div");
  big.className = "you-big";
  big.innerHTML = `<div class="yb-n">${explored}<span>/${total}</span></div>
    <div class="yb-l ${g}">${esc(youL("explored"))}</div>`;
  frag.appendChild(big);

  const stats = document.createElement("div");
  stats.className = "you-stats";
  stats.innerHTML = `
    <div class="ys"><b>${state.streak.count || 0}</b><span class="${g}">${esc(youL("streak"))}</span></div>
    <div class="ys"><b>${state.saved.size}</b><span class="${g}">${esc(youL("saved"))}</span></div>
    <div class="ys"><b>${state.readLangs.size}/3</b><span class="${g}">${esc(youL("languages"))}</span></div>`;
  frag.appendChild(stats);

  // Milestones
  const mt = MILESTONE_T[state.lang] || MILESTONE_T.en;
  const msec = document.createElement("div");
  msec.className = "you-sec";
  msec.innerHTML = `<h3 class="${g}">${esc(youL("milestones"))}</h3>`;
  const mgrid = document.createElement("div");
  mgrid.className = "badges";
  for (const m of MILESTONES) {
    const on = state.badges.has(m.id) || milestoneHit(m);
    const el = document.createElement("div");
    el.className = "badge-chip" + (on ? " on" : "");
    el.innerHTML = `<span class="bc-i">${on ? "&#127941;" : "&#128274;"}</span><span class="bc-t ${g}">${esc(mt[m.id])}</span>`;
    mgrid.appendChild(el);
  }
  msec.appendChild(mgrid);
  frag.appendChild(msec);

  // Shelves in progress
  const meters = shelfMeters();
  if (meters.length) {
    const psec = document.createElement("div");
    psec.className = "you-sec";
    psec.innerHTML = `<h3 class="${g}">${esc(youL("inProgress"))}</h3>`;
    meters.forEach((r) => {
      const row = document.createElement("div");
      row.className = "meter";
      const pct = Math.round(r.done / r.total * 100);
      row.innerHTML = `<div class="mt-top"><span class="mt-l ${g}">${esc(r.label)}</span><span class="mt-n">${r.done}/${r.total}</span></div>
        <div class="mt-bar"><span style="width:${pct}%"></span></div>`;
      psec.appendChild(row);
    });
    frag.appendChild(psec);
  }

  // Daily reminder row
  const rem = document.createElement("button");
  rem.className = "you-row";
  rem.innerHTML = `<span class="yr-i">&#128276;</span><span class="yr-l ${g}">${esc(youL("reminder"))}</span>
    <span class="yr-v ${remindOn ? "on" : ""}">${esc(remindOn ? youL("remindOn") : youL("remindOff"))}</span>`;
  rem.onclick = () => openReminderSheet();
  frag.appendChild(rem);

  const shr = document.createElement("button");
  shr.className = "you-row";
  shr.innerHTML = `<span class="yr-i">&#10148;</span><span class="yr-l ${g}">${esc(shareL("shareReading"))}</span><span class="yr-go">&#8594;</span>`;
  shr.onclick = openShareReading;
  frag.appendChild(shr);

  // ---- Settings (moved off the header in the Option-B declutter) ----
  const setSec = document.createElement("div");
  setSec.className = "you-sec";
  setSec.innerHTML = `<h3 class="${g}">${esc(youL("settings"))}</h3>`;
  frag.appendChild(setSec);

  // Text size (inline S / M / L)
  const szRow = document.createElement("div");
  szRow.className = "you-row size-row";
  szRow.innerHTML = `<span class="yr-i yr-a">A</span><span class="yr-l ${g}">${esc(youL("textSize"))}</span>
    <span class="fs-ctrl">${["s", "m", "l"].map((v) =>
      `<button data-fs="${v}" class="${state.fontSize === v ? "on" : ""}">${esc(youL("size" + v.toUpperCase()))}</button>`).join("")}</span>`;
  szRow.querySelectorAll(".fs-ctrl button").forEach((b) => b.onclick = () => {
    setFontSize(b.dataset.fs);
    szRow.querySelectorAll(".fs-ctrl button").forEach((x) => x.classList.toggle("on", x === b));
  });
  frag.appendChild(szRow);

  const mkRow = (icon, label, onClick) => {
    const r = document.createElement("button");
    r.className = "you-row";
    r.innerHTML = `<span class="yr-i">${icon}</span><span class="yr-l ${g}">${esc(label)}</span><span class="yr-go">&#8594;</span>`;
    r.onclick = onClick;
    return r;
  };
  frag.appendChild(mkRow("&#9734;", youL("savedList"), () => { setBack(false); openSearchBar(false); state.catFilter = null; renderBookmarks(); }));
  frag.appendChild(mkRow("&#9432;", youL("about"), () => { setBack(false); openSearchBar(false); renderAbout(); }));

  const dev = document.createElement("p");
  dev.className = "you-ondevice " + g;
  dev.innerHTML = `&#128274; ${esc(youL("onDevice"))}`;
  frag.appendChild(dev);

  view.replaceChildren(frag);
  document.getElementById("youSwitch").onclick = openProfileSheet;
  document.getElementById("youTheme").onclick = () => { toggleTheme(); renderYou(); };
  hero.querySelector(".you-av").onclick = () => openEditProfile(activeId());
  window.scrollTo(0, 0);
}

// "Who's reading?" sheet — profile tiles + Add. All local.
function openProfileSheet() {
  const ov = document.createElement("div");
  ov.className = "sheet-ov";
  const tiles = getProfiles().map((p) =>
    `<button class="pf-tile${p.id === activeId() ? " on" : ""}" data-id="${esc(p.id)}">
       <span class="pf-av" style="background:${p.color}">${esc(profInitial(p.name))}</span>
       <span class="pf-nm">${esc(p.name)}</span></button>`).join("");
  ov.innerHTML = `<div class="sheet">
    <div class="sh-h">${esc(youL("who"))}</div>
    <div class="pf-grid">${tiles}
      <button class="pf-tile pf-add" id="pfAdd"><span class="pf-av pf-plus">&#43;</span><span class="pf-nm">${esc(youL("add"))}</span></button>
    </div>
    <div class="sh-sub">&#128274; ${esc(youL("onDevice"))}</div>
    <button class="sh-cancel" id="pfCancel">${esc(youL("cancel"))}</button>
  </div>`;
  const close = () => ov.remove();
  ov.onclick = (e) => { if (e.target === ov) close(); };
  ov.querySelectorAll(".pf-tile[data-id]").forEach((b) => {
    b.onclick = () => { switchProfile(b.dataset.id); close(); updateAvatar(); renderYou(); toast(activeProfile().name); };
  });
  ov.querySelector("#pfAdd").onclick = () => { close(); openEditProfile(null); };
  ov.querySelector("#pfCancel").onclick = close;
  document.body.appendChild(ov);
}

function openEditProfile(id) {
  const existing = id ? getProfiles().find((p) => p.id === id) : null;
  const ov = document.createElement("div");
  ov.className = "sheet-ov";
  const colorDots = AVATAR_COLORS.map((c, i) =>
    `<button class="cd${(existing ? existing.color : AVATAR_COLORS[0]) === c ? " on" : ""}" data-c="${c}" style="background:${c}"></button>`).join("");
  ov.innerHTML = `<div class="sheet">
    <div class="sh-h">${esc(existing ? youL("editProfile") : youL("newProfile"))}</div>
    <input class="pf-input" id="pfName" placeholder="${esc(youL("name"))}" value="${existing ? esc(existing.name) : ""}" maxlength="24">
    <div class="pf-colors">${colorDots}</div>
    <div class="pf-langs">${["en", "gu", "hi"].map((l) =>
      `<button data-l="${l}" class="${(existing ? existing.langDefault : state.lang) === l ? "on" : ""}">${esc(LANGNAME[l])}</button>`).join("")}</div>
    <button class="sh-save" id="pfSave">${esc(youL("save"))}</button>
    ${existing && existing.id !== "default" ? `<button class="sh-off" id="pfDel">${esc(youL("del"))}</button>` : ""}
    <button class="sh-cancel" id="pfCancel2">${esc(youL("cancel"))}</button>
  </div>`;
  let color = existing ? existing.color : AVATAR_COLORS[0];
  let lang = existing ? existing.langDefault : state.lang;
  const close = () => ov.remove();
  ov.onclick = (e) => { if (e.target === ov) close(); };
  ov.querySelectorAll(".cd").forEach((b) => b.onclick = () => {
    color = b.dataset.c; ov.querySelectorAll(".cd").forEach((x) => x.classList.toggle("on", x === b));
  });
  ov.querySelectorAll(".pf-langs button").forEach((b) => b.onclick = () => {
    lang = b.dataset.l; ov.querySelectorAll(".pf-langs button").forEach((x) => x.classList.toggle("on", x === b));
  });
  ov.querySelector("#pfSave").onclick = () => {
    const nm = (ov.querySelector("#pfName").value || "").trim() || "Reader";
    if (existing) { updateProfile(existing.id, { name: nm, color, langDefault: lang }); }
    else { const nid = addProfile(nm, color, lang); switchProfile(nid); }
    close(); updateAvatar(); renderYou();
  };
  const del = ov.querySelector("#pfDel");
  if (del) del.onclick = () => {
    setProfiles(getProfiles().filter((p) => p.id !== existing.id));
    if (activeId() === existing.id) switchProfile("default");
    close(); updateAvatar(); renderYou();
  };
  ov.querySelector("#pfCancel2").onclick = close;
  document.body.appendChild(ov);
  setTimeout(() => { const i = ov.querySelector("#pfName"); if (i) i.focus(); }, 30);
}

// ---- Shareable idea card (on-device canvas image; no third party) ----
const SHARE_LANGS = { en: "EN", gu: "GJ", hi: "HI" };   // Latin labels, matching the globe toggle
const SHARE_T = {
  en: { share: "Share", shareIdea: "Share this idea", shareReading: "Share my reading",
        includeName: "Include my name", cancel: "Cancel", saved: "Image saved",
        copyLink: "Copy link", linkCopied: "Link copied", downloadImg: "Download image", close: "Close",
        readingLine: (nm, n) => `${nm} has explored ${n} ideas on OnePager`,
        myReading: (n) => `I've explored ${n} ideas on OnePager`,
        cap: (t) => `${t} — a one-page idea from OnePager` },
  gu: { share: "શેર કરો", shareIdea: "આ વિચાર શેર કરો", shareReading: "મારું વાંચન શેર કરો",
        includeName: "મારું નામ ઉમેરો", cancel: "રદ કરો", saved: "છબી સાચવી",
        copyLink: "લિંક કૉપિ કરો", linkCopied: "લિંક કૉપિ થઈ", downloadImg: "છબી ડાઉનલોડ કરો", close: "બંધ કરો",
        readingLine: (nm, n) => `${nm} એ OnePager પર ${n} વિચારો જોયા`,
        myReading: (n) => `મેં OnePager પર ${n} વિચારો જોયા`,
        cap: (t) => `${t} — OnePager માંથી એક-પાનાનો વિચાર` },
  hi: { share: "शेयर करें", shareIdea: "यह विचार शेयर करें", shareReading: "मेरा पठन शेयर करें",
        includeName: "मेरा नाम शामिल करें", cancel: "रद्द करें", saved: "छवि सहेजी गई",
        copyLink: "लिंक कॉपी करें", linkCopied: "लिंक कॉपी हुई", downloadImg: "छवि डाउनलोड करें", close: "बंद करें",
        readingLine: (nm, n) => `${nm} ने OnePager पर ${n} विचार देखे`,
        myReading: (n) => `मैंने OnePager पर ${n} विचार देखे`,
        cap: (t) => `${t} — OnePager से एक-पन्ने का विचार` },
};
const shareL = (k) => (SHARE_T[state.lang] || SHARE_T.en)[k] || SHARE_T.en[k] || k;

function loadImg(src) { return new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = src; }); }
function wrapLines(ctx, text, maxW) {
  const words = String(text).split(/\s+/); const lines = []; let line = "";
  for (const w of words) {
    const t = line ? line + " " + w : w;
    if (ctx.measureText(t).width > maxW && line) { lines.push(line); line = w; } else line = t;
  }
  if (line) lines.push(line);
  return lines;
}
function serifFam(lang) { return lang === "gu" ? "'Noto Serif Gujarati'" : lang === "hi" ? "'Noto Serif Devanagari'" : "'Noto Serif'"; }

async function buildShareCanvas(o) {
  const W = 1080, H = 1350, cv = document.createElement("canvas");
  cv.width = W; cv.height = H;
  const ctx = cv.getContext("2d");
  const g = ctx.createLinearGradient(0, 0, W, H);
  g.addColorStop(0, "#5b4be3"); g.addColorStop(0.55, "#4b3fd6"); g.addColorStop(1, "#3f33bf");
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const fam = serifFam(o.lang);
  try { await Promise.all([document.fonts.load(`600 60px ${fam}`), document.fonts.load(`700 42px ${fam}`), document.fonts.load(`700 40px 'Noto Serif'`)]); } catch (e) {}
  try { const f = await loadImg("icons/algolytix-falcon-white.svg"); ctx.globalAlpha = 0.07; ctx.drawImage(f, W / 2 - 360, H - 640, 720, 720); ctx.globalAlpha = 1; } catch (e) {}
  ctx.textAlign = "left"; ctx.fillStyle = "rgba(255,255,255,.95)";
  ctx.font = "700 40px 'Noto Serif'"; ctx.fillText("OnePager", 80, 112);
  ctx.strokeStyle = "rgba(255,255,255,.25)"; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(80, 150); ctx.lineTo(W - 80, 150); ctx.stroke();

  if (o.kind === "reading") {
    ctx.textAlign = "center"; ctx.fillStyle = "#fff";
    ctx.font = "700 320px 'Noto Serif'"; ctx.fillText(String(o.bigNum), W / 2, 580);
    ctx.font = `600 50px ${fam}`;
    wrapLines(ctx, o.subline, W - 200).slice(0, 4).forEach((ln, i) => ctx.fillText(ln, W / 2, 730 + i * 70));
  } else {
    ctx.fillStyle = "rgba(255,255,255,.28)"; ctx.font = "700 200px 'Noto Serif'"; ctx.fillText("“", 68, 340);
    ctx.fillStyle = "#fff"; ctx.font = `600 60px ${fam}`;
    const lines = wrapLines(ctx, o.quote, W - 180).slice(0, 7);
    let y = 440; lines.forEach((ln) => { ctx.fillText(ln, 90, y); y += 80; });
    y += 40;
    ctx.fillStyle = "rgba(255,255,255,.96)"; ctx.font = `700 44px ${fam}`;
    wrapLines(ctx, o.title, W - 180).slice(0, 2).forEach((ln) => { ctx.fillText(ln, 90, y); y += 56; });
    ctx.fillStyle = "rgba(255,255,255,.72)"; ctx.font = `400 34px ${fam}`; ctx.fillText(o.author || "", 90, y + 6);
  }
  if (o.name) { ctx.textAlign = "right"; ctx.fillStyle = "rgba(255,255,255,.8)"; ctx.font = "italic 32px 'Noto Serif'"; ctx.fillText("— " + o.name, W - 80, H - 72); }
  ctx.textAlign = "left"; ctx.fillStyle = "rgba(255,255,255,.6)"; ctx.font = "400 28px 'Noto Serif'"; ctx.fillText("algolytix.us/onepager", 80, H - 72);
  return cv;
}

// True when running inside the Capacitor (Android APK) WebView.
function isNativeCap() {
  try { return !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform()); }
  catch (e) { return false; }
}
// Strip the "data:...;base64," prefix → raw base64 (what @capacitor/filesystem wants).
function blobToBase64(blob) {
  return new Promise((res, rej) => {
    const r = new FileReader();
    r.onloadend = () => res(String(r.result).split(",")[1] || "");
    r.onerror = rej;
    r.readAsDataURL(blob);
  });
}
// Native Android share via @capacitor/share (+ @capacitor/filesystem for the image).
// Plugins are registered on window.Capacitor.Plugins by `cap sync` — no import needed (app.js is plain).
async function nativeShare(blob, filename, meta) {
  const P = window.Capacitor && window.Capacitor.Plugins;
  const Share = P && P.Share, FS = P && P.Filesystem;
  if (!Share) throw new Error("no-share-plugin");
  const base = { title: "OnePager", dialogTitle: "OnePager" };
  if (meta && meta.text) base.text = meta.text;
  if (meta && meta.url) base.url = meta.url;
  // Best case: write the PNG to the cache dir and attach it to the share sheet.
  if (FS && blob) {
    try {
      const b64 = await blobToBase64(blob);
      await FS.writeFile({ path: filename, data: b64, directory: "CACHE" });
      const { uri } = await FS.getUri({ path: filename, directory: "CACHE" });
      await Share.share(Object.assign({}, base, { files: [uri] }));
      return;
    } catch (e) { /* image step failed → degrade to link + caption only */ }
  }
  await Share.share(base);   // link + trilingual caption, still a real share sheet
}

async function shareOrDownload(cv, filename, meta) {
  const blob = await new Promise((r) => cv.toBlob(r, "image/png"));
  if (!blob) return;

  // 1) NATIVE (Capacitor APK): the real fix — a guaranteed Android share sheet.
  if (isNativeCap()) {
    try { await nativeShare(blob, filename, meta); return; }
    catch (e) { /* fall through to the web ladder / visible modal */ }
  }

  const file = new File([blob], filename, { type: "image/png" });
  // 2a) WEB — Web Share with the image file (+ link/caption where supported). Best web case.
  if (navigator.canShare && navigator.canShare({ files: [file] })) {
    const payload = { files: [file], title: "OnePager" };
    if (meta && meta.text) payload.text = meta.text;
    if (meta && meta.url) payload.url = meta.url;
    try {
      if (!navigator.canShare(payload)) { delete payload.url; delete payload.text; }
      await navigator.share(payload); return;
    } catch (e) { if (e && e.name === "AbortError") return; /* else fall through */ }
  }
  // 2b) WEB — Web Share with just link + caption. Opens the real OS sheet on nearly every phone/WebView.
  if (navigator.share && meta && (meta.text || meta.url)) {
    const p2 = { title: "OnePager" };
    if (meta.text) p2.text = meta.text;
    if (meta.url) p2.url = meta.url;
    try { await navigator.share(p2); return; }
    catch (e) { if (e && e.name === "AbortError") return; /* else fall through */ }
  }
  // 2c) DESKTOP / no Web Share — a VISIBLE result card (never a silent dead-end).
  openShareResult(blob, filename, meta);
}

// Fallback modal: shows the image + Copy-link + Download-image. Always something happens.
function openShareResult(blob, filename, meta) {
  const url = URL.createObjectURL(blob);
  const ov = document.createElement("div");
  ov.className = "sheet-ov";
  const link = meta && meta.url ? meta.url : "";
  ov.innerHTML = `<div class="sheet share-result">
    <div class="sh-h">${esc(shareL("share"))}</div>
    <div class="share-result-img"><img src="${url}" alt=""></div>
    ${link ? `<button class="sh-save" id="srCopy">${esc(shareL("copyLink"))}</button>` : ""}
    <button class="sh-save sh-save-alt" id="srDl">${esc(shareL("downloadImg"))}</button>
    <button class="sh-cancel" id="srClose">${esc(shareL("close"))}</button>
  </div>`;
  document.body.appendChild(ov);
  const close = () => { ov.remove(); setTimeout(() => URL.revokeObjectURL(url), 1500); };
  ov.onclick = (e) => { if (e.target === ov) close(); };
  const copyBtn = ov.querySelector("#srCopy");
  if (copyBtn) copyBtn.onclick = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) { await navigator.clipboard.writeText(link); }
      else { const ta = document.createElement("textarea"); ta.value = link; ta.style.position = "fixed"; ta.style.opacity = "0"; document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove(); }
      toast(shareL("linkCopied"));
    } catch (e) { toast(link); }
  };
  ov.querySelector("#srDl").onclick = () => {
    const a = document.createElement("a"); a.href = url; a.download = filename;
    document.body.appendChild(a); a.click(); a.remove();
    toast(shareL("saved"));
  };
  ov.querySelector("#srClose").onclick = close;
}

// shared sheet for both a book idea and the reading summary
function openShareSheet(opts) {
  const ov = document.createElement("div");
  ov.className = "sheet-ov";
  const langSel = opts.kind === "book"
    ? `<div class="share-langs">${["en", "gu", "hi"].map((l) => `<button data-l="${l}" class="${l === opts.lang ? "on" : ""}">${SHARE_LANGS[l]}</button>`).join("")}</div>`
    : "";
  ov.innerHTML = `<div class="sheet share-sheet">
    <div class="sh-h">${esc(opts.kind === "book" ? shareL("shareIdea") : shareL("shareReading"))}</div>
    <div class="share-preview"><canvas id="shareCanvas"></canvas></div>
    ${langSel}
    <label class="share-name"><input type="checkbox" id="shareName"${opts.withName ? " checked" : ""}> ${esc(shareL("includeName"))}</label>
    <button class="sh-save" id="shareGo">&#10148; ${esc(shareL("share"))}</button>
    <button class="sh-cancel" id="shareCancel">${esc(shareL("cancel"))}</button>
  </div>`;
  document.body.appendChild(ov);
  const canvasEl = ov.querySelector("#shareCanvas");
  const st = { lang: opts.lang, withName: !!opts.withName };
  const draw = async () => {
    const cv = await opts.make(st);
    canvasEl.width = cv.width; canvasEl.height = cv.height;
    canvasEl.getContext("2d").drawImage(cv, 0, 0);
    ov._cv = cv;
  };
  draw();
  const close = () => ov.remove();
  ov.onclick = (e) => { if (e.target === ov) close(); };
  ov.querySelectorAll(".share-langs button").forEach((btn) => btn.onclick = async () => {
    st.lang = btn.dataset.l; ov.querySelectorAll(".share-langs button").forEach((x) => x.classList.toggle("on", x === btn)); await draw();
  });
  ov.querySelector("#shareName").onchange = async (e) => { st.withName = e.target.checked; await draw(); };
  ov.querySelector("#shareGo").onclick = () => { if (ov._cv) shareOrDownload(ov._cv, opts.filename, opts.shareMeta ? opts.shareMeta(st) : null); };
  ov.querySelector("#shareCancel").onclick = close;
}

function openShareCard(b) {
  const defLang = b[state.lang] ? state.lang : (b.en ? "en" : (["gu", "hi"].find((l) => b[l]) || "en"));
  openShareSheet({
    kind: "book", lang: defLang, withName: false, filename: "onepager-" + b.slug + ".png",
    make: (st) => { const c = b[st.lang] || b.en; const l = b[st.lang] ? st.lang : "en";
      return buildShareCanvas({ kind: "book", lang: l, quote: c.one_big_thing, title: b.title, author: b.author, name: st.withName ? activeProfile().name : null }); },
    // the shared image also carries a deep link to this book + a trilingual caption
    shareMeta: (st) => ({ text: (SHARE_T[st.lang] || SHARE_T.en).cap(b.title), url: bookURL(b) }),
  });
}
function openShareReading() {
  const p = activeProfile();
  openShareSheet({
    kind: "reading", lang: state.lang, withName: true, filename: "onepager-reading.png",
    make: (st) => { const t = SHARE_T[state.lang] || SHARE_T.en;
      const sub = st.withName ? t.readingLine(p.name, state.read.size) : t.myReading(state.read.size);
      return buildShareCanvas({ kind: "reading", lang: state.lang, bigNum: state.read.size, subline: sub, name: st.withName ? p.name : null }); },
    // the reading card links to the app root (not a single book)
    shareMeta: (st) => { const t = SHARE_T[state.lang] || SHARE_T.en;
      return { text: st.withName ? t.readingLine(p.name, state.read.size) : t.myReading(state.read.size), url: APP_ORIGIN }; },
  });
}

// ---- Shareable hash deep-links (#/<slug> and #/<slug>/deepdive) ----
// Hash routing works on the static GitHub Pages host with no server config.
const APP_ORIGIN = "https://algolytix.us/onepager/";
// Prefer the short deep-dive slug (e.g. "atomic-habits") for the 40 flagships — prettier, shareable;
// fall back to the canonical book slug for everything else.
function bookSlugForUrl(b) { return (b && b.dd) ? b.dd : (b ? b.slug : ""); }
function bookURL(b) { return APP_ORIGIN + "#/" + bookSlugForUrl(b); }
function resolveHashSlug(s) {
  s = decodeURIComponent(s);
  let b = findBook(s);                                   // exact slug (owned, recs, idea-shelf cards)
  if (b) return b;
  const all = state.data.books.concat(recsList());
  return all.find((x) => x.dd === s) || null;            // short deep-dive-slug alias
}
function parseHashTarget() {
  const m = (location.hash || "").match(/^#\/([^/?#]+)(?:\/(deepdive))?\/?$/);
  if (!m) return null;
  const b = resolveHashSlug(m[1]);
  if (!b) return null;
  return { book: b, deep: m[2] === "deepdive" && !!b.dd };
}
// Reflect the current book in the URL bar (copyable/shareable) via replaceState — no history spam,
// no hashchange loop. Cleared (empty hash) when not on a book.
function syncHash() {
  let want = "";
  if (state.route === "detail" && state.current) want = "#/" + bookSlugForUrl(state.current);
  else if (state.route === "deepdive" && state.current) want = "#/" + bookSlugForUrl(state.current) + "/deepdive";
  const base = location.pathname + location.search;
  if (base + (location.hash || "") === base + want) return;
  try { history.replaceState(null, "", base + want); }
  catch (e) { state._settingHash = true; try { location.hash = want; } catch (_) {} setTimeout(() => { state._settingHash = false; }, 0); }
}
// Open whatever the current hash points to. Robust: unknown/missing slug just leaves home.
function routeFromHash(fromEvent) {
  if (state._settingHash) return;
  const t = parseHashTarget();
  if (!t) {
    if (fromEvent && (state.route === "detail" || state.route === "deepdive")) { clearDdSpy(); setBack(false); renderHome(); }
    syncHash();   // on home → clears a junk/unknown hash from the URL bar
    return;
  }
  if (state.route === "detail" && state.current && state.current.slug === t.book.slug && !t.deep) return;
  if (state.route === "deepdive" && state.current && state.current.slug === t.book.slug && t.deep) return;
  openDetail(t.book.slug);
  if (t.deep) { const bb = findBook(t.book.slug); if (bb) openDeepDive(bb); }
}

function openDetail(slug) {
  const b = findBook(slug);
  if (!b) return;
  state.prevRoute = state.route;
  state.route = "detail";
  state.current = b;
  setBack(true);
  // Tracking hook: opening the reading view marks this one-pager explored for the active profile.
  const eff = b[state.lang] ? state.lang : (b.en ? "en" : (["gu", "hi"].find((l) => b[l]) || null));
  markExplored(slug, eff);
  const rt = document.getElementById("rbTitle"); if (rt) rt.textContent = b.title;
  renderDetail();
  syncHash();
}

const SCRIPT = { en: "", gu: " gu", hi: " hi" };
const LABELS = {
  en: { key: "Key ideas", impl: "What to implement", take: "Takeaways", who: "Suggested for whom", big: "The one big thing", src: "Source" },
  gu: { key: "મુખ્ય વિચારો", impl: "અમલમાં મૂકવા જેવું", take: "મુખ્ય મુદ્દા", who: "કોના માટે", big: "સૌથી મહત્ત્વની વાત", src: "સ્રોત" },
  hi: { key: "मुख्य विचार", impl: "क्या अमल में लाएँ", take: "मुख्य बातें", who: "किसके लिए", big: "सबसे ज़रूरी बात", src: "स्रोत" },
};
const CONTEXT = { en: "Context", gu: "સંદર્ભ", hi: "संदर्भ" };
const CONTESTED = { en: "Contested", gu: "વિવાદિત", hi: "विवादित" };
// "Go deeper" (Layer 2) section labels — UI chrome, not translated by the content pipeline.
const DEEP = {
  en: { go: "Go deeper", eg: "A worked example", words: "In their words", obj: "The objection", rep: "The reply", why: "Why it matters", q: "A question to sit with",
        practice: "The practice", bookarg: "The book's argument", crit: "The critique", resonate: "Why it resonates", trypractice: "A practice to try",
        idea: "The core idea", evidence: "The evidence", inpractice: "In practice", caveat: "The honest caveat" },
  gu: { go: "વધુ ઊંડાણમાં", eg: "એક ઉદાહરણ", words: "એમના શબ્દોમાં", obj: "સામેની દલીલ", rep: "જવાબ", why: "શા માટે મહત્ત્વનું", q: "વિચારવા જેવો પ્રશ્ન",
        practice: "અભ્યાસ", bookarg: "પુસ્તકની દલીલ", crit: "ટીકા", resonate: "શા માટે દિલને સ્પર્શે છે", trypractice: "અજમાવવા જેવો અભ્યાસ",
        idea: "મૂળ વિચાર", evidence: "પુરાવા", inpractice: "વ્યવહારમાં", caveat: "પ્રામાણિક સાવચેતી" },
  hi: { go: "और गहराई में", eg: "एक उदाहरण", words: "उनके शब्दों में", obj: "आपत्ति", rep: "उत्तर", why: "यह क्यों मायने रखता है", q: "सोचने के लिए एक सवाल",
        practice: "अभ्यास", bookarg: "पुस्तक का तर्क", crit: "आलोचना", resonate: "यह क्यों दिल को छूता है", trypractice: "आज़माने के लिए एक अभ्यास",
        idea: "मूल विचार", evidence: "प्रमाण", inpractice: "व्यवहार में", caveat: "ईमानदार चेतावनी" },
};
const LANG_NOTE = {
  gu: "આ પુસ્તકનો ગુજરાતી સારાંશ હજી તૈયાર નથી — અત્યારે English માં બતાવ્યું છે.",
  hi: "इस पुस्तक का हिन्दी सारांश अभी तैयार नहीं है — फ़िलहाल English में दिखाया गया है।",
};

function renderDetail() {
  const b = state.current;
  const col = CAT_COLOR[b.category] || "#4b3fd6";
  const has = { en: !!b.en, gu: !!b.gu, hi: !!b.hi };
  const want = state.detailLang || state.lang;   // per-book override, else the global language
  let lang = want;
  if (!has[lang]) lang = has.en ? "en" : (["gu", "hi"].find((k) => has[k]) || "en");
  const c = b[lang] || b.en;
  const gcls = SCRIPT[lang] || "";
  const lab = LABELS[lang] || LABELS.en;

  const coverBox = b.cover
    ? `<div class="d-cover"><img src="${esc(b.cover)}" alt=""></div>`
    : `<div class="d-cover">${tile(b)}</div>`;

  const saveOn = state.saved.has(b.slug);
  const isRec = !!b.recommended;
  const ctxTag = (b.tag === "context" ? `<span class="d-tag">${esc(CONTEXT[lang] || CONTEXT.en)}</span>` : "")
    + (b.badge === "Contested" ? `<span class="d-tag contested">${esc(CONTESTED[lang] || CONTESTED.en)}</span>` : "");
  const srcBlock = b.source ? `<div class="d-source"><span class="ds-k">${esc(lab.src)}</span> ${esc(b.source)}</div>` : "";

  let body;
  if (!c) {
    body = b.recommended
      ? `<div class="rec-soon"><b>One-pager coming soon.</b> This is a hand-picked recommendation ${b.because ? `— ${esc(b.because)} ` : ""}&mdash; its full trilingual summary is still being written. Tap <b>&#9734; Save</b> to keep it on your reading list.</div>`
      : `<div class="verify">This title is an obscure or self-published book I couldn't summarize
      from a reliable source. Rather than invent content, it's left for you to verify — check the exact
      title and author, then look it up directly.</div>`;
  } else {
    const ideas = (c.key_ideas || []).map((k) =>
      `<div class="idea">${k.heading ? `<h4 class="${gcls}">${esc(k.heading)}</h4>` : ""}<p class="${gcls}">${esc(k.detail)}</p></div>`).join("");
    const fw = (c.frameworks || []).length
      ? `<div class="chips">${c.frameworks.map((x) => `<span class="chip${gcls}">${esc(x)}</span>`).join("")}</div>` : "";
    const impl = (c.takeaways || []).map((t) => `<li class="${gcls}">${esc(t)}</li>`).join("");
    body = `
      <p class="tagline${gcls}">${esc(c.tagline)}</p>
      <figure class="big-quote">
        <div class="bq-kick${gcls}">${esc(lab.big)}</div>
        <blockquote class="bq-text${gcls}">${esc(c.one_big_thing)}</blockquote>
      </figure>
      <p class="overview${gcls}">${esc(c.overview)}</p>
      ${fw}
      <div class="sec-h">${esc(lab.key)}</div>
      ${ideas}
      <div class="sec-h">${esc(ideaShelf(b.category) ? lab.take : lab.impl)}</div>
      <ul class="impl">${impl}</ul>
      <div class="aside">
        <div class="sec-h">${esc(lab.who)}</div>
        <p class="${gcls}">${esc(c.best_for)}</p>
      </div>`;
  }

  const guNote = (want !== "en" && !has[want] && has.en)
    ? `<div class="notice${SCRIPT[want] || ""}">${LANG_NOTE[want] || ""}</div>` : "";
  // Per-book reading controls: EN/GJ/HI toggle (in place, independent of the globe) + S/M/L size.
  const dlangs = ["en", "gu", "hi"].map((l) =>
    has[l] ? `<button class="dd-lang${l === lang ? " on" : ""}" data-l="${l}">${DD_LANG[l]}</button>` : "").join("");
  const readCtrl = c ? `<div class="read-ctrl">
      <div class="rc-langs">${dlangs}</div>
      <div class="rc-right">${paperControlHTML()}${fsControlHTML()}</div>
    </div>` : "";

  // Layer 2 — collapsible "Go deeper" (tiered idea cards), rendered from the shelf's schema
  const dp = c && c.deeper;
  const schema = (ideaShelf(b.category) || {}).deepSchema;
  let deeperBlock = "";
  if (dp && schema) {
    const dl = DEEP[lang] || DEEP.en;
    const parts = schema.map((f) => {
      const v = dp[f.key];
      if (!v) return "";
      if (f.type === "quote") {
        return v.quote ? `<blockquote class="dp-quote${gcls}">${esc(v.quote)}${v.cite ? `<cite>${esc(v.cite)}</cite>` : ""}</blockquote>` : "";
      }
      if (f.type === "cr") {
        return (v.claim || v.reply) ? `<div class="dp-obj">
          ${v.claim ? `<div class="sec-h">${esc(dl[f.lbl])}</div><p class="${gcls}">${esc(v.claim)}</p>` : ""}
          ${v.reply ? `<div class="sec-h">${esc(dl.rep)}</div><p class="${gcls}">${esc(v.reply)}</p>` : ""}</div>` : "";
      }
      if (f.type === "q") {
        return `<div class="dp-q${gcls}"><span class="dq-k">${esc(dl[f.lbl])}</span> ${esc(v)}</div>`;
      }
      // "para": a heading + paragraph (book cards relabel the_practice -> the book's argument)
      const label = (f.bookLbl && b.book) ? dl[f.bookLbl] : dl[f.lbl];
      return `<div class="sec-h">${esc(label)}</div><p class="${gcls}">${esc(v)}</p>`;
    }).join("");
    deeperBlock = `
      <button class="deeper-btn" id="deeperBtn" aria-expanded="false"><span class="dp-caret">&#9656;</span> ${esc(dl.go)}</button>
      <div class="deeper" id="deeperPanel" hidden>${parts}</div>`;
  }

  const recBanner = isRec
    ? `<div class="rec-banner">
         <span class="rb-tag">&#10022; Recommended${b.signal ? ` &middot; ${esc(b.signal)}` : ""}</span>
         ${b.because ? `<p class="rb-because">${esc(b.because)}</p>` : ""}
         <p class="rb-note">${saveOn ? "In your saved list." : "Tap Save to keep it on your list."}</p>
       </div>`
    : "";

  const shareBtn = c ? `<button class="share-btn" id="shareBtn">&#10148; ${esc(shareL("share"))}</button>` : "";
  const actions = `<button class="save ${saveOn ? "on" : ""}" id="saveBtn">${saveOn ? "&#9733; Saved" : "&#9734; Save"}</button>` + shareBtn;

  const ddCard = b.dd ? `<button class="dd-entry" id="ddEntry">
      <svg class="dd-ei" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4.5A1.5 1.5 0 0 1 5.5 3H19a1 1 0 0 1 1 1v15a1 1 0 0 1-1 1H6a2 2 0 0 0-2 2z"/><path d="M4 19.5A1.5 1.5 0 0 1 5.5 18H20"/><path d="M8 7h8M8 10.5h6"/></svg>
      <span class="dd-et"><b>${esc(ddL("read"))}</b><small>${esc(ddL("sub"))}</small></span>
      <span class="dd-ec">&#8250;</span></button>` : "";

  const wrap = document.createElement("div");
  wrap.className = "detail";
  wrap.innerHTML = `
    <div class="d-hero">
      ${coverBox}
      <div class="d-head">
        <div class="d-title">${esc(b.title)}</div>
        <div class="d-auth">${esc(b.author)}</div>
        <div class="d-tags"><span class="d-cat" style="background:${col}">${esc(b.category)}</span>${ctxTag}</div>
      </div>
    </div>
    ${recBanner}
    <div class="d-actions">${actions}</div>
    ${ddCard}
    ${readCtrl}
    ${guNote}
    ${c ? `<div class="d-read">${body}${srcBlock}${deeperBlock}</div>` : `${body}${srcBlock}`}`;
  view.replaceChildren(wrap);

  const dbtn = $("#deeperBtn");
  if (dbtn) dbtn.onclick = () => {
    const p = $("#deeperPanel");
    const open = p.hidden;
    p.hidden = !open;
    dbtn.setAttribute("aria-expanded", String(open));
    dbtn.classList.toggle("open", open);
    if (open) p.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };

  const sb = $("#saveBtn");
  sb.onclick = () => {
    if (state.saved.has(b.slug)) state.saved.delete(b.slug); else state.saved.add(b.slug);
    saveSaved(); renderDetail();
  };
  const shb = $("#shareBtn");
  if (shb) shb.onclick = () => openShareCard(b);
  const dde = $("#ddEntry");
  if (dde) dde.onclick = () => openDeepDive(b);
  wireFsControl(wrap); wirePaper(wrap);
  wrap.querySelectorAll(".rc-langs .dd-lang").forEach((btn) => btn.onclick = () => {
    if (btn.dataset.l === lang) return;
    state.detailLang = btn.dataset.l; renderDetail();
  });
  setupReadBar(b);
  window.scrollTo(0, 0);
}

// ---------- Deep Dive (3rd tier): bundled, trilingual long-form, fully offline ----------
// The 40 flagship books carry b.dd = <slug>; content lives in the bundled data/deepdives.json.
function loadDeepDives() {
  if (state._dd) return Promise.resolve(state._dd);
  if (state._ddP) return state._ddP;
  state._ddP = fetch("data/deepdives.json")
    .then((r) => r.json())
    .then((j) => { state._dd = j; return j; })
    .catch(() => { state._dd = {}; return state._dd; });
  return state._ddP;
}
function ddEffLang(dd, pref) {
  return dd[pref] ? pref : (dd.en ? "en" : (["gu", "hi"].find((l) => dd[l]) || "en"));
}
async function openDeepDive(b) {
  if (!b || !b.dd) return;
  state.route = "deepdive";
  state.current = b;          // unchanged — back returns to this book's one-pager
  state.ddKey = b.dd;
  setBack(true);
  syncHash();
  const rt = document.getElementById("rbTitle"); if (rt) rt.textContent = b.title;
  const load = document.createElement("div");
  load.className = "dd-loading";
  load.textContent = b.title;
  view.replaceChildren(load);
  window.scrollTo(0, 0);
  const all = await loadDeepDives();
  if (state.route !== "deepdive" || state.ddKey !== b.dd) return; // navigated away while loading
  const dd = all[b.dd];
  if (!dd) {
    const e = document.createElement("div"); e.className = "empty"; e.textContent = "Deep dive unavailable.";
    view.replaceChildren(e); return;
  }
  state.ddLang = ddEffLang(dd, state.lang);
  renderDeepDive();
}
function ddInline(s) {
  s = esc(s);
  s = s.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  s = s.replace(/\*([^*]+?)\*/g, "<em>$1</em>");
  s = s.replace(/`([^`]+)`/g, "<code>$1</code>");
  return s;
}
function ddSections(md) {
  const out = []; let idx = 0;
  md.replace(/\r\n/g, "\n").split("\n").forEach((ln) => {
    const m = ln.match(/^(#{1,4})\s+(.*)$/);
    if (m && m[1].length === 2) { out.push({ id: "dd-sec-" + idx, title: m[2].trim().replace(/^\d+\.\s*/, "") }); idx++; }
  });
  return out;
}
function md2html(md) {
  const lines = md.replace(/\r\n/g, "\n").split("\n");
  const out = []; let i = 0, secIdx = 0, seenH1 = false, para = [];
  const flush = () => { if (para.length) { out.push("<p>" + ddInline(para.join(" ")) + "</p>"); para = []; } };
  while (i < lines.length) {
    const ln = lines[i];
    // GitHub-style table: header row, a dashed separator, then body rows
    if (/^\s*\|/.test(ln) && i + 1 < lines.length && /^\s*\|?[\s:|\-]+\|?\s*$/.test(lines[i + 1]) && lines[i + 1].includes("-")) {
      flush();
      const rows = [];
      while (i < lines.length && /^\s*\|/.test(lines[i])) { rows.push(lines[i]); i++; }
      const cells = (r) => r.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
      const head = cells(rows[0]);
      let t = '<table><thead><tr>' + head.map((h) => "<th>" + ddInline(h) + "</th>").join("") + "</tr></thead><tbody>";
      rows.slice(2).forEach((r) => { t += "<tr>" + cells(r).map((c) => "<td>" + ddInline(c) + "</td>").join("") + "</tr>"; });
      out.push(t + "</tbody></table>"); continue;
    }
    const h = ln.match(/^(#{1,4})\s+(.*)$/);
    if (h) {
      flush();
      const lvl = h[1].length; let txt = h[2].trim();
      if (lvl === 1) { seenH1 = true; i++; continue; }  // drop the big "Deep Dive — Title" H1 (shown in the bar)
      if (lvl === 2) { txt = txt.replace(/^\d+\.\s*/, ""); out.push('<h2 id="dd-sec-' + secIdx + '">' + ddInline(txt) + "</h2>"); secIdx++; i++; continue; }
      out.push("<h" + lvl + ">" + ddInline(txt) + "</h" + lvl + ">"); i++; continue;
    }
    if (/^\s*(---|\*\*\*|___)\s*$/.test(ln)) { flush(); out.push("<hr>"); i++; continue; }
    if (/^\s*[-*]\s+/.test(ln)) {
      flush(); const items = [];
      while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) { items.push(lines[i].replace(/^\s*[-*]\s+/, "")); i++; }
      out.push("<ul>" + items.map((x) => "<li>" + ddInline(x) + "</li>").join("") + "</ul>"); continue;
    }
    if (/^\s*\d+\.\s+/.test(ln)) {
      flush(); const items = [];
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) { items.push(lines[i].replace(/^\s*\d+\.\s+/, "")); i++; }
      out.push("<ol>" + items.map((x) => "<li>" + ddInline(x) + "</li>").join("") + "</ol>"); continue;
    }
    if (/^>\s?/.test(ln)) { flush(); out.push("<blockquote>" + ddInline(ln.replace(/^>\s?/, "")) + "</blockquote>"); i++; continue; }
    if (/^\s*$/.test(ln)) { flush(); i++; continue; }
    para.push(ln.trim()); i++;
  }
  flush();
  return out.join("\n");
}
function clearDdSpy() {
  if (state._ddScroll) { window.removeEventListener("scroll", state._ddScroll); state._ddScroll = null; }
}
function renderDeepDive() {
  const b = state.current;
  const dd = (state._dd || {})[state.ddKey];
  if (!dd) return;
  let lang = state.ddLang; if (!dd[lang]) lang = ddEffLang(dd, lang);
  state.ddLang = lang;
  const rawMd = dd[lang] || "";
  const { author, body: md } = ddSplit(rawMd);
  const gcls = (SCRIPT[lang] || "").trim();
  const secs = ddSections(md);
  const chips = secs.map((s, i) => `<button class="dd-chip${i === 0 ? " on" : ""}" data-sec="${s.id}">${esc(s.title)}</button>`).join("");
  const langs = ["en", "gu", "hi"].map((l) =>
    dd[l] ? `<button class="dd-lang${l === lang ? " on" : ""}" data-l="${l}">${DD_LANG[l]}</button>` : "").join("");
  // Co-credit header (re-localized on every toggle): relabeled author line + small muted credit.
  const credit = `<div class="dd-credit ${gcls}">
      ${author ? `<div class="dd-byline">${esc((DD_CREDIT.by[lang] || DD_CREDIT.by.en))} <span class="dd-author">${esc(author)}</span></div>` : ""}
      <p class="dd-note">${esc(DD_CREDIT.note[lang] || DD_CREDIT.note.en)}</p>
    </div>`;

  const wrap = document.createElement("div");
  wrap.className = "deepdive";
  wrap.innerHTML = `
    <div class="dd-bar">
      <div class="dd-top">
        <div class="dd-kick">${esc(b.title)}</div>
        <div class="dd-right">${paperControlHTML()}${fsControlHTML()}<div class="dd-langs">${langs}</div></div>
      </div>
      ${secs.length ? `<div class="dd-chips">${chips}</div>` : ""}
    </div>
    <article class="dd-body${gcls ? " " + gcls : ""}">${credit}${md2html(md)}</article>`;
  view.replaceChildren(wrap);

  wireFsControl(wrap); wirePaper(wrap);
  wrap.querySelectorAll(".dd-lang").forEach((btn) => btn.onclick = () => {
    if (btn.dataset.l === state.ddLang) return;
    state.ddLang = btn.dataset.l; renderDeepDive(); window.scrollTo(0, 0);
  });
  const chipEls = Array.from(wrap.querySelectorAll(".dd-chip"));
  const barH = () => {
    const ap = document.querySelector(".appbar"); const bar = wrap.querySelector(".dd-bar");
    return (ap ? ap.offsetHeight : 54) + (bar ? bar.offsetHeight : 0) + 8;
  };
  const sectionTops = () => secs.map((s) => { const t = document.getElementById(s.id); return t ? t.getBoundingClientRect().top + window.scrollY : 0; });
  const chipStrip = wrap.querySelector(".dd-chips");
  const setActive = (idx) => {
    chipEls.forEach((c, i) => c.classList.toggle("on", i === idx));
    const on = chipEls[idx];
    // keep the active chip visible by scrolling the strip HORIZONTALLY only
    // (scrollIntoView on a sticky-bar child yanks the whole page — avoid it)
    if (chipStrip && on) chipStrip.scrollLeft = Math.max(0, on.offsetLeft - (chipStrip.clientWidth - on.offsetWidth) / 2);
  };
  chipEls.forEach((btn, i) => btn.onclick = () => {
    const tops = sectionTops();            // manual instant jump — reliable both directions, offset by the sticky bar
    window.scrollTo(0, Math.max(0, tops[i] - barH()));
    setActive(i);
  });
  // scroll-spy: highlight the section nearest the top as the reader scrolls
  clearDdSpy();
  if (secs.length) {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return; ticking = true;
      requestAnimationFrame(() => {
        const tops = sectionTops();
        const pos = window.scrollY + barH() + 14; let active = 0;
        for (let k = 0; k < tops.length; k++) { if (tops[k] <= pos) active = k; }
        setActive(active);
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    state._ddScroll = onScroll;
  }
  window.scrollTo(0, 0);
}

function clearReadBar() {
  if (state._readScroll) { window.removeEventListener("scroll", state._readScroll); state._readScroll = null; }
}
function setupReadBar(b) {
  clearReadBar();
  const detail = document.querySelector(".detail");
  if (!detail) return;
  const ap = document.querySelector(".appbar");
  const apH = ap ? ap.offsetHeight : 56;
  const bar = document.createElement("div");
  bar.className = "read-bar";
  bar.style.top = apH + "px";
  bar.innerHTML = `<span class="rb-t">${esc(b.title)}</span><span class="rb-a">${esc(b.author)}</span>`;
  bar.onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });
  detail.appendChild(bar);
  const title = detail.querySelector(".d-title");
  if (!title) return;
  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      bar.classList.toggle("show", title.getBoundingClientRect().bottom <= apH);
      ticking = false;
    });
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  state._readScroll = onScroll;
  onScroll();
}

function setBack(on) {
  const ap = document.querySelector(".appbar");
  if (ap) ap.classList.toggle("reading", on);
  const bk = $("#backBtn");
  if (bk) bk.hidden = !on;
}
function goBack() {
  // Deep Dive is the 3rd tier: back returns to the book's one-pager, not the grid.
  if (state.route === "deepdive") {
    clearDdSpy();
    state.route = "detail";
    setBack(true);
    const rt = document.getElementById("rbTitle"); if (rt && state.current) rt.textContent = state.current.title;
    renderDetail();
    syncHash();           // back to #/<slug> (still on this book)
    return;
  }
  clearDdSpy();
  setBack(false);
  if (state.prevRoute === "search") { openSearchBar(true); renderSearch(); }
  else if (state.prevRoute === "bookmarks") renderBookmarks();
  else if (state.prevRoute === "recs") renderRecs();
  else if (state.prevRoute === "ideas") renderIdeasTab();
  else if (state.prevRoute === "journey") renderJourney(state.journeyId);
  else if (state.prevRoute === "shelf") renderIdeaShelf(state.shelfCat);
  else if (state.prevRoute === "about") renderAbout();
  else renderHome();
  syncHash();             // leaving the book → clear the hash
}

function openSearchBar(on) {
  $("#searchbar").hidden = !on;
  const sb = $("#searchBtn");
  if (sb) sb.classList.toggle("on", on);
  if (on) setTimeout(() => $("#searchInput").focus(), 30);
}

function setLang(l) { state.lang = l; state.detailLang = null; localStorage.setItem("op_lang", l); updateLangUI(); rerenderCurrent(); }
function updateLangUI() {
  const code = { en: "EN", gu: "GJ", hi: "HI" }[state.lang] || "EN";
  const bd = document.getElementById("langBadge"); if (bd) bd.textContent = code;
  const m = document.getElementById("langMenu");
  if (m) m.querySelectorAll(".op-row").forEach((r) => r.classList.toggle("on", r.dataset.l === state.lang));
}
function rerenderCurrent() {
  ({ home: renderHome, recs: renderRecs, ideas: renderIdeasTab, journey: () => renderJourney(state.journeyId), shelf: () => renderIdeaShelf(state.shelfCat), search: renderSearch, bookmarks: renderBookmarks, about: renderAbout, privacy: renderPrivacy, you: renderYou, detail: renderDetail, deepdive: renderDeepDive }[state.route] || renderHome)();
}

function applyTheme() {
  document.documentElement.setAttribute("data-theme", state.theme);
  const glyph = state.theme === "dark" ? "&#9728;" : "&#9789;";
  document.querySelectorAll(".js-theme").forEach((b) => { b.innerHTML = glyph; });
  const mt = document.querySelector('meta[name="theme-color"]');
  if (mt) mt.setAttribute("content", "#4b3fd6");
}

// Content protection (native-first): block copy / selection / context-menu inside the reading views.
// Screenshots are blocked natively by FLAG_SECURE in MainActivity (APK only). Buttons/toggles unaffected.
function protectReadingViews() {
  const inReader = (t) => t && t.closest && t.closest(".dd-body, .detail");
  ["copy", "cut", "contextmenu", "selectstart", "dragstart"].forEach((ev) =>
    document.addEventListener(ev, (e) => { if (inReader(e.target)) e.preventDefault(); }, true));
}
function setFontSize(s) { state.fontSize = s; localStorage.setItem("op_fs", s); applyFontSize(); }
function applyFontSize() {
  document.documentElement.setAttribute("data-fs", state.fontSize);
  const r = document.getElementById("fsRange");
  if (r) r.value = String({ s: 0, m: 1, l: 2 }[state.fontSize] ?? 1);
}

let _openPop = null;
function buildMenus() {
  if (document.getElementById("langMenu")) return;
  const lm = document.createElement("div");
  lm.id = "langMenu"; lm.className = "op-menu lang-menu";
  const rows = [["en", "English", "EN"], ["gu", "ગુજરાતી", "GJ"], ["hi", "हिन्दी", "HI"]];
  lm.innerHTML = rows.map(([l, name, code]) =>
    `<button class="op-row" data-l="${l}"><span class="op-check">&#10003;</span><span class="op-rl${SCRIPT[l] || ""}">${name}</span><span class="op-code">${code}</span></button>`).join("");
  lm.querySelectorAll(".op-row").forEach((r) => { r.onclick = () => { setLang(r.dataset.l); closeMenus(); }; });
  document.body.appendChild(lm);

  const fp = document.createElement("div");
  fp.id = "fontPop"; fp.className = "op-menu font-pop";
  fp.innerHTML = `<div class="fp-row"><span class="fp-a sm">A</span>`
    + `<input type="range" id="fsRange" min="0" max="2" step="1" value="1" aria-label="Text size">`
    + `<span class="fp-a lg">A</span></div>`
    + `<div class="fp-ticks"><span>Small</span><span>Medium</span><span>Large</span></div>`;
  document.body.appendChild(fp);
  fp.querySelector("#fsRange").oninput = (e) => setFontSize(["s", "m", "l"][+e.target.value] || "m");
}
function positionPop(el, btn) {
  const b = btn.getBoundingClientRect();
  el.style.top = (b.bottom + 8) + "px";
  el.style.right = Math.max(8, window.innerWidth - b.right - 2) + "px";
  el.style.left = "auto";
}
function togglePop(which) {
  const el = document.getElementById(which === "lang" ? "langMenu" : "fontPop");
  const btn = document.getElementById(which === "lang" ? "langBtn" : "fontBtn");
  if (!el || !btn) return;
  if (_openPop === el) { closeMenus(); return; }
  closeMenus();
  positionPop(el, btn);
  el.classList.add("show");
  _openPop = el;
  setTimeout(() => {
    document.addEventListener("click", _onDocClick, true);
    document.addEventListener("keydown", _onEsc, true);
  }, 0);
}
function closeMenus() {
  if (_openPop) { _openPop.classList.remove("show"); _openPop = null; }
  document.removeEventListener("click", _onDocClick, true);
  document.removeEventListener("keydown", _onEsc, true);
}
function _onDocClick(e) {
  if (_openPop && !_openPop.contains(e.target) && !e.target.closest("#langBtn,#fontBtn")) closeMenus();
}
function _onEsc(e) { if (e.key === "Escape") closeMenus(); }

function toggleTheme() {
  state.theme = state.theme === "dark" ? "light" : "dark";
  localStorage.setItem("op_theme", state.theme); applyTheme();
}
// Minimal header (Option B): only language + avatar. Text-size, theme, saved and about
// live on the You screen; search opens from there too.
function wireChrome() {
  $("#backBtn").onclick = goBack;
  $("#langBtn").onclick = (e) => { e.stopPropagation(); togglePop("lang"); };
  $("#youBtn").onclick = () => { setBack(false); openSearchBar(false); renderYou(); };
  $("#searchInput").oninput = (e) => { state.query = e.target.value; renderSearch(); };
  $("#heroBrand").onclick = () => { setBack(false); openSearchBar(false); state.catFilter = null; renderHome(); };
}

function hideSplash() {
  const sp = $("#splash");
  if (!sp) return;
  sp.addEventListener("click", () => sp.classList.add("hide"));
  setTimeout(() => sp.classList.add("hide"), 950);
  setTimeout(() => sp.remove(), 1600);
}

// ---- First-run onboarding (3 screens, shown ONCE; device-level flag op_onboarded) ----
const ONB_T = {
  en: {
    slides: [
      { t: "Welcome to OnePager", b: "A trilingual reading digest — 600+ great books, each distilled to a single page you can finish in minutes." },
      { t: "Three languages", b: "English · ગુજરાતી · हिन्दी. Read any book in any of them, and switch anytime with the globe." },
      { t: "Make it yours", b: "Create your profile — just a name and a colour. Your reading, streak and saved books stay on this device, private to you." },
    ], skip: "Skip", next: "Next", getStarted: "Get started", replay: "Replay intro" },
  gu: {
    slides: [
      { t: "OnePager માં આપનું સ્વાગત છે", b: "એક ત્રિભાષી વાંચન-સાર — 600+ ઉત્તમ પુસ્તકો, દરેક એક જ પાનામાં નિચોવેલું જે થોડી મિનિટોમાં પૂરું થાય." },
      { t: "ત્રણ ભાષાઓ", b: "English · ગુજરાતી · हिन्दी. કોઈ પણ પુસ્તક કોઈ પણ ભાષામાં વાંચો, અને ગ્લોબથી ગમે ત્યારે બદલો." },
      { t: "એને તમારું બનાવો", b: "તમારી પ્રોફાઇલ બનાવો — ફક્ત એક નામ અને રંગ. તમારું વાંચન, શૃંખલા અને સાચવેલાં પુસ્તકો આ ઉપકરણ પર જ, ફક્ત તમારા માટે રહે છે." },
    ], skip: "છોડો", next: "આગળ", getStarted: "શરૂ કરો", replay: "ઇન્ટ્રો ફરી જુઓ" },
  hi: {
    slides: [
      { t: "OnePager में आपका स्वागत है", b: "एक त्रिभाषी पठन-सार — 600+ बेहतरीन पुस्तकें, हर एक एक ही पन्ने में समेटी गई जो कुछ मिनटों में पूरी हो." },
      { t: "तीन भाषाएँ", b: "English · ગુજરાતી · हिन्दी. कोई भी पुस्तक किसी भी भाषा में पढ़ें, और ग्लोब से कभी भी बदलें." },
      { t: "इसे अपना बनाएँ", b: "अपनी प्रोफ़ाइल बनाएँ — बस एक नाम और एक रंग. आपका पठन, श्रृंखला और सहेजी पुस्तकें इसी डिवाइस पर, केवल आपके लिए रहती हैं." },
    ], skip: "छोड़ें", next: "आगे", getStarted: "शुरू करें", replay: "इंट्रो फिर देखें" },
};
function onbArt(i) {
  if (i === 0) return `<img class="onb-falcon" src="icons/algolytix-falcon-white.svg" alt="">`;
  if (i === 1) return `<div class="onb-globe">&#127760;</div><div class="onb-langs">English &middot; ગુજરાતી &middot; हिन्दी</div>`;
  return `<div class="onb-avs"><span style="background:#4b3fd6">A</span><span style="background:#1f8a8a">&#43;</span></div>`;
}
function showOnboarding(replay) {
  let i = 0;
  const ov = document.createElement("div");
  ov.className = "onb-ov";
  const render = () => {
    const L = ONB_T[state.lang] || ONB_T.en;
    const g = SCRIPT[state.lang] || "";
    const s = L.slides[i];
    const last = i === L.slides.length - 1;
    ov.innerHTML = `<button class="onb-skip" id="onbSkip">${esc(L.skip)}</button>
      <div class="onb-body">
        <div class="onb-art art${i + 1}">${onbArt(i)}</div>
        <h2 class="${g}">${esc(s.t)}</h2>
        <p class="${g}">${esc(s.b)}</p>
      </div>
      <div class="onb-foot">
        <div class="onb-dots">${L.slides.map((_, k) => `<span class="${k === i ? "on" : ""}"></span>`).join("")}</div>
        <button class="onb-next" id="onbNext">${esc(last ? L.getStarted : L.next)}</button>
      </div>`;
    ov.querySelector("#onbSkip").onclick = () => finishOnboarding(ov);
    ov.querySelector("#onbNext").onclick = () => {
      if (last) { finishOnboarding(ov); if (!replay) openProfileSheet(); }
      else { i++; render(); }
    };
  };
  render();
  document.body.appendChild(ov);
}
function finishOnboarding(ov) {
  try { localStorage.setItem("op_onboarded", "1"); } catch (e) {}
  if (ov && ov.parentNode) ov.remove();
}

async function init() {
  ensureProfiles(); loadProfileState();
  buildMenus(); applyTheme(); applyFontSize(); applyPaper(); updateLangUI(); wireChrome(); updateAvatar(); protectReadingViews();
  try {
    const res = await fetch("data/books.json");
    state.data = await res.json();
  } catch (e) {
    view.innerHTML = '<div class="empty">Could not load the library data.</div>';
    hideSplash();
    return;
  }
  renderHome();
  // Deep link on load: #/<slug> (optionally /deepdive) lands straight on that book.
  window.addEventListener("hashchange", () => routeFromHash(true));
  routeFromHash(false);
  hideSplash();
  // First launch only: show the intro once (device-level flag). Never auto-shown again.
  // (Skip if we deep-linked straight to a book.)
  let onboarded = true;
  try { onboarded = localStorage.getItem("op_onboarded") === "1"; } catch (e) {}
  if (!onboarded && state.route === "home") setTimeout(() => { if (state.route === "home") showOnboarding(false); }, 1150);
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("service-worker.js").catch(() => {});
  }
}

init();
