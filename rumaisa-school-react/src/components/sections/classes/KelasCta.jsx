import { kelasCta } from "../../../content/kelasContent.js";
import ArrowIcon from "../../ui/ArrowIcon.jsx";
import Icon from "../../ui/Icon.jsx";
import contactIcon from "../../../assets/Contact.PNG";

const KelasCta = () => {
  return (
    <section className="mx-auto mt-6 grid w-full overflow-hidden bg-[#EAF5FF] font-['Poppins',ui-sans-serif] min-[860px]:grid-cols-[0.35fr_0.43fr_0.22fr]">
      <img
        className="h-full min-h-[190px] w-full object-cover object-left-bottom"
        src={kelasCta.image}
        alt=""
        aria-hidden="true"
      />
      <div className="p-7 min-[860px]:py-10">
        <h2 className="m-0 text-[clamp(1.65rem,3vw,2.25rem)] font-extrabold leading-[1.25] text-[#0B1B4D]">
          {kelasCta.title}
        </h2>
        <p className="mt-5 max-w-[460px] text-base font-medium leading-[1.65] text-[#4F5565]">
          {kelasCta.copy}
        </p>
      </div>
      <div className="grid content-center gap-3 p-7">
        <a
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[10px] bg-[#1E88E5] px-6 text-sm font-bold text-white no-underline"
          href="#/jadi-anak"
        >
          Daftar Sekarang
          <ArrowIcon />
        </a>
      </div>
    </section>
  );
};

export default KelasCta;
