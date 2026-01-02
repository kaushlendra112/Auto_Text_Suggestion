import { handleKeyPress } from "./events.js";
import { showSuggestions } from "./suggestions.js";
import { getInput } from "./dom.js";

const input = getInput();

input.addEventListener("input", e => {
  showSuggestions(e.target.value);
});

input.addEventListener("keydown", handleKeyPress);
