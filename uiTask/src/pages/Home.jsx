import Navbar from "../components/Navbar";
import HeroSection from "../components/HeroSection";
import TrustSection from "../components/TrustSection";
import StrategySection from "../components/StrategySection";
import PartnersSection from "../components/PartnersSection";
import BlogSection from "../components/BlogSection";
import ClientsSection from "../components/ClientsSection";
import FaqSection from "../components/FaqSection";
import FooterSection from "../components/FooterSection";

const Home = () => {
  return (
    <div className="bg-[#f5f5f5] min-h-screen">
      <Navbar />
      <HeroSection />
      <TrustSection />
      <StrategySection/>
      <PartnersSection/>
      <BlogSection/>
      <ClientsSection/>
      <FaqSection/>
      <FooterSection/>
    </div>
  );
};

export default Home;