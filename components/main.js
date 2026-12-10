// ===== Little Tales – Footer: search + favorites =====

/* ---------- Settings you can change ---------- */
const STORIES_URL = "data/stories.json";            // your stories file
const STORY_URL = id => `index.html#story-${id}`; // where "Read" should go
const FAV_KEY = "lt-favorites";                 // shared key: use the same one on your story cards

/* ---------- Texts (English / Khmer / Chinese) ---------- */
const TEXT = {
    en: {
        find_title: "Find a story", find_sub: "Type a word or tap a topic, then save the stories you love.",
        aud_kids: "🧒 Kids", aud_parents: "👪 Parents", search_ph: "Search stories…",
        fav: "Favorites", fav_title: "My favorite stories", fav_clear: "Clear all",
        fav_empty: "No favorites yet. Tap the ♡ on any story to save it here!",
        no_results: "No stories found. Try another word!", read: "Read", pop: "Popular stories", found: "Stories",
        add_fav: "Add to favorites", remove_fav: "Remove from favorites",
        tagline: "A little wonder before lights out.",
        about: "Short, soothing stories for kids to enjoy and parents to share — read aloud or listen together.",
        h_explore: "Explore", l_home: "Home", l_stories: "Explore Stories", l_sub: "Subscription",
        h_cat: "Categories", c_bed: "Bedtime", c_adv: "Adventure", c_ani: "Animals", c_fairy: "Fairy Tales",
        h_par: "For Parents", p_tips: "Reading tips", p_about: "About us", p_contact: "Contact", p_privacy: "Privacy & safety",
        copy: "© 2026 Little Tales. Made with love for little dreamers."
    },
    km: {
        find_title: "ស្វែងរករឿង", find_sub: "វាយពាក្យ ឬចុចប្រធានបទ ហើយរក្សាទុករឿងដែលអ្នកចូលចិត្ត។",
        aud_kids: "🧒 កុមារ", aud_parents: "👪 មាតាបិតា", search_ph: "ស្វែងរករឿង…",
        fav: "ចូលចិត្ត", fav_title: "រឿងដែលខ្ញុំចូលចិត្ត", fav_clear: "លុបទាំងអស់",
        fav_empty: "មិនទាន់មានរឿងចូលចិត្តទេ។ ចុច ♡ លើរឿងណាមួយដើម្បីរក្សាទុក!",
        no_results: "រកមិនឃើញរឿងទេ។ សាកពាក្យផ្សេង!", read: "អាន", pop: "រឿងពេញនិយម", found: "រឿង",
        add_fav: "បន្ថែមទៅចូលចិត្ត", remove_fav: "ដកចេញពីចូលចិត្ត",
        tagline: "ភាពអស្ចារ្យតិចតួចមុនបិទភ្លើង។",
        about: "រឿងខ្លីៗដែលស្ងប់ស្ងាត់ សម្រាប់កុមារអាន និងមាតាបិតាចែករំលែក — អានឮៗ ឬស្តាប់ជាមួយគ្នា។",
        h_explore: "ស្វែងរក", l_home: "ទំព័រដើម", l_stories: "រកមើលរឿង", l_sub: "ការជាវ",
        h_cat: "ប្រភេទ", c_bed: "មុនចូលគេង", c_adv: "ដំណើរផ្សងព្រេង", c_ani: "សត្វ", c_fairy: "រឿងនិទាន",
        h_par: "សម្រាប់មាតាបិតា", p_tips: "គន្លឹះអានរឿង", p_about: "អំពីយើង", p_contact: "ទំនាក់ទំនង", p_privacy: "ឯកជនភាព និងសុវត្ថិភាព",
        copy: "© 2026 Little Tales។ បង្កើតដោយក្តីស្រឡាញ់សម្រាប់អ្នកសុបិនតូចៗ។"
    },
    zh: {
        find_title: "找故事", find_sub: "输入关键词或点选主题，并收藏喜欢的故事。",
        aud_kids: "🧒 小朋友", aud_parents: "👪 家长", search_ph: "搜索故事…",
        fav: "收藏", fav_title: "我的收藏", fav_clear: "全部清除",
        fav_empty: "还没有收藏。点击故事上的 ♡ 即可收藏！",
        no_results: "没有找到故事，换个词试试！", read: "阅读", pop: "热门故事", found: "故事",
        add_fav: "加入收藏", remove_fav: "取消收藏",
        tagline: "熄灯之前，一点小小的奇妙。",
        about: "简短舒缓的故事，孩子喜欢，家长也乐于分享——可朗读，也可一起聆听。",
        h_explore: "探索", l_home: "首页", l_stories: "探索故事", l_sub: "订阅",
        h_cat: "分类", c_bed: "睡前故事", c_adv: "冒险", c_ani: "动物", c_fairy: "童话",
        h_par: "家长专区", p_tips: "阅读小贴士", p_about: "关于我们", p_contact: "联系我们", p_privacy: "隐私与安全",
        copy: "© 2026 Little Tales。用爱为小梦想家而做。"
    }
};

