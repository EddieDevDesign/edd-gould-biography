export function clearHighlights() {
  document
    .querySelectorAll(".article-content mark.search-match")
    .forEach((mark) => {
      mark.replaceWith(document.createTextNode(mark.textContent));
    });

  document
    .querySelectorAll(".article-content section")
    .forEach((section) => section.normalize());
}

export function highlightMatches(searchTerm) {
  clearHighlights();

  const term = searchTerm.trim();

  if (!term) return [];

  const article = document.querySelector(".article-content");
  if (!article) return [];

  const walker = document.createTreeWalker(article, NodeFilter.SHOW_TEXT);

  const textNodes = [];

  while (walker.nextNode()) {
    const node = walker.currentNode;

    if (node.parentElement.closest("a, script, style, button, mark")) {
      continue;
    }

    textNodes.push(node);
  }

  const matches = [];

  textNodes.forEach((node) => {
    const text = node.textContent;
    const lowerText = text.toLowerCase();
    const lowerTerm = term.toLowerCase();

    if (!lowerText.includes(lowerTerm)) return;

    const fragment = document.createDocumentFragment();
    let position = 0;
    let index = lowerText.indexOf(lowerTerm);

    while (index !== -1) {
      fragment.append(document.createTextNode(text.slice(position, index)));

      const mark = document.createElement("mark");
      mark.className = "search-match";
      mark.textContent = text.slice(index, index + term.length);

      fragment.append(mark);
      matches.push(mark);

      position = index + term.length;
      index = lowerText.indexOf(lowerTerm, position);
    }

    fragment.append(document.createTextNode(text.slice(position)));

    node.replaceWith(fragment);
  });

  return matches;
}
