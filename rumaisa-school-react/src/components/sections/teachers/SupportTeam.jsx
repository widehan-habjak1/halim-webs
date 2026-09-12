import { supportTeam, toneClasses } from "../../../content/pengajarContent.js";
import Icon from "../../ui/Icon.jsx";
import SectionTitle from "./SectionTitle.jsx";

const SupportTeam = () => {
  return (
    <section className="mx-auto w-full px-5 py-6 font-['Poppins',ui-sans-serif] sm:px-8 min-[920px]:px-[clamp(40px,7vw,96px)]">
      <SectionTitle
        title="Tim Pendukung"
        copy="Selain pengajar, ada tim hebat di balik perjalanan belajar di Rumaisa."
      />

      <div className="mt-8 grid gap-5 min-[720px]:grid-cols-2 min-[1060px]:grid-cols-4">
        {supportTeam.map((member) => {
          const tone = toneClasses[member.tone];

          return (
            <article
              className="rounded-[10px] border border-[#E6EDF4] bg-white p-6 shadow-[0_16px_32px_rgba(11,27,77,0.055)]"
              key={member.name}
            >
              <div className="flex items-start gap-4">
                <img
                  className="h-20 w-20 rounded-full bg-[#EEF2F6] object-cover object-center"
                  src={member.image}
                  alt={member.name}
                />
                <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-full ${tone.soft}`}>
                  <Icon className={`h-6 w-6 ${tone.icon}`} src={member.icon} />
                </span>
              </div>
              <h3 className="mt-5 mb-1 text-base font-extrabold text-[#0B1B4D]">{member.name}</h3>
              <p className="m-0 text-xs font-extrabold text-[#2D3142]">{member.role}</p>
              <p className="mt-3 mb-0 text-sm font-medium leading-[1.65] text-[#596273]">{member.copy}</p>
            </article>
          );
        })}
      </div>
    </section>
  );
};

export default SupportTeam;
