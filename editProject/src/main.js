import { shuffleArray } from "./Shuffle.js";
import { renderCards } from "./utilityRenderFunctions.js";

const cardContainer = document.getElementById("card-container");
let cards = ["Card 1", "Card 2", "Card 3"];

document.getElementById("shuffle-btn").addEventListener("click", () => {
  const shuffled = shuffleArray(cards);
  renderCards(cardContainer, shuffled);
});

// Initial render
renderCards(cardContainer, cards);
