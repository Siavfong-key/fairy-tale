// Small interaction: clicking a story card gives it a selected state.
const storyCards = document.querySelectorAll(".story-card");

storyCards.forEach((card) => {
  card.addEventListener("click", () => {
    storyCards.forEach((item) => item.classList.remove("selected"));
    card.classList.add("selected");
  });
});

