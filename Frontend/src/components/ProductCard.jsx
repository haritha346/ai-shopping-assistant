import {
  FiHeart,
  FiShoppingCart,
  FiTrendingDown,
  FiZap,
} from "react-icons/fi";

import { FaStar } from "react-icons/fa";
import { motion } from "framer-motion";

function ProductCard({
  image,
  title,
  price,
  rating,
  aiScore,
  badge,
}) {
  return (
    <motion.div
      whileHover={{ y: -10, scale: 1.02 }}
      transition={{ duration: 0.25 }}
      className="group overflow-hidden rounded-3xl border border-[#27272A] bg-[#1A1028] transition-all duration-300 hover:border-[#8B5CF6] hover:shadow-[0_0_35px_rgba(192,132,252,.35)]"
    >
      {/* Image */}
      <div className="relative overflow-hidden">

        <img
          src={image}
          alt={title}
          className="h-64 w-full object-cover transition duration-500 group-hover:scale-110"
        />

        {/* AI Badge */}
        <div className="absolute left-4 top-4 rounded-full bg-[#8B5CF6] px-3 py-1 text-xs font-semibold text-white shadow-lg">
          🤖 {badge}
        </div>

        {/* Wishlist */}
        <button className="absolute right-4 top-4 rounded-full bg-black/50 p-2 text-white backdrop-blur-md transition hover:bg-[#8B5CF6]">
          <FiHeart />
        </button>

        {/* Rating */}
        <div className="absolute bottom-4 left-4 flex items-center gap-1 rounded-full bg-black/60 px-3 py-1 backdrop-blur-md">

          <FaStar className="text-yellow-400 text-sm" />

          <span className="text-sm font-medium text-white">
            {rating}
          </span>

        </div>

      </div>

      {/* Content */}
      <div className="p-5">

        <h3 className="line-clamp-2 text-xl font-semibold text-white">
          {title}
        </h3>

        {/* AI Score */}
        <div className="mt-4 flex items-center justify-between">

          <div>

            <p className="text-xs uppercase tracking-wider text-gray-400">
              AI Score
            </p>

            <p className="text-lg font-bold text-[#C084FC]">
              {aiScore}
            </p>

          </div>

          <div className="flex items-center gap-2 rounded-full bg-green-500/10 px-3 py-2 text-green-400">

            <FiTrendingDown size={14} />

            <span className="text-xs font-medium">
              Price Dropped
            </span>

          </div>

        </div>

        {/* Price */}
        <div className="mt-5 flex items-end justify-between">

          <div>

            <p className="text-xs text-gray-500">
              Best Price
            </p>

            <h2 className="text-3xl font-bold text-white">
              {price}
            </h2>

          </div>

          <div className="rounded-full bg-purple-500/10 p-3 text-[#C084FC]">
            <FiZap />
          </div>

        </div>

        {/* Button */}
        <button className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#8B5CF6] py-3 font-semibold text-white transition-all duration-300 hover:bg-[#9333EA] hover:shadow-[0_0_25px_rgba(192,132,252,.45)]">

          <FiShoppingCart />

          View AI Review

        </button>

      </div>

    </motion.div>
  );
}

export default ProductCard;