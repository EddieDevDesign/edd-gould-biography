import { useState, useEffect, useRef } from "react";
import { useArticleSearch } from "./SearchContext";

function ArticleSearch() {
  const { query, setQuery } = useArticleSearch();
  const [results, setResults] = useState([]);
  const [currentMatch, setCurrentMatch] = useState(0);
  const [totalMatches, setTotalMatches] = useState(0);

  const matchesRef = useRef([]);

  useEffect(() => {
    const matches = Array.from(
      document.querySelectorAll(".article-content mark.search-match"),
    );

    matchesRef.current = matches;
    setTotalMatches(matches.length);
    setCurrentMatch(0);

    if (matches.length > 0) {
      matches[0].classList.add("active-match");
    }

    return () => {
      matches.forEach((match) => {
        match.classList.remove("active-match");
      });
    };
  }, [query]);

  function navigateMatches(direction) {
    const matches = matchesRef.current;

    if (matches.length === 0) return;

    const nextIndex =
      (currentMatch + direction + matches.length) % matches.length;

    matches.forEach((match) => {
      match.classList.remove("active-match");
    });

    const nextMatch = matches[nextIndex];

    nextMatch.classList.add("active-match");

    nextMatch.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });

    setCurrentMatch(nextIndex);
  }

  function handleSearch(event) {
    const searchTerm = event.target.value;
    setQuery(searchTerm);

    if (searchTerm.trim() === "") {
      setResults([]);
      return;
    }

    const sections = document.querySelectorAll(".article-content section[id]");

    const matches = Array.from(sections).filter((section) => {
      return section.textContent
        .toLowerCase()
        .includes(searchTerm.trim().toLowerCase());
    });

    setResults(
      matches.map((section) => ({
        id: section.id,
        title: section.querySelector("h2, h3")?.textContent || section.id,
      })),
    );
  }

  return (
    <div className="article-search">
      <label htmlFor="article-search-input">Search the biography</label>

      <input
        id="article-search-input"
        type="search"
        value={query}
        onChange={handleSearch}
        placeholder="Search for a word or phrase..."
      />

      {query.trim() !== "" && (
        <div className="search-results">
          <p>
            {results.length} matching
            {results.length === 1 ? " section" : " sections"}
          </p>

          {totalMatches > 0 && (
            <div className="search-navigation">
              <span className="match-counter">
                Match {currentMatch + 1} of {totalMatches}
              </span>

              <div className="search-navigation-buttons">
                <button
                  type="button"
                  onClick={() => navigateMatches(-1)}
                  aria-label="Previous search match"
                >
                  Previous
                </button>

                <button
                  type="button"
                  onClick={() => navigateMatches(1)}
                  aria-label="Next search match"
                >
                  Next
                </button>
              </div>
            </div>
          )}

          {results.map((result) => (
            <a key={result.id} href={`#${result.id}`}>
              {result.title}
            </a>
          ))}

          {results.length === 0 && <p>No matching sections found.</p>}
        </div>
      )}
    </div>
  );
}

export default ArticleSearch;
