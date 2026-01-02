import { wordSuggestions, wordRelationships } from "./data.js";
import { wordFrequency, activeSuggestionIndex, setActiveIndex } from "./state.js";
import { getInput, getSuggestionsContainer, clearSuggestions } from "./dom.js";

export function scrollToActiveSuggestion() {
  const container = getSuggestionsContainer();
  const items = document.querySelectorAll(".suggestion-item");
  if (!items.length) return;

  const activeItem = items[activeSuggestionIndex];
  if (!activeItem) return;

  const itemBottom = activeItem.offsetTop + activeItem.clientHeight;
  if (itemBottom > container.clientHeight) {
    container.scrollTop = itemBottom - container.clientHeight;
  } else if (activeItem.offsetTop < 0) {
    container.scrollTop = activeItem.offsetTop;
  }
}

export function setActiveSuggestion(index) {
  const items = document.querySelectorAll(".suggestion-item");
  items.forEach((item, i) =>
    item.classList.toggle("active", i === index)
  );
  setActiveIndex(index);
  scrollToActiveSuggestion();
}

export function selectSuggestion(word) {
  const input = getInput();
  const words = input.value.split(/\s+/);
  words.pop();
  words.push(word);
  input.value = words.join(" ");

  clearSuggestions();
  wordFrequency[word] = (wordFrequency[word] || 0) + 1;
}

export function showSuggestions(inputValue) {
  clearSuggestions();
  if (!inputValue) return;

  const words = inputValue.trim().split(/\s+/);
  const lastWord = words[words.length - 1];

  const matches = wordSuggestions
    .filter(w => w.startsWith(lastWord.toLowerCase()))
    .sort((a, b) =>
      wordFrequency[b] === wordFrequency[a]
        ? a.localeCompare(b)
        : wordFrequency[b] - wordFrequency[a]
    );

  matches.forEach((word, index) => {
    const div = document.createElement("div");
    div.className = "suggestion-item";
    div.textContent = word;
    div.onclick = () => selectSuggestion(word);
    div.onmouseover = () => setActiveSuggestion(index);
    getSuggestionsContainer().appendChild(div);
  });

  setActiveIndex(-1);
}

export function showNextWordSuggestions(words) {
  clearSuggestions();

  words.forEach((word, index) => {
    const div = document.createElement("div");
    div.className = "suggestion-item";
    div.textContent = word;
    div.onclick = () => selectSuggestion(word);
    div.onmouseover = () => setActiveSuggestion(index);
    getSuggestionsContainer().appendChild(div);
  });

  setActiveIndex(-1);
}
