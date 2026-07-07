function SearchResults({ results }) {
  if (!results.length) {
    return (
      <div className="mt-8 text-center text-gray-400">
        No products found
      </div>
    );
  }

  return (
    <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {results.map((product) => (
        <div
          key={product.id}
          className="rounded-3xl border border-[#27272A] bg-[#1A1028] p-4"
        >
          <img
            src={product.image}
            alt={product.title}
            className="h-52 w-full rounded-2xl object-cover"
          />

          <h3 className="mt-4 text-xl font-semibold text-white">
            {product.title}
          </h3>

          <p className="mt-2 text-[#C084FC]">
            {product.price}
          </p>

          <p className="text-gray-400">
            {product.category}
          </p>
        </div>
      ))}
    </div>
  );
}

export default SearchResults;