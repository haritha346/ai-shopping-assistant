import {
  FiHome,
  FiSearch,
  FiHeart,
  FiBell,
  FiSettings,
  FiUser,
  FiArrowUpRight,
} from "react-icons/fi";

import { BsRobot } from "react-icons/bs";
import { MdCompareArrows } from "react-icons/md";
import { RiHistoryLine } from "react-icons/ri";

function Sidebar() {
  const menuItems = [
    { icon: <FiHome size={18} />, label: "Home", active: true },
    { icon: <BsRobot size={18} />, label: "AI Chat" },
    { icon: <FiSearch size={18} />, label: "Search" },
    { icon: <MdCompareArrows size={18} />, label: "Compare" },
    { icon: <FiHeart size={18} />, label: "Saved" },
    { icon: <FiBell size={18} />, label: "Alerts" },
    { icon: <RiHistoryLine size={18} />, label: "History" },
    { icon: <FiUser size={18} />, label: "Profile" },
    { icon: <FiSettings size={18} />, label: "Settings" },
  ];

  return (
    <aside className="w-72 h-screen sticky top-0 bg-[#09090B] border-r border-[#27272A] flex flex-col p-6">

      {/* Logo */}
      <div className="mb-8 shrink-0">
        <h1 className="text-4xl font-extrabold text-white">
          Shop<span className="text-[#8B5CF6]">AI</span>
        </h1>

        <p className="text-gray-500 mt-2 text-sm">
          Your AI Shopping Assistant
        </p>
      </div>

      {/* Menu */}
      <nav className="flex-1 space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.label}
            className={`w-full flex items-center gap-4 px-4 py-2.5 rounded-2xl transition-all duration-300 ${
              item.active
                ? "bg-[#8B5CF6] text-white shadow-[0_0_20px_rgba(139,92,246,0.35)]"
                : "text-gray-400 hover:bg-[#1A1028] hover:text-white hover:border hover:border-[#8B5CF6]"
            }`}
          >
            {item.icon}
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      {/* Upgrade Card */}
      <div className="mt-4 shrink-0 rounded-3xl border border-[#27272A] bg-gradient-to-br from-[#1A1028] to-[#12091F] p-4">

        <p className="text-sm text-[#C084FC] mb-1">
          Premium AI
        </p>

        <h3 className="text-white text-lg font-bold">
          Upgrade to Pro
        </h3>

        <p className="text-gray-400 text-sm mt-2 leading-5">
          Unlock unlimited AI searches, smart comparisons and personalized recommendations.
        </p>

        <button className="mt-4 w-full bg-[#8B5CF6] hover:bg-[#9333EA] py-2.5 rounded-xl text-white font-semibold flex items-center justify-center gap-2 transition-all duration-300">
          Upgrade
          <FiArrowUpRight />
        </button>

      </div>

    </aside>
  );
}

export default Sidebar;