import {
  FiBell,
  FiSearch,
  FiZap,
} from "react-icons/fi";

import { BsMic, BsStars } from "react-icons/bs";

function Navbar() {
  return (
    <nav className="flex items-center justify-between py-7">

      {/* Search */}
      <div className="flex items-center gap-5 flex-1">

        <div
          className="
          flex
          items-center
          flex-1
          rounded-2xl
          border
          border-[#2A213B]
          bg-[#181123]/80
          backdrop-blur-xl
          px-5
          py-3
          transition-all
          duration-300
          hover:border-[#8B5CF6]
          focus-within:border-[#8B5CF6]
          focus-within:shadow-[0_0_30px_rgba(139,92,246,.25)]
        "
        >
          <FiSearch className="text-xl text-gray-400" />

          <input
            type="text"
            placeholder="Search products, brands, categories..."
            className="
            flex-1
            bg-transparent
            outline-none
            px-4
            text-white
            placeholder:text-gray-500
          "
          />

          <button
            className="
            p-2
            rounded-xl
            text-gray-400
            hover:text-white
            hover:bg-[#8B5CF6]
            transition
          "
          >
            <BsMic className="text-lg" />
          </button>
        </div>

        {/* AI Status */}

        <div
          className="
          hidden
          lg:flex
          items-center
          gap-2
          rounded-xl
          border
          border-[#2A213B]
          bg-[#181123]
          px-4
          py-3
        "
        >
          <BsStars className="text-[#C084FC]" />

          <span className="text-sm text-gray-300">
            AI Ready
          </span>

          <span className="h-2 w-2 rounded-full bg-green-400 animate-pulse"></span>
        </div>

      </div>

      {/* Right */}

      <div className="flex items-center gap-4 ml-6">

        {/* AI Quick Action */}

        <button
          className="
          h-11
          w-11
          rounded-full
          bg-[#8B5CF6]
          flex
          items-center
          justify-center
          text-white
          hover:rotate-12
          hover:scale-110
          transition
        "
        >
          <FiZap />
        </button>

        {/* Notification */}

        <button
          className="
          relative
          h-11
          w-11
          rounded-full
          border
          border-[#2A213B]
          bg-[#181123]
          flex
          items-center
          justify-center
          hover:border-[#8B5CF6]
          hover:shadow-[0_0_20px_rgba(139,92,246,.3)]
          transition
        "
        >
          <FiBell className="text-white text-xl" />

          <span
            className="
            absolute
            -top-1
            -right-1
            h-5
            w-5
            rounded-full
            bg-[#8B5CF6]
            text-[10px]
            flex
            items-center
            justify-center
            text-white
            font-semibold
          "
          >
            3
          </span>
        </button>

        {/* Profile */}

        <div className="relative">

          <img
            src="https://i.pravatar.cc/150"
            alt=""
            className="
            h-12
            w-12
            rounded-full
            border-2
            border-[#8B5CF6]
            object-cover
            cursor-pointer
            hover:scale-105
            transition
          "
          />

          <span
            className="
            absolute
            bottom-0
            right-0
            h-3
            w-3
            rounded-full
            bg-green-400
            border-2
            border-[#0B0912]
          "
          ></span>

        </div>

      </div>

    </nav>
  );
}

export default Navbar;