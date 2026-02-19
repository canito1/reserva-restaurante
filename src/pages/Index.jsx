import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/home/HeroSection";
import AboutSection from "@/components/home/AboutSection";
import MenuCarousel from "@/components/home/MenuCarousel";
import FeaturesSection from "@/components/home/FeaturesSection";

const Index = () => {
  return (
    <main className="min-vh-100 bg-dark">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <MenuCarousel />
      <FeaturesSection />
      <Footer />
    </main>
  );
};

export default Index;

