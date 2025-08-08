import Header from "@/components/header";
import HeroSection from "@/components/hero-section";
import AboutSection from "@/components/about-section";
import PlantsSection from "@/components/plants-section";
import WhyChooseSection from "@/components/why-choose-section";
import TestimonialsSection from "@/components/testimonials-section";
import LocationSection from "@/components/location-section";
import WhatsappSection from "@/components/whatsapp-section";
import GallerySection from "@/components/gallery-section";
import Footer from "@/components/footer";
import WhatsappFloat from "@/components/whatsapp-float";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-lime-50">
      <Header />
      <HeroSection />
      <AboutSection />
      <PlantsSection />
      <WhyChooseSection />
      <TestimonialsSection />
      <LocationSection />
      <WhatsappSection />
      <GallerySection />
      <Footer />
      <WhatsappFloat />
    </div>
  );
}
