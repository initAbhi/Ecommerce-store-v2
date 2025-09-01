import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import FeaturedProducts from "@/components/FeaturedProducts";
import CategoryHighlights from "@/components/CategoryHighlights";
import WhyChooseUs from "@/components/WhyChooseUs";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <HeroSection />
      <FeaturedProducts />
      <CategoryHighlights />
      <WhyChooseUs />
      <Footer />
    </div>
  );
};

export default Index;
