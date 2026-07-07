import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import Categories from "../components/Categories";
import TrendingProducts from "../components/TrendingProducts";
import AIRecommendationSection from "../components/AIRecommendationSection";

function Home() {
  return (
    <div className="relative flex-1 min-h-screen overflow-x-hidden bg-gradient-to-br from-[#09090B] via-[#12091F] to-[#09090B] text-white">

      {/* Background Glow Effects */}
      <div className="pointer-events-none fixed inset-0 -z-10">

        <div className="absolute left-[-120px] top-24 h-[420px] w-[420px] rounded-full bg-purple-600/10 blur-[180px]" />

        <div className="absolute right-[-120px] top-[40%] h-[500px] w-[500px] rounded-full bg-fuchsia-500/10 blur-[200px]" />

        <div className="absolute bottom-0 left-1/2 h-[350px] w-[350px] -translate-x-1/2 rounded-full bg-violet-500/10 blur-[180px]" />

      </div>

      <main className="mx-auto max-w-[1600px] px-8 py-8 xl:px-12">

        {/* Navbar */}
        <Navbar />

        {/* Hero Section */}
        <HeroSection />

        {/* AI Recommendation */}
        <AIRecommendationSection />

        {/* Categories */}
        <Categories />

        {/* Trending Products */}
        <TrendingProducts />

      </main>

    </div>
  );
}

export default Home;