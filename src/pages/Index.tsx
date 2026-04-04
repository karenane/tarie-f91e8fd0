import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import UserGroupSection from "@/components/UserGroupSection";
import FeaturesSection from "@/components/FeaturesSection";
import DataProtectionBanner from "@/components/DataProtectionBanner";
import WaitlistSection from "@/components/WaitlistSection";
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <UserGroupSection />
      <FeaturesSection />
      <DataProtectionBanner />
      <WaitlistSection />
      <FAQSection />
      <Footer />
    </div>
  );
};

export default Index;
