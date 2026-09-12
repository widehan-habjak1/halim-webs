import Footer from "../components/layout/Footer.jsx";
import Navbar from "../components/layout/Navbar.jsx";
import ClassesSection from "../components/sections/home/ClassesSection.jsx";
import CommunitySection from "../components/sections/home/CommunitySection.jsx";
import CtaSection from "../components/sections/home/CtaSection.jsx";
import HeroSection from "../components/sections/home/HeroSection.jsx";
import IntroSection from "../components/sections/home/IntroSection.jsx";
import ValuesSection from "../components/sections/home/ValuesSection.jsx";
import ClassReminder from "../components/ui/ClassReminder.jsx";

const Beranda = () => {
  return (
    <main className="min-h-svh overflow-hidden">
      <Navbar />
      <HeroSection />
      <IntroSection />
      <ValuesSection />
      <ClassesSection />
      <CommunitySection />
      <CtaSection />
      <Footer />
      <ClassReminder floating />
    </main>
  );
};

export default Beranda;
