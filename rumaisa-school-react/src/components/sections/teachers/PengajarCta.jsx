import { pengajarCta } from "../../../content/pengajarContent.js";
import ArrowIcon from "../../ui/ArrowIcon.jsx";
import Icon from "../../ui/Icon.jsx";

const PengajarCta = () => {
  return (
    <section className="mx-auto w-full px-5 py-8 font-['Poppins',ui-sans-serif] sm:px-8 min-[920px]:px-[clamp(40px,7vw,96px)]" id="bergabung">
      <div className="grid items-center gap-7 overflow-hidden rounded-[10px] bg-[#EAF5FF] px-7 py-7 min-[840px]:grid-cols-[0.42fr_1fr_0.42fr]">
        <img
          className="h-[180px] w-full rounded-[10px] object-cover object-center"
          src={pengajarCta.image}
          alt="Anak-anak Rumaisa"
        />
        <div>
          <h2 className="m-0 max-w-[600px] text-[clamp(1.45rem,2.4vw,2.2rem)] font-extrabold leading-tight text-[#0B1B4D]">
            {pengajarCta.title}
          </h2>
          <p className="mt-4 mb-0 max-w-[560px] text-base font-medium leading-[1.75] text-[#4F5565]">
            {pengajarCta.copy}
          </p>
        </div>
        <div className="grid gap-3">
          <a
            className="inline-flex items-center justify-center gap-2 rounded-[9px] bg-[#1E88E5] px-5 py-3 text-sm font-extrabold text-white no-underline shadow-[0_14px_28px_rgba(30,136,229,0.2)] hover:bg-[#176fbd]"
            href="#/kelas"
          >
            {pengajarCta.primaryLabel}
            <ArrowIcon />
          </a>
          <a
            className="inline-flex items-center justify-center gap-2 rounded-[9px] border-2 border-[#1E88E5] bg-white px-5 py-3 text-sm font-extrabold text-[#1E88E5] no-underline hover:bg-[#F5F7FA]"
            href="#kontak"
          >
            <Icon className="h-5 w-5 bg-[#1E88E5]" src={pengajarCta.contactIcon} />
            {pengajarCta.secondaryLabel}
          </a>
        </div>
      </div>
    </section>
  );
};

export default PengajarCta;
