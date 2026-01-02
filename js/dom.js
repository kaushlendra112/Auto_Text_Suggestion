export function getInput() {
  return document.getElementById("chat-input");
}

export function getSuggestionsContainer() {
  return document.getElementById("suggestions");
}

export function clearSuggestions() {
  getSuggestionsContainer().innerHTML = "";
}
