import { motion } from "framer-motion";
import {
  FiCpu,
  FiCheckCircle,
  FiRefreshCw,
  FiTrendingDown,
} from "react-icons/fi";

function AIRecommendationSection() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7 }}
      className="mt-14"
    >
      <div className="relative overflow-hidden rounded-3xl border border-[#27272A] bg-gradient-to-br from-[#12091F] via-[#181028] to-[#12091F] p-8">

        {/* Purple Glow */}
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-purple-600/20 blur-[120px]" />

        {/* Heading */}
        <div className="flex items-center gap-3 mb-8">

          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#8B5CF6]/20 text-[#C084FC]">
            <FiCpu size={24} />
          </div>

          <div>
            <p className="text-sm uppercase tracking-widest text-[#C084FC]">
              AI Recommendation Engine
            </p>

            <h2 className="text-3xl font-bold text-white">
              Shopping Analysis
            </h2>
          </div>

        </div>

        {/* Cards */}
        <div className="grid gap-6 lg:grid-cols-4">

          {/* Budget */}
          <div className="rounded-2xl border border-[#27272A] bg-[#1A1028] p-6">
            <p className="text-gray-400 text-sm">
              Budget
            </p>

            <h3 className="mt-3 text-3xl font-bold text-white">
              ₹30,000
            </h3>

            <p className="mt-2 text-[#C084FC]">
              Optimized by AI
            </p>
          </div>

          {/* Compared */}
          <div className="rounded-2xl border border-[#27272A] bg-[#1A1028] p-6">

            <p className="text-gray-400 text-sm mb-4">
              Compared Stores
            </p>

            <div className="space-y-3">

              {["Amazon", "Flipkart", "Croma"].map((store) => (
                <div
                  key={store}
                  className="flex items-center justify-between"
                >
                  <span className="text-white">{store}</span>

                  <FiCheckCircle className="text-green-400" />
                </div>
              ))}

            </div>

          </div>

          {/* Best Match */}
          <div className="rounded-2xl border border-[#27272A] bg-[#1A1028] p-6">

            <p className="text-gray-400 text-sm">
              Best Match
            </p>

            <h3 className="mt-3 text-xl font-bold text-white">
              Sony WH-1000XM5
            </h3>

            <div className="mt-5 flex items-center gap-2 rounded-xl bg-green-500/10 px-4 py-3 text-green-400">

              <FiTrendingDown />

              Save ₹4,250

            </div>

          </div>

          {/* AI Confidence */}
          <div className="rounded-2xl border border-[#8B5CF6] bg-[#1A1028] p-6 shadow-[0_0_35px_rgba(192,132,252,.25)]">

            <p className="text-gray-400 text-sm">
              AI Confidence
            </p>

            <h2 className="mt-3 text-5xl font-extrabold text-[#C084FC]">
              98%
            </h2>

            <p className="mt-3 text-gray-300">
              Based on 12,000+ reviews
            </p>

          </div>

        </div>

        {/* Bottom */}
        <div className="mt-8 flex flex-col items-center justify-between gap-5 rounded-2xl border border-[#27272A] bg-[#1A1028] p-6 lg:flex-row">

          <div>

            <h3 className="text-xl font-bold text-white">
              AI Recommendation
            </h3>

            <p className="mt-2 max-w-3xl text-gray-400">
              Our AI analyzed price history, customer reviews, ratings,
              specifications and seller trust to recommend the best
              product for your needs.
            </p>

          </div>

          <button className="flex items-center gap-2 rounded-xl bg-[#8B5CF6] px-6 py-3 font-semibold text-white transition-all duration-300 hover:bg-[#9333EA] hover:shadow-[0_0_20px_rgba(192,132,252,.45)]">

            <FiRefreshCw />

            Regenerate

          </button>

        </div>

      </div>
    </motion.section>
  );
}

export default AIRecommendationSection;