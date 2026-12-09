import { Children, isValidElement, cloneElement } from "react";
import { useArticleSearch } from "./SearchContext";

function highlightString(text, query) {
  const term = query.trim();

  if (!term || !text) {
    return text;
  }

  const lowerText = text.toLowerCase();
  const lowerTerm = term.toLowerCase();

  const parts = [];
  let position = 0;
  let index = lowerText.indexOf(lowerTerm);

  while (index !== -1) {
    if (index > position) {
      parts.push(text.slice(position, index));
    }

    parts.push(
      <mark className="search-match" key={index}>
        {text.slice(index, index + term.length)}
      </mark>,
    );

    position = index + term.length;
    index = lowerText.indexOf(lowerTerm, position);
  }

  if (position < text.length) {
    parts.push(text.slice(position));
  }

  return parts;
}

function highlightChildren(children, query) {
  return Children.map(children, (child) => {
    if (typeof child === "string") {
      return highlightString(child, query);
    }

    if (!isValidElement(child)) {
      return child;
    }

    // Don't modify links or existing highlights.
    if (child.type === "a" || child.type === "mark") {
      return child;
    }

    if (!child.props.children) {
      return child;
    }

    return cloneElement(
      child,
      {},
      highlightChildren(child.props.children, query),
    );
  });
}

function HighlightText({ text, children }) {
  const { query } = useArticleSearch();

  if (text !== undefined) {
    return <>{highlightString(text, query)}</>;
  }

  return <>{highlightChildren(children, query)}</>;
}

export default HighlightText;
