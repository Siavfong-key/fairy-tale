// Fetch, search and filter story data.
export async function loadStories(url = "data/stories.json") {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Could not load stories (${res.status})`);
  return res.json();
}

export function filterStories(stories, { query = "", category = "all", age = "all" } = {}) {
  const q = query.trim().toLowerCase();
  return stories.filter((s) => {
    const matchesQuery = !q || `${s.title} ${s.titleZh} ${s.summary}`.toLowerCase().includes(q);
    const matchesCategory = category === "all" || s.category === category;
    const matchesAge = age === "all" || s.ages === age;
    return matchesQuery && matchesCategory && matchesAge;
  });
}

export const getStory = (stories, id) => stories.find((s) => s.id === id);
export const getCategories = (stories) => [...new Set(stories.map((s) => s.category))];
export const getAges = (stories) => [...new Set(stories.map((s) => s.ages))].sort();
