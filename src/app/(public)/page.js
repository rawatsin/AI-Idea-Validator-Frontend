import CTA from "@/components/landing/CTA";
import Features from "@/components/landing/Features";
import Footer from "@/components/landing/Footer";
import HeroSection from "@/components/landing/HeroSection";
import HowItWorks from "@/components/landing/HowItWorks";

export default function Home() {
  return (
    <div>
      <HeroSection></HeroSection>
      <Features/>
      <HowItWorks/>
      <CTA/>
      <Footer/>
    </div>
  );
}
