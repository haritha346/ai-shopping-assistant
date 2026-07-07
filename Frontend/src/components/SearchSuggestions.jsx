function SearchSuggestions({ suggestions, onSelect }) {
  if (!suggestions.length) return null;

  return (
    <div className="absolute top-full left-0 right-0 mt-2 rounded-2xl border border-[#27272A] bg-[#181123] shadow-xl z-50 overflow-hidden">
      {suggestions.map((product) => (
        <button
          key={product.id}
          onClick={() => onSelect(product.title)}
          className="w-full px-4 py-3 text-left text-white hover:bg-[#8B5CF6]/20 transition"
        >
          {product.title}
        </button>
      ))}
    </div>
  );
}

export default SearchSuggestions;