/* ---------- Sample stories (used if data/stories.json can't be loaded) ---------- */
const CAT = {
    bed: { en: "Bedtime", km: "មុនចូលគេង", zh: "睡前故事" },
    ani: { en: "Animals", km: "សត្វ", zh: "动物" },
    adv: { en: "Adventure", km: "ដំណើរផ្សងព្រេង", zh: "冒险" },
    fairy: { en: "Fairy Tales", km: "រឿងនិទាន", zh: "童话" }
};
const SAMPLE = [
    { id: "1", title: { en: "The Sleepy Moon", km: "ព្រះច័ន្ទងងុយគេង", zh: "困倦的月亮" }, category: CAT.bed },
    { id: "2", title: { en: "Little Fox's Big Day", km: "ថ្ងៃធំរបស់កញ្ជ្រោងតូច", zh: "小狐狸的大日子" }, category: CAT.ani },
    { id: "3", title: { en: "The Brave Little Boat", km: "ទូកតូចអង់អាច", zh: "勇敢的小船" }, category: CAT.adv },
    { id: "4", title: { en: "The Star Garden", km: "សួនផ្កាយ", zh: "星星花园" }, category: CAT.fairy },
    { id: "5", title: { en: "Bear's Lullaby", km: "ចម្រៀងបំពេរកូនរបស់ខ្លាឃ្មុំ", zh: "小熊的摇篮曲" }, category: CAT.bed },
    { id: "6", title: { en: "The Treasure Map", km: "ផែនទីកំណប់", zh: "藏宝图" }, category: CAT.adv }
];
const EMOJI = { bedtime: "🌙", animals: "🐻", adventure: "🧭", "fairy tales": "🧚" };

/* ---------- State ---------- */
let stories = SAMPLE;
let lang = "en";
let audience = "kids";
try { lang = localStorage.getItem("lt-lang") || "en"; } catch (e) { }

const $ = s => document.querySelector(s);
const input = $("#storySearch"), resultsEl = $("#results"), clearBtn = $("#searchClear");
const chipsEl = $("#chips"), favCount = $("#favCount"), favList = $("#favList");
const drawer = $("#favDrawer"), overlay = $("#overlay");

/* ---------- Helpers ---------- */
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const t = k => (TEXT[lang] && TEXT[lang][k]) || TEXT.en[k] || "";
const pick = v => (v && typeof v === "object" ? (v[lang] || v.en || Object.values(v)[0]) : v) || "";
const allTexts = v => (v && typeof v === "object" ? Object.values(v) : [v]).filter(Boolean).map(String);
const titleOf = s => pick(s.title || s.name);
const catOf = s => pick(s.category);
const emojiOf = s => EMOJI[String(allTexts(s.category)[0] || "").toLowerCase()] || "📖";
const norm = s => String(s).toLowerCase();

/* ---------- Favorites (saved in this browser) ---------- */
function getFavs() { try { return JSON.parse(localStorage.getItem(FAV_KEY)) || []; } catch (e) { return []; } }
function saveFavs(a) { try { localStorage.setItem(FAV_KEY, JSON.stringify(a)); } catch (e) { } }
const isFav = id => getFavs().includes(String(id));

function toggleFav(id) {
    id = String(id);
    const favs = getFavs(), i = favs.indexOf(id);
    i > -1 ? favs.splice(i, 1) : favs.push(id);
    saveFavs(favs);
    renderFavs();
    document.dispatchEvent(new CustomEvent("lt:favorites-changed", { detail: { id, favorites: favs } }));
    return i === -1;
}

