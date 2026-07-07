import ProductCard from "./ProductCard";
import { FiArrowRight, FiTrendingUp } from "react-icons/fi";
import { motion } from "framer-motion";

function TrendingProducts() {
  const products = [
    {
      title: "Apple Watch SE",
      price: "₹24,900",
      rating: "4.5",
      aiScore: "98%",
      badge: "Best Seller",
      image:
        "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=800",
    },
    {
      title: "Sony Headphones",
      price: "₹3,999",
      rating: "4.3",
      aiScore: "96%",
      badge: "AI Choice",
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800",
    },
    {
      title: "Nike Air Max",
      price: "₹7,499",
      rating: "4.7",
      aiScore: "99%",
      badge: "Trending",
      image:
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800",
    },
  ];

  return (
    <section className="mt-20">

      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="flex items-center justify-between mb-10"
      >

        <div>

          <div className="flex items-center gap-2 text-[#C084FC]">

            <FiTrendingUp />

            <span className="text-sm font-semibold uppercase tracking-wider">
              AI Trending Products
            </span>

          </div>

          <h2 className="mt-3 text-4xl font-bold text-white">
            Trending
            <span className="bg-gradient-to-r from-[#8B5CF6] to-[#C084FC] bg-clip-text text-transparent">
              {" "}Right Now
            </span>
            🔥
          </h2>

          <p className="mt-3 max-w-2xl text-gray-400 leading-7">
            Our AI continuously analyzes thousands of products, reviews,
            ratings and price changes to recommend the best products
            available today.
          </p>

          <div className="mt-4 flex gap-3 flex-wrap">

            <span className="rounded-full bg-[#1A1028] border border-[#27272A] px-3 py-1 text-xs text-[#C084FC]">
              AI Confidence 98.7%
            </span>

            <span className="rounded-full bg-[#1A1028] border border-[#27272A] px-3 py-1 text-xs text-gray-300">
              Updated 2 mins ago
            </span>

          </div>

        </div>

        <button className="group flex items-center gap-2 rounded-xl border border-[#27272A] bg-[#1A1028] px-5 py-3 text-[#C084FC] transition-all duration-300 hover:border-[#8B5CF6] hover:bg-[#221236] hover:shadow-[0_0_20px_rgba(192,132,252,.25)]">

          View All

          <FiArrowRight className="transition group-hover:translate-x-1" />

        </button>

      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

        {products.map((product, index) => (
          <ProductCard
            key={index}
            {...product}
          />
        ))}

      </div>

    </section>
  );
}

export default TrendingProducts;