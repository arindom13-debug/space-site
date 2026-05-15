import StarField from "@/components/StarField";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import MoonOrbitSection from "@/components/MoonOrbitSection";
import SolarSystemSection from "@/components/SolarSystemSection";
import FrameSection from "@/components/FrameSection";
import DeepSpaceSection from "@/components/DeepSpaceSection";
import GoldNebulaSection from "@/components/GoldNebulaSection";
import ClosingSection from "@/components/ClosingSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative">
      {/* Fixed cosmic backdrop */}
      <StarField />

      <Navbar />

      {/* 1 — Hero Earth */}
      <HeroSection />

      {/* 2 — Moon orbit */}
      <MoonOrbitSection />

      {/* 3 — Solar system */}
      <SolarSystemSection />

      {/* 4 — Spacecraft window */}
      <FrameSection />

      {/* 5 — Deep field */}
      <DeepSpaceSection />

      {/* 6 — Gold nebula */}
      <GoldNebulaSection />

      {/* 7 — Onward */}
      <ClosingSection />

      <Footer />
    </main>
  );
}
