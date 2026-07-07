import { useState } from "react";
import { FiSearch } from "react-icons/fi";
import SearchSuggestions from "./SearchSuggestions";

function SearchBar({
  products,
  onSearch,
}) {
  const [query, setQuery] = useState("");

  const suggestions = products.filter((product) =>
    product.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="relative w-full">
      <div className="flex items-center rounded-2xl border border-[#2A213B] bg-[#181123] px-4 py-3">

        <FiSearch className="text-gray-400" />

        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search products..."
          className="flex-1 bg-transparent px-3 text-white outline-none"
        />

        <button
          onClick={() => onSearch(query)}
          className="rounded-xl bg-[#8B5CF6] px-5 py-2 text-white hover:bg-[#9333EA]"
        >
          Search
        </button>

      </div>

      <SearchSuggestions
        suggestions={query ? suggestions : []}
        onSelect={(value) => {
          setQuery(value);
          onSearch(value);
        }}
      />
    </div>
  );
}

export default SearchBar;