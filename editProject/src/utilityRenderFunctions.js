/**
 * Renders a list of cards inside a container element
 * @param {HTMLElement} container - The container to render cards into
 * @param {Array} cards - Array of card values to render
 */
export function renderCards(container, cards) {
  if (!(container instanceof HTMLElement)) return;

  container.innerHTML = "";

  cards.forEach((card) => {
    const div = document.createElement("div");
    div.className = "card";
    div.textContent = String(card); // ensure it's a string
    container.appendChild(div);
  });
}
