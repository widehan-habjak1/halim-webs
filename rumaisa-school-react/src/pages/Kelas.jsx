import Footer from "../components/layout/Footer.jsx";
import Navbar from "../components/layout/Navbar.jsx";
import ClassChoices from "../components/sections/classes/ClassChoices.jsx";
import ClassInfo from "../components/sections/classes/ClassInfo.jsx";
import ClassNotice from "../components/sections/classes/ClassNotice.jsx";
import KelasCta from "../components/sections/classes/KelasCta.jsx";
import KelasHero from "../components/sections/classes/KelasHero.jsx";

const Kelas = () => {
  return (
    <main className="min-h-svh overflow-hidden bg-white">
      <Navbar />
      <ClassInfo />
      <KelasHero />
      <ClassChoices />
      <ClassNotice />
      <KelasCta />
      <Footer />
    </main>
  );
};

export default Kelas;
