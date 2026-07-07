import { FiSearch, FiUpload } from "react-icons/fi";
import { BsStars } from "react-icons/bs";
import { motion } from "framer-motion";

function HeroSection() {
  return (
    <motion.section
      className="grid lg:grid-cols-[2fr_1fr] gap-8 mt-8"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      {/* Left Section */}
      <div className="relative overflow-hidden rounded-3xl border border-[#27272A] bg-gradient-to-br from-[#09090B] via-[#12091F] to-[#1A1028] p-10">

        {/* Purple Glow */}
        <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-purple-600/20 blur-3xl"></div>

        <p className="text-[#C084FC] font-medium mb-3">
          👋 Welcome back, Haritha
        </p>

        <h1 className="text-5xl font-bold text-white leading-tight">
          Your Personal
          <br />
          <span className="text-[#8B5CF6]">
            AI Shopping Assistant
          </span>
        </h1>

        <p className="text-gray-400 mt-6 max-w-2xl leading-7">
          Search smarter, compare products instantly and receive AI-powered
          recommendations before making your next purchase.
        </p>

        {/* Search Bar */}
        <div className="flex items-center bg-[#1A1028] border border-[#27272A] rounded-2xl mt-10 p-2 hover:border-[#8B5CF6] transition-all">

          <FiSearch className="text-gray-400 ml-3 text-xl" />

          <input
            type="text"
            placeholder="Search for anything..."
            className="flex-1 bg-transparent px-4 py-3 outline-none text-white placeholder:text-gray-500"
          />

          <button className="bg-[#8B5CF6] hover:bg-[#9333EA] px-8 py-3 rounded-xl text-white transition-all duration-300">
            Search
          </button>

        </div>

        {/* Buttons */}
        <div className="flex flex-wrap gap-4 mt-8">

          <button className="flex items-center gap-2 border border-[#27272A] bg-[#1A1028] hover:border-[#8B5CF6] text-white px-6 py-3 rounded-xl transition-all duration-300">
            <FiUpload />
            Upload Image
          </button>

          <button className="flex items-center gap-2 bg-[#8B5CF6] hover:bg-[#9333EA] text-white px-6 py-3 rounded-xl transition-all duration-300 hover:shadow-[0_0_20px_rgba(192,132,252,0.4)]">
            <BsStars />
            Ask AI Assistant
          </button>

        </div>

      </div>

      {/* Right Card */}
      <div className="rounded-3xl border border-[#27272A] bg-[#1A1028] p-6 flex flex-col justify-between">

        <div>

          <span className="inline-flex items-center rounded-full bg-purple-500/20 px-3 py-1 text-sm text-[#C084FC]">
            AI Recommendation
          </span>

          <h3 className="text-2xl font-bold text-white mt-5">
            Today's Best Pick
          </h3>

          <p className="text-gray-400 mt-3">
            Based on your interests, AI found this trending product with the
            best value.
          </p>

        </div>

        <img
          src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800"
          alt="Headphones"
          className="rounded-2xl mt-8 h-52 object-cover"
        />

        <button className="mt-6 w-full rounded-xl bg-[#8B5CF6] py-3 font-semibold text-white hover:bg-[#9333EA] transition-all duration-300">
          View AI Picks
        </button>

      </div>

    </motion.section>
  );
}

export default HeroSection;