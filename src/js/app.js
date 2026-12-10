// Starts the application.
import { loadStories, filterStories, getStory, getCategories, getAges } from "./stories.js";
import * as ui from "./ui.js";

const state = { query: "", category: "all", age: "all" };
let stories = [], audio = null;

function stopAudio() { audio?.pause(); audio = null; speechSynthesis?.cancel(); }

function listen(story, btn) {
  if (audio || speechSynthesis.speaking) { stopAudio(); btn.textContent = ui.t().listen; return; }
  const done = () => { audio = null; btn.textContent = ui.t().listen; };
  btn.textContent = ui.t().stop;
  if (story.audio) { audio = new Audio(story.audio); audio.onended = done; audio.play().catch(done); return; }
  const u = new SpeechSynthesisUtterance(story.text.join(" "));
  u.lang = ui.t().lang; u.rate = 0.9; u.onend = done;
  speechSynthesis.speak(u);
}

function refresh() {
  ui.renderFilters(getCategories(stories), getAges(stories), state);
  ui.renderCards(filterStories(stories, state));
}

function bind() {
  document.querySelector("#search").addEventListener("input", (e) => { state.query = e.target.value; ui.renderCards(filterStories(stories, state)); });
  document.querySelector("#filters").addEventListener("click", (e) => {
    const b = e.target.closest(".chip"); if (!b) return;
    state[b.dataset.group] = b.dataset.value; refresh();
  });
  document.querySelector("#grid").addEventListener("click", (e) => {
    const b = e.target.closest("[data-id]"); if (b) ui.openReader(getStory(stories, b.dataset.id), listen);
  });
  document.querySelector("#close-reader").addEventListener("click", () => { stopAudio(); ui.closeReader(); });
  document.querySelector("#reader").addEventListener("close", stopAudio);
  document.querySelector("#lang").addEventListener("click", (e) => {
    const b = e.target.closest("[data-lang]"); if (!b) return;
    document.querySelectorAll("#lang button").forEach((x) => x.setAttribute("aria-pressed", x === b));
    ui.setLang(b.dataset.lang); ui.applyStaticText(); refresh();
  });
}

async function init() {
  ui.applyStaticText(); bind();
  try { stories = await loadStories(); refresh(); } catch { ui.showError(); }
}
init();
