// List of predefined words for suggestion
const wordSuggestions = [
    "hello", "how", "are", "you", "today", "good", "morning", "bye", "thanks", "sorry", "please",
    "what", "is", "your", "student", "name", "i", "happy", "am", "fine", "do", "want", "to", "learn", "more",
    "about", "this", "system", "have", "a", "great", "day", "see", "later", "take", "care", "thank",
    "the", "be", "of", "and", "in", "it", "that", "for", "on", "with", "as", "was", "at", "by", "not",
    "he", "but", "from", "they", "his", "we", "say", "her", "she", "or", "an", "will", "my", "one",
    "all", "would", "there", "their", "so", "up", "out", "if", "who", "get", "which", "go", "me",
    "when", "make", "can", "like", "time", "no", "just", "him", "know", "people", "into", "year",
    "some", "could", "them", "other", "than", "then", "now", "look", "only", "come", "its", "over",
    "think", "also", "back", "after", "use", "two", "our", "work", "first", "well", "way", "even",
    "new", "because", "any", "these", "give", "most", "us", "understand", "code", "write", "read",
    "program", "developer", "software", "engineer", "project", "implementation", "application",
    "technology", "design", "debug", "data", "algorithm", "structure", "syntax", "logic",
    "efficient", "performance", "database", "query", "network", "server", "client", "backend",
    "frontend", "framework", "library", "documentation", "test", "build", "deploy", "release",
    "version", "update", "upgrade", "rollback", "security", "authentication", "authorization",
    "encryption", "api", "endpoint", "integration", "service", "architecture", "protocol", "cloud",
    "storage", "compute", "machine", "learning", "ai", "artificial", "intelligence", "deep",
    "neural", "network", "training", "testing", "validation", "optimization", "parameter",
    "feature", "scaling", "normalization", "analytics", "report", "visualization", "dashboard",
    "statistics", "real-time", "stream", "batch", "processing", "parallel", "distributed",
    "execution", "thread", "concurrency", "process", "task", "scheduler", "queue", "priority",
    "resource", "allocation", "usage", "monitoring", "alert", "log", "error", "exception",
    "handler", "try", "catch", "finally", "debugging", "troubleshooting", "fix", "solution",
    "guide", "manual", "tutorial", "example", "sample", "demo", "template", "blueprint",
    "prototype", "testcase", "coverage", "benchmark", "analysis", "result", "output", "input",
    "return", "value", "function", "method", "class", "object", "inheritance", "polymorphism",
    "encapsulation", "abstraction", "constructor", "destructor", "getter", "setter", "attribute",
    "property", "member", "variable", "constant", "expression", "statement", "block", "condition",
    "loop", "iteration", "recursion", "base", "case", "recursive", "step", "stack", "heap",
    "memory", "pointer", "reference", "address", "dereference", "null", "undefined", "boolean",
    "integer", "float", "double", "character", "string", "array", "list", "set", "map",
    "dictionary", "hash", "table", "tree", "graph", "node", "edge", "path", "cycle", "weight",
    "direction", "connectivity", "component", "bfs", "dfs", "traversal", "search", "sort",
    "bubble", "merge", "quick", "heap", "radix", "bucket", "counting", "selection", "insertion",
    "shell", "binary", "linear", "time", "complexity", "space", "greedy", "divide", "conquer",
    "dynamic", "programming", "brute", "force", "approximation", "heuristic", "extraction",
    "augmentation"
];

// Object to store relationships between words
const wordRelationships = {
    "he": ["is", "was", "will"],
    "they": ["are", "were", "will"],
    "I": ["am", "was", "will"],
    "you": ["are", "were", "will"],
    "we": ["are", "were"],
    "hello": ["world", "there"],
    "thanks": ["for", "everything"],
    "good": ["morning", "afternoon", "evening", "night"],
    "happy": ["birthday", "new year", "diwali", "holi"],
};

// Object to track frequency of selected words
const wordFrequency = {};

// Initialize word frequency with 0
wordSuggestions.forEach(word => {
    wordFrequency[word] = 0;
});

let activeSuggestionIndex = -1; // Track the active suggestion

function scrollToActiveSuggestion() {
    const suggestionsContainer = document.getElementById('suggestions');
    const suggestionItems = document.querySelectorAll('.suggestion-item');

    if (suggestionItems.length === 0) return;

    const activeItem = suggestionItems[activeSuggestionIndex];

    if (activeItem) {
        const containerHeight = suggestionsContainer.clientHeight;
        const itemOffsetTop = activeItem.offsetTop;
        const itemHeight = activeItem.clientHeight;

        // Check if the active item is out of view (above or below)
        if (itemOffsetTop + itemHeight > containerHeight) {
            suggestionsContainer.scrollTop = itemOffsetTop + itemHeight - containerHeight; // Scroll down
        } else if (itemOffsetTop < 0) {
            suggestionsContainer.scrollTop = itemOffsetTop; // Scroll up
        }
    }
}