const heartSVG = '<svg width="22" height="22" viewBox="0 0 24 24"><path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 2.7 5 6 5c2 0 3.4 1.1 4 2.2h4C14.6 6.1 16 5 18 5c3.3 0 5.1 3.4 3.6 6.8C19.5 16.4 12 21 12 21z"/></svg>';
function heartBtn(id) {
    const on = isFav(id);
    return `<button class="heart-btn${on ? " on" : ""}" data-fav="${esc(id)}" aria-pressed="${on}" aria-label="${esc(on ? t("remove_fav") : t("add_fav"))}">${heartSVG}</button>`;
}

/* ---------- Search ---------- */
function search(q) {
    q = norm(q.trim());
    if (!q) return stories.slice(0, 5);
    return stories.filter(s => {
        const hay = [...allTexts(s.title || s.name), ...allTexts(s.category), ...allTexts(s.tags), ...allTexts(s.description)];
        return hay.some(x => norm(x).includes(q));
    }).slice(0, 8);
}

function renderResults() {
    const q = input.value;
    const list = search(q);
    clearBtn.hidden = !q;
    let html = `<li class="results-label" role="presentation">${esc(q.trim() ? t("found") : t("pop"))}</li>`;
    if (!list.length) html = `<li class="no-results">${esc(t("no_results"))}</li>`;
    else html += list.map(s => `
    <li class="result" role="option">
      <span class="result-emoji" aria-hidden="true">${emojiOf(s)}</span>
      <div class="result-info">
        <div class="result-title">${esc(titleOf(s))}</div>
        <div class="result-cat">${esc(catOf(s))}</div>
      </div>
      ${heartBtn(s.id)}
      <a class="result-read" href="${esc(STORY_URL(s.id))}">${esc(t("read"))}</a>
    </li>`).join("");
    resultsEl.innerHTML = html;
    resultsEl.hidden = false;
    input.setAttribute("aria-expanded", "true");
}
function closeResults() { resultsEl.hidden = true; input.setAttribute("aria-expanded", "false"); }

input.addEventListener("input", renderResults);
input.addEventListener("focus", renderResults);
clearBtn.addEventListener("click", () => { input.value = ""; renderResults(); input.focus(); });
document.addEventListener("click", e => { if (!e.target.closest(".search-box")) closeResults(); });

/* ---------- Chips (Kids = topics, Parents = helpful links) ---------- */
function renderChips() {
    chipsEl.classList.toggle("parents", audience === "parents");
    if (audience === "parents") {
        chipsEl.innerHTML = [["p_tips", "📖"], ["p_privacy", "🛡️"], ["l_sub", "⭐"], ["p_contact", "✉️"]]
            .map(([k, e]) => `<a class="chip" href="#"><span class="emoji">${e}</span>${esc(t(k))}</a>`).join("");
        return;
    }
    const seen = new Map();
    stories.forEach(s => { const key = allTexts(s.category)[0]; if (key && !seen.has(key)) seen.set(key, s); });
    chipsEl.innerHTML = [...seen.values()].slice(0, 8).map(s =>
        `<button class="chip" data-chip="${esc(allTexts(s.category)[0])}"><span class="emoji">${emojiOf(s)}</span>${esc(catOf(s))}</button>`
    ).join("");
}
chipsEl.addEventListener("click", e => {
    const chip = e.target.closest("[data-chip]");
    if (!chip) return;
    input.value = chip.dataset.chip;
    renderResults();
    input.focus();
});

/* Footer category links also run a search */
document.querySelectorAll("[data-cat]").forEach(a => a.addEventListener("click", e => {
    e.preventDefault();
    input.value = a.dataset.cat;
    renderResults();
    input.scrollIntoView({ behavior: "smooth", block: "center" });
    input.focus({ preventScroll: true });
}));

/* Kids / Parents tabs */
document.querySelectorAll(".aud-btn").forEach(b => b.addEventListener("click", () => {
    audience = b.dataset.aud;
    document.querySelectorAll(".aud-btn").forEach(x => x.classList.toggle("active", x === b));
    renderChips();
}));

