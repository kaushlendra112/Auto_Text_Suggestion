import { wordSuggestions } from "./data.js";

export const wordFrequency = {};
wordSuggestions.forEach(word => (wordFrequency[word] = 0));

export let activeSuggestionIndex = -1;

export function setActiveIndex(index) {
  activeSuggestionIndex = index;
}
