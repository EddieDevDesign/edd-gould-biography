import { createContext, useContext, useState } from "react";

const SearchContext = createContext(null);

export function SearchProvider({ children }) {
  const [query, setQuery] = useState("");

  return (
    <SearchContext.Provider value={{ query, setQuery }}>
      {children}
    </SearchContext.Provider>
  );
}

export function useArticleSearch() {
  const context = useContext(SearchContext);

  if (context === null) {
    throw new Error("useArticleSearch must be used inside SearchProvider");
  }

  return context;
}
