import Footer from "../components/layout/Footer.jsx";
import Navbar from "../components/layout/Navbar.jsx";
import MyPageShell from "../components/sections/my-page/MyPageShell.jsx";
import ClassReminder from "../components/ui/ClassReminder.jsx";

const MyPage = () => {
  return (
    <main className="min-h-svh overflow-hidden bg-[#EAF5FF]">
      <Navbar surface="blue" />
      <div className="px-5 pt-4 sm:px-8 min-[920px]:px-[clamp(40px,7vw,96px)]">
        <ClassReminder />
      </div>
      <MyPageShell />
      <Footer />
    </main>
  );
};

export default MyPage;