/* ---------- Favorites drawer ---------- */
function renderFavs() {
    const favs = getFavs();
    favCount.textContent = favs.length;
    const items = favs.map(id => stories.find(s => String(s.id) === id)).filter(Boolean);
    favList.innerHTML = items.length ? items.map(s => `
    <li class="result">
      <span class="result-emoji" aria-hidden="true">${emojiOf(s)}</span>
      <div class="result-info">
        <div class="result-title">${esc(titleOf(s))}</div>
        <div class="result-cat">${esc(catOf(s))}</div>
      </div>
      ${heartBtn(s.id)}
      <a class="result-read" href="${esc(STORY_URL(s.id))}">${esc(t("read"))}</a>
    </li>`).join("")
        : `<li class="fav-empty"><span class="big">💛</span>${esc(t("fav_empty"))}</li>`;
    $("#favClear").hidden = !items.length;
    // keep hearts in the search results in sync
    resultsEl.querySelectorAll("[data-fav]").forEach(b => {
        const on = isFav(b.dataset.fav);
        b.classList.toggle("on", on); b.setAttribute("aria-pressed", on);
        b.setAttribute("aria-label", on ? t("remove_fav") : t("add_fav"));
    });
}

let lastFocus = null;
function openDrawer() {
    lastFocus = document.activeElement;
    renderFavs();
    overlay.hidden = false;
    drawer.classList.add("open");
    drawer.setAttribute("aria-hidden", "false");
    $("#favClose").focus();
}
function closeDrawer() {
    overlay.hidden = true;
    drawer.classList.remove("open");
    drawer.setAttribute("aria-hidden", "true");
    if (lastFocus) lastFocus.focus();
}
$("#favOpen").addEventListener("click", openDrawer);
$("#favClose").addEventListener("click", closeDrawer);
overlay.addEventListener("click", closeDrawer);
$("#favClear").addEventListener("click", () => { saveFavs([]); renderFavs(); });

/* Heart clicks (search results + drawer) */
document.addEventListener("click", e => {
    const b = e.target.closest("[data-fav]");
    if (!b) return;
    const added = toggleFav(b.dataset.fav);
    if (added) { b.classList.add("pop"); setTimeout(() => b.classList.remove("pop"), 400); }
});

document.addEventListener("keydown", e => {
    if (e.key === "Escape") { closeResults(); if (drawer.classList.contains("open")) closeDrawer(); }
    if (e.key === "/" && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); input.focus(); }
});
window.addEventListener("storage", e => { if (e.key === FAV_KEY) renderFavs(); });

/* ---------- Language ---------- */
function setLang(l) {
    lang = TEXT[l] ? l : "en";
    document.documentElement.lang = lang;
    document.body.classList.remove("km", "zh");
    if (lang !== "en") document.body.classList.add(lang);
    document.querySelectorAll("[data-i18n]").forEach(el => { const v = t(el.dataset.i18n); if (v) el.textContent = v; });
    document.querySelectorAll("[data-i18n-ph]").forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
    document.querySelectorAll(".lang-btn").forEach(b => b.classList.toggle("active", b.dataset.lang === lang));
    try { localStorage.setItem("lt-lang", lang); } catch (e) { }
    renderChips(); renderFavs();
    if (!resultsEl.hidden) renderResults();
}
document.querySelectorAll(".lang-btn").forEach(b => b.addEventListener("click", () => setLang(b.dataset.lang)));

/* ---------- Misc ---------- */
$("#toTop").addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
const themeBtn = $("#themeToggle");
if (themeBtn) themeBtn.addEventListener("click", () => document.documentElement.classList.toggle("dark"));

/* ---------- Load stories, then start ---------- */
async function init() {
    try {
        const res = await fetch(STORIES_URL);
        if (!res.ok) throw new Error(res.status);
        const data = await res.json();
        const list = Array.isArray(data) ? data : (data.stories || []);
        if (list.length) stories = list.map((s, i) => ({ ...s, id: s.id ?? i + 1 }));
    } catch (e) { /* opened as a plain file or no JSON yet: use sample stories */ }
    setLang(lang);
}
init();

/* Use these from your story cards so everything stays in sync:
   LittleTales.toggleFavorite(id)  |  LittleTales.isFavorite(id)  |  LittleTales.getFavorites() */
window.LittleTales = { toggleFavorite: toggleFav, isFavorite: isFav, getFavorites: getFavs };