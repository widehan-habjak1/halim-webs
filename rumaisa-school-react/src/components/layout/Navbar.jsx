import { useEffect, useState } from "react";
import logo from "../../assets/rs_logo.png";
import { navItems } from "../../content/berandaContent.js";
import { getStoredStudent, subscribeAuthChanges } from "../../utils/authStorage.js";
import { getStudentPhoto } from "../../utils/studentPhoto.js";
import ArrowIcon from "../ui/ArrowIcon.jsx";
import Icon from "../ui/Icon.jsx";

const navbarSurfaceClasses = {
  white: "bg-white/90",
  blue: "bg-[#EAF5FF]/90",
};

const PeopleIcon = () => (
  <svg aria-hidden="true" className="h-4 w-4 shrink-0" fill="currentColor" viewBox="0 0 24 24">
    <path d="M2 22C2 17.5817 5.58172 14 10 14C14.4183 14 18 17.5817 18 22H16C16 18.6863 13.3137 16 10 16C6.68629 16 4 18.6863 4 22H2ZM10 13C6.685 13 4 10.315 4 7C4 3.685 6.685 1 10 1C13.315 1 16 3.685 16 7C16 10.315 13.315 13 10 13ZM10 11C12.21 11 14 9.21 14 7C14 4.79 12.21 3 10 3C7.79 3 6 4.79 6 7C6 9.21 7.79 11 10 11ZM18.2837 14.7028C21.0644 15.9561 23 18.752 23 22H21C21 19.564 19.5483 17.4671 17.4628 16.5271L18.2837 14.7028ZM17.5962 3.41321C19.5944 4.23703 21 6.20361 21 8.5C21 11.3702 18.8042 13.7252 16 13.9776V11.9646C17.6967 11.7222 19 10.264 19 8.5C19 7.11935 18.2016 5.92603 17.041 5.35635L17.5962 3.41321Z" />
  </svg>
);

const Navbar = ({ surface = "white" }) => {
  const surfaceClass = navbarSurfaceClasses[surface] ?? navbarSurfaceClasses.white;
  const [currentPath, setCurrentPath] = useState(window.location.hash || "#/");
  const [student, setStudent] = useState(getStoredStudent);

  useEffect(() => {
    const handleHashChange = () => setCurrentPath(window.location.hash || "#/");

    window.addEventListener("hashchange", handleHashChange);

    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  useEffect(() => subscribeAuthChanges(setStudent), []);

  return (
    <header
      className={`sticky top-0 z-20 mx-auto grid w-full grid-cols-[auto_auto] items-start justify-between gap-6 px-5 py-5 font-['Poppins',ui-sans-serif] backdrop-blur-[18px] sm:px-8 min-[920px]:grid-cols-[auto_minmax(0,1fr)_auto] min-[920px]:items-center min-[920px]:px-[clamp(40px,7vw,96px)] ${surfaceClass}`}
      aria-label="Navigasi utama"
    >
      <a
        className="flex items-center gap-2.5 whitespace-nowrap font-extrabold text-[#0B1B4D] no-underline"
        href="#/"
        aria-label="Rumaisa School beranda"
      >
        <img className="h-[58px] w-[58px] object-contain" src={logo} alt="Rumaisa School" />
      </a>

      <nav className="order-3 col-span-2 flex w-full gap-3 overflow-x-auto pb-1 min-[920px]:order-none min-[920px]:col-span-1 min-[920px]:justify-center min-[920px]:gap-[clamp(18px,2vw,32px)]">
        {navItems.map((item) => (
          <a
            className={`group relative inline-flex items-center gap-1.5 whitespace-nowrap pb-2 text-[15px] font-semibold no-underline transition ${
              currentPath === item.href
                ? "text-[#1E88E5]"
                : "text-[#161616] hover:text-[#1E88E5]"
            }`}
            key={item.label}
            href={item.href}
          >
            {item.icon && (
              <Icon
                className={`hidden h-4 w-4 sm:inline-block ${
                  currentPath === item.href
                    ? "bg-[#1E88E5]"
                    : "bg-[#26A69A] group-hover:bg-[#1E88E5]"
                }`}
                src={item.icon}
              />
            )}
            {item.label}
            {currentPath === item.href && (
              <span className="absolute right-0 bottom-0 left-0 h-[3px] rounded-full bg-[#1E88E5]" />
            )}
          </a>
        ))}
      </nav>

      {student ? (
        <a
          className="inline-flex items-center gap-3 justify-self-end rounded-[10px] bg-white/85 px-3 py-2 text-[14px] font-extrabold text-[#0B1B4D] no-underline shadow-[0_14px_28px_rgba(11,27,77,0.08)] transition hover:bg-white"
          href="#/my-page"
          aria-label="Buka My Page siswa"
        >
          <img
            className="h-9 w-9 rounded-full border-2 border-[#EAF5FF] object-cover object-center"
            src={getStudentPhoto(student)}
            alt={student.nickname || student.name || "Siswa Rumaisa"}
          />
          <span className="hidden sm:inline">{student.nickname || student.name || "My Page"}</span>
        </a>
      ) : (
        <a
          className="inline-flex items-center gap-2 justify-self-end rounded-[10px] bg-[#1E88E5] px-5 py-3 text-[15px] font-bold text-white no-underline shadow-[0_14px_28px_rgba(30,136,229,0.22)] transition hover:bg-[#176fbd]"
          href="#/auth"
        >
          <PeopleIcon />
          Login
          <ArrowIcon />
        </a>
      )}
    </header>
  );
};

export default Navbar;
