import Footer from "../components/layout/Footer.jsx";
import Navbar from "../components/layout/Navbar.jsx";
import PengajarBelief from "../components/sections/teachers/PengajarBelief.jsx";
import PengajarCta from "../components/sections/teachers/PengajarCta.jsx";
import PengajarHero from "../components/sections/teachers/PengajarHero.jsx";
import TeacherDirectory from "../components/sections/teachers/TeacherDirectory.jsx";

const Pengajar = () => {
  return (
    <main className="min-h-svh overflow-hidden bg-white">
      <Navbar />
      <PengajarHero />
      <TeacherDirectory />
      <PengajarBelief />
      <PengajarCta />
      <Footer />
    </main>
  );
};

export default Pengajar;
