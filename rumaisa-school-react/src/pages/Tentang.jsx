import Footer from "../components/layout/Footer.jsx";
import Navbar from "../components/layout/Navbar.jsx";
import AboutHero from "../components/sections/about/AboutHero.jsx";
import AboutIntro from "../components/sections/about/AboutIntro.jsx";
import AboutTimeline from "../components/sections/about/AboutTimeline.jsx";
import AboutValues from "../components/sections/about/AboutValues.jsx";
import AboutCommunity from "../components/sections/about/AboutCommunity.jsx";

const Tentang = () => {
  return (
    <main className="min-h-svh overflow-hidden">
      <Navbar />
      <AboutHero />
      <AboutIntro />
      <AboutTimeline />
      <AboutValues />
      <AboutCommunity />
      <Footer />
    </main>
  );
};

export default Tentang;
