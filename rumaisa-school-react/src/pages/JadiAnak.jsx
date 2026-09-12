import Footer from "../components/layout/Footer.jsx";
import Navbar from "../components/layout/Navbar.jsx";
import ClassPicker from "../components/sections/join/ClassPicker.jsx";
import JoinHero from "../components/sections/join/JoinHero.jsx";
import JoinReasons from "../components/sections/join/JoinReasons.jsx";
import RegistrationFlow from "../components/sections/join/RegistrationFlow.jsx";

const JadiAnak = () => {
  return (
    <main className="min-h-svh overflow-hidden bg-white">
      <Navbar />
      <JoinHero />
      <JoinReasons />
      <ClassPicker />
      <RegistrationFlow />
      <Footer />
    </main>
  );
};

export default JadiAnak;