function setActiveSuggestion(index) {
    const suggestionItems = document.querySelectorAll('.suggestion-item');
    suggestionItems.forEach((item, i) => {
        if (i === index) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
    activeSuggestionIndex = index;

    // Scroll to the active suggestion
    scrollToActiveSuggestion();
}

function selectSuggestion(suggestion) {
    const inputField = document.getElementById('chat-input');
    const words = inputField.value.split(/\s+/);

    // Replace the last word with the selected suggestion
    if(words[words.length - 1] !== ' ') words.pop();
    words.push(suggestion);
    console.log(words);
    console.log(words.join(''));
    

    // Set the new value to the input field
    inputField.value = words.join(' ');
    document.getElementById('suggestions').innerHTML = '';  // Hide suggestions after selection

    // Increase the frequency of the selected word
    if (wordFrequency[suggestion] !== undefined) {
        wordFrequency[suggestion]++;
    } else {
        wordFrequency[suggestion] = 1; // Handle new words if dynamically added in the future
    }
}


function showSuggestions(input) {
    const suggestionsContainer = document.getElementById('suggestions');
    suggestionsContainer.innerHTML = '';  // Clear previous suggestions

    if (input.length === 0) return;

    // Split the input into words
    const words = input.trim().split(/\s+/);

    // Get the last word typed
    const lastWord = words[words.length - 1];

    if (lastWord.length === 0) return;

    // Find matching words for the last word
    const filteredSuggestions = wordSuggestions
        .filter(word => word.startsWith(lastWord.toLowerCase()))
        .sort((a, b) => {
            // Sort by frequency (descending) and then lexicographical order
            if (wordFrequency[b] === wordFrequency[a]) {
                return a.localeCompare(b);
            }
            return wordFrequency[b] - wordFrequency[a];
        });

    // Show suggestions if any
    filteredSuggestions.forEach((word, index) => {
        const suggestionItem = document.createElement('div');
        suggestionItem.classList.add('suggestion-item');
        suggestionItem.textContent = word;
        suggestionItem.onclick = () => selectSuggestion(word); //fun call
        suggestionItem.onmouseover = () => setActiveSuggestion(index); //fun call
        suggestionsContainer.appendChild(suggestionItem);
    });

    // Reset active suggestion index
    activeSuggestionIndex = -1;

    // Scroll to the active suggestion if any (after rendering)
    scrollToActiveSuggestion(); //fun call
}

// Function to show next word suggestions
function showNextWordSuggestions(nextSuggestions) {
    const suggestionsContainer = document.getElementById('suggestions');
    suggestionsContainer.innerHTML = ''; // Clear previous suggestions

    nextSuggestions.forEach((word, index) => {
        const suggestionItem = document.createElement('div');
        suggestionItem.classList.add('suggestion-item');
        suggestionItem.textContent = word;
        suggestionItem.onclick = () => selectSuggestion(word);
        suggestionItem.onmouseover = () => setActiveSuggestion(index);
        suggestionsContainer.appendChild(suggestionItem);
    });

    // Reset active suggestion index
    activeSuggestionIndex = -1;

    // Scroll to the active suggestion if any (after rendering)
    scrollToActiveSuggestion();
}

document.getElementById('chat-input').addEventListener('keydown', handleKeyPress);

function handleKeyPress(event) {
    const suggestionItems = document.querySelectorAll('.suggestion-item');
    const inputField = document.getElementById('chat-input');
    const input = inputField.value.trim();

    // Handle ArrowDown, ArrowUp, and Enter for navigation and selection
    if (suggestionItems.length > 0) {
        if (event.key === 'ArrowDown') {
            // Move down
            if (activeSuggestionIndex < suggestionItems.length - 1) {
                setActiveSuggestion(activeSuggestionIndex + 1);
            }
            return; // Exit since we are handling navigation
        } else if (event.key === 'ArrowUp') {
            // Move up
            if (activeSuggestionIndex > 0) {
                setActiveSuggestion(activeSuggestionIndex - 1);
            }
            return; // Exit since we are handling navigation
        } else if (event.key === 'Enter') {
            // Select the active suggestion
            if (activeSuggestionIndex !== -1) {
                const activeItem = suggestionItems[activeSuggestionIndex];
                selectSuggestion(activeItem.textContent);
            }
            return; // Exit since we are handling selection
        }
    }

    // Handle Space key for adding new words and suggesting next words
    if (event.key === ' ') {
        event.preventDefault(); // Prevent default behavior
        const words = input.split(/\s+/);
        const lastWord = words[words.length - 1];

        if (lastWord) {
            // Append a space explicitly after capturing the last word
            inputField.value += ' ';

            if (!wordSuggestions.includes(lastWord)) {
                wordSuggestions.push(lastWord);
                wordFrequency[lastWord] = 0;
                console.log(`New word added: ${lastWord}`); // Debugging log
            }

            if (wordRelationships[lastWord]) {
                const nextSuggestions = wordRelationships[lastWord];
                console.log(`Next suggestions for "${lastWord}":`, nextSuggestions); // Debugging log
                showNextWordSuggestions(nextSuggestions);
            }
        }
    }
}
