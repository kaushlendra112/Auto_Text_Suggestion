import { wordSuggestions, wordRelationships } from "./data.js";
import { activeSuggestionIndex } from "./state.js";
import {
  showSuggestions,
  showNextWordSuggestions,
  setActiveSuggestion,
  selectSuggestion
} from "./suggestions.js";
import { getInput } from "./dom.js";

export function handleKeyPress(event) {
  const input = getInput();
  const value = input.value.trim();
  const items = document.querySelectorAll(".suggestion-item");

  if (items.length) {
    if (event.key === "ArrowDown") {
      setActiveSuggestion(activeSuggestionIndex + 1);
      return;
    }
    if (event.key === "ArrowUp") {
      setActiveSuggestion(activeSuggestionIndex - 1);
      return;
    }
    if (event.key === "Enter" && activeSuggestionIndex !== -1) {
      selectSuggestion(items[activeSuggestionIndex].textContent);
      return;
    }
  }

  if (event.key === " ") {
    event.preventDefault();
    const words = value.split(/\s+/);
    const lastWord = words[words.length - 1];

    input.value += " ";

    if (!wordSuggestions.includes(lastWord)) {
      wordSuggestions.push(lastWord);
    }

    if (wordRelationships[lastWord]) {
      showNextWordSuggestions(wordRelationships[lastWord]);
    }
  }
}
