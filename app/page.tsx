import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/hero/HeroSection";
import About from "@/components/sections/About";
import ActivityFeed from "@/components/realtime/ActivityFeed";
import ActiveSections from "@/components/realtime/ActiveSections";
import CursorLayer from "@/components/realtime/CursorLayer";
import ReactionsPanel from "@/components/realtime/ReactionsPanel";
import CTA from "@/components/sections/CTA";
import Features from "@/components/sections/Features";
import Testimonials from "@/components/sections/Testimonials";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-transparent pb-28 text-white sm:pb-32">
      <Navbar />
      <CursorLayer />
      <HeroSection />
      <About />
      <ActivityFeed />
      <ActiveSections />
      <ReactionsPanel />
      <Features />
      <Testimonials />
      <CTA />
      <Contact />
      <Footer />
    </main>
  );
}