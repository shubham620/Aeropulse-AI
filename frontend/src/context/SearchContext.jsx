import { createContext, useContext, useState } from "react";

const SearchContext = createContext();

export function SearchProvider({ children }) {

  const [searchText, setSearchText] = useState("");

  const clearSearch = () => setSearchText("");

  return (
    <SearchContext.Provider
      value={{
        searchText,
        setSearchText,
        clearSearch,
      }}
    >
      {children}
    </SearchContext.Provider>
  );
}

export const useSearch = () => useContext(SearchContext);