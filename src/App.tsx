import { useEffect, useState } from "react";
import HeroSection from "./components/HeroSection";
import Timeline from "./components/Timeline";
import EventGuidelines from "./components/EventGuidelines";
import Sponsors from "./components/Sponsors";
import Footer from "./components/Footer";
import RegistrationModal from "./components/RegistrationModal";
import Navigation from "./components/Navigation";

function App() {
  const [isRegistrationOpen, setIsRegistrationOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-chinese-black text-white overflow-x-hidden">
      <Navigation onRegisterClick={() => setIsRegistrationOpen(true)} />

      <main>
        <HeroSection
          onRegisterClick={() => setIsRegistrationOpen(true)}
          scrollY={scrollY}
        />
        <Timeline />
        <EventGuidelines />
        <Sponsors />
      </main>

      <Footer />

      <RegistrationModal
        isOpen={isRegistrationOpen}
        onClose={() => setIsRegistrationOpen(false)}
      />
    </div>
  );
}

export default App;
