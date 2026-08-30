import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/home/Hero";
import QuickActions from "@/components/home/QuickActions";
import HowItWorks from "@/components/home/HowItWorks";
import AboutUs from "@/components/home/AboutUs";
import ProcurementTimeline from "@/components/home/ProcurementTimeline";
import Benefits from "@/components/home/Benefits";
import CTASection from "@/components/home/CTASection";

export default function LandingPage() {
  return (
    <>
      <Navbar />
      <main id="help">
        <Hero />
        <QuickActions />
        <HowItWorks />
        <AboutUs />
        <ProcurementTimeline />
        <Benefits />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
