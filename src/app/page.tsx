import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import MenuSection from "@/components/MenuSection";
import SignatureSection from "@/components/SignatureSection";
import AmenitiesSection from "@/components/AmenitiesSection";
import PricingSection from "@/components/PricingSection";
import GallerySection from "@/components/GallerySection";
import FooterSection from "@/components/FooterSection";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <ServicesSection />
        <MenuSection />
        <SignatureSection />
        <AmenitiesSection />
        <PricingSection />
        <GallerySection />
      </main>
      <FooterSection />
    </>
  );
}
