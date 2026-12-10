// Display and update the DOM.
const T = {
  en: { lang: "en-US", title: "A little wonder awaits.", sub: "Find a story to read together tonight.", search: "Search stories", all: "All", read: "Read story", listen: "Listen", stop: "Stop", ages: "Ages", min: "min", none: "No stories match. Try a different word or clear the filters.", error: "Stories could not load. Start a local server (see README) and reload.", close: "Close",
    cats: { bedtime: "Bedtime", adventure: "Adventure", friendship: "Friendship", nature: "Nature" } },
  km: { lang: "km-KH", title: "រឿងអស្ចារ្យតូចមួយកំពុងរង់ចាំ", sub: "ស្វែងរករឿងមួយអានជាមួយគ្នាយប់នេះ", search: "ស្វែងរករឿង", all: "ទាំងអស់", read: "អានរឿង", listen: "ស្តាប់", stop: "ឈប់", ages: "អាយុ", min: "នាទី", none: "រកមិនឃើញរឿងទេ។", error: "មិនអាចផ្ទុករឿងបានទេ។", close: "បិទ",
    cats: { bedtime: "មុនគេង", adventure: "ដំណើរផ្សងព្រេង", friendship: "មិត្តភាព", nature: "ធម្មជាតិ" } },
  zh: { lang: "zh-CN", title: "小小奇迹等着你。", sub: "今晚一起读个故事吧。", search: "搜索故事", all: "全部", read: "阅读故事", listen: "收听", stop: "停止", ages: "年龄", min: "分钟", none: "没有找到故事，试试其他词。", error: "故事加载失败，请使用本地服务器打开。", close: "关闭",
    cats: { bedtime: "睡前", adventure: "冒险", friendship: "友谊", nature: "自然" } }
};
const $ = (s) => document.querySelector(s);
let lang = "en";
export const t = () => T[lang];
export const setLang = (l) => { lang = l; document.documentElement.lang = l === "km" ? "km" : l === "zh" ? "zh-CN" : "en"; };

export function applyStaticText() {
  const s = t();
  $("#hero-title").textContent = s.title;
  $("#hero-sub").textContent = s.sub;
  $("#search").placeholder = s.search;
  $("#search").setAttribute("aria-label", s.search);
  $("#close-reader").textContent = s.close;
}

function chip(label, value, group, active) {
  const b = document.createElement("button");
  b.className = "chip"; b.type = "button"; b.textContent = label;
  b.dataset.group = group; b.dataset.value = value;
  b.setAttribute("aria-pressed", active);
  return b;
}

export function renderFilters(categories, ages, state) {
  const s = t(), box = $("#filters");
  box.replaceChildren(
    ...[chip(s.all, "all", "category", state.category === "all"),
      ...categories.map((c) => chip(s.cats[c] || c, c, "category", state.category === c))],
    Object.assign(document.createElement("span"), { className: "sep" }),
    ...[chip(`${s.ages} ${s.all}`, "all", "age", state.age === "all"),
      ...ages.map((a) => chip(`${s.ages} ${a}`, a, "age", state.age === a))]
  );
}

export function renderCards(stories) {
  const s = t(), grid = $("#grid");
  if (!stories.length) { grid.innerHTML = `<p class="empty">${s.none}</p>`; return; }
  grid.replaceChildren(...stories.map((st) => {
    const el = document.createElement("article");
    el.className = "card";
    const title = lang === "zh" ? st.titleZh : st.title;
    el.innerHTML = `<img src="${st.cover}" alt="" width="400" height="240" loading="lazy">
      <div class="body"><p class="meta">${s.cats[st.category] || st.category} · ${st.minutes} ${s.min}</p>
      <h3></h3><p class="sum"></p>
      <div class="row"><span class="pill">${s.ages} ${st.ages}</span>
      <button class="link" type="button" data-id="${st.id}">${s.read} →</button></div></div>`;
    el.querySelector("h3").textContent = title;
    el.querySelector(".sum").textContent = st.summary;
    return el;
  }));
}

export function showError() { $("#grid").innerHTML = `<p class="empty">${t().error}</p>`; }

export function openReader(story, onListen) {
  const s = t(), dlg = $("#reader");
  dlg.querySelector("img").src = story.cover;
  $("#reader-title").textContent = lang === "zh" ? story.titleZh : story.title;
  $("#reader-text").replaceChildren(...story.text.map((p) => Object.assign(document.createElement("p"), { textContent: p })));
  const btn = $("#listen"); btn.textContent = s.listen; btn.onclick = () => onListen(story, btn);
  dlg.showModal();
}
export function closeReader() { $("#reader").close(); }
