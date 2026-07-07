import {
  FiHeadphones,
  FiHome,
  FiBookOpen,
  FiGrid,
} from "react-icons/fi";

import {
  GiRunningShoe,
  GiLipstick,
  GiClothes,
  GiWeightLiftingUp,
} from "react-icons/gi";

import { motion } from "framer-motion";

function Categories() {
  const categories = [
    {
      name: "Electronics",
      count: "18K+ Products",
      trending: true,
      icon: <FiHeadphones size={28} />,
    },
    {
      name: "Fashion",
      count: "25K+ Products",
      trending: false,
      icon: <GiClothes size={28} />,
    },
    {
      name: "Footwear",
      count: "12K+ Products",
      trending: false,
      icon: <GiRunningShoe size={28} />,
    },
    {
      name: "Beauty",
      count: "9K+ Products",
      trending: true,
      icon: <GiLipstick size={28} />,
    },
    {
      name: "Home",
      count: "14K+ Products",
      trending: false,
      icon: <FiHome size={28} />,
    },
    {
      name: "Sports",
      count: "8K+ Products",
      trending: false,
      icon: <GiWeightLiftingUp size={28} />,
    },
    {
      name: "Books",
      count: "6K+ Products",
      trending: false,
      icon: <FiBookOpen size={28} />,
    },
    {
      name: "More",
      count: "100+ Categories",
      trending: false,
      icon: <FiGrid size={28} />,
    },
  ];

  return (
    <section className="mt-16">

      <div className="mb-10">

        <span className="text-[#C084FC] text-sm font-semibold tracking-wide uppercase">
          AI Powered Categories
        </span>

        <h2 className="text-4xl font-bold text-white mt-2">
          Shop by Category
        </h2>

        <p className="text-gray-400 mt-3 max-w-xl">
          Discover products intelligently organized by AI based on popularity,
          trends, and your interests.
        </p>

      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-5">

        {categories.map((category, index) => (

          <motion.div
            key={index}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.45,
              delay: index * 0.08,
            }}
            whileHover={{
              y: -8,
              scale: 1.03,
            }}
            className="group relative overflow-hidden rounded-3xl border border-[#27272A] bg-[#1A1028] p-6 cursor-pointer transition-all"
          >

            {category.trending && (
              <span className="absolute right-3 top-3 rounded-full bg-purple-500/20 px-2 py-1 text-[10px] font-semibold text-[#C084FC]">
                AI
              </span>
            )}

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-500/10 text-[#C084FC] transition-all duration-300 group-hover:bg-[#8B5CF6] group-hover:text-white group-hover:shadow-[0_0_30px_rgba(192,132,252,.5)]">

              {category.icon}

            </div>

            <h3 className="mt-5 text-center font-semibold text-white">
              {category.name}
            </h3>

            <p className="mt-2 text-center text-xs text-gray-400">
              {category.count}
            </p>

          </motion.div>

        ))}

      </div>

    </section>
  );
}

export default Categories;