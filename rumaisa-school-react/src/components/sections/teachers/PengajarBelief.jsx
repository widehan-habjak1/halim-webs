import { pengajarBelief } from "../../../content/pengajarContent.js";
import Icon from "../../ui/Icon.jsx";

const PengajarBelief = () => {
  return (
    <section className="mx-auto w-full px-5 py-8 font-['Poppins',ui-sans-serif] sm:px-8 min-[920px]:px-[clamp(40px,7vw,96px)]">
      <div className="grid items-center gap-7 overflow-hidden rounded-[10px] bg-[#F3FAFF] px-8 py-6 min-[820px]:grid-cols-[0.72fr_0.55fr]">
        <div className="flex items-start gap-5">
          <span className="grid h-16 w-16 shrink-0 place-items-center rounded-3xl bg-white shadow-[0_12px_30px_rgba(11,27,77,0.06)]">
            <Icon className="h-10 w-10 bg-[#0B1B4D]" src={pengajarBelief.icon} />
          </span>
          <p className="m-0 max-w-[680px] text-base font-semibold leading-[1.8] text-[#25304F]">
            {pengajarBelief.copy}
          </p>
        </div>
        <img
          className="h-[180px] w-full rounded-[10px] object-cover object-center shadow-[0_12px_30px_rgba(11,27,77,0.08)]"
          src={pengajarBelief.image}
          alt="Suasana belajar Rumaisa bersama pengajar"
        />
      </div>
    </section>
  );
};

export default PengajarBelief;
