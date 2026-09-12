import { classInfo, toneClasses } from "../../../content/kelasContent.js";
import Icon from "../../ui/Icon.jsx";

const ClassInfo = () => {
  return (
    <section
      className="mx-auto grid w-full gap-8 border-y border-[#E3EDF7] bg-[#F7FBFF] px-5 py-8 font-['Poppins',ui-sans-serif] sm:px-8 min-[900px]:grid-cols-[1.05fr_0.95fr] min-[920px]:px-[clamp(40px,7vw,96px)] min-[1100px]:gap-12 min-[1100px]:py-10"
      id="informasi-kelas"
    >
      <div className="text-left">
        <p className="m-0 text-sm font-extrabold uppercase tracking-normal text-[#26A69A]">Jadwal Rumaisa School</p>
        <h2 className="mt-2 mb-0 text-3xl font-extrabold text-[#0B1B4D] min-[1100px]:text-4xl">Informasi Kelas</h2>
        <span className="mt-3 mb-6 block h-[3px] w-[120px] rounded-full bg-[#8DDEE5] after:ml-auto after:block after:h-2 after:w-2 after:translate-y-[-2.5px] after:rotate-45 after:rounded-[2px] after:bg-[#8DDEE5] after:content-['']" />

        <div className="grid gap-x-7 gap-y-5 sm:grid-cols-2 min-[1100px]:gap-x-10 min-[1100px]:gap-y-7">
          {classInfo.items.map((item) => {
            const tone = toneClasses[item.tone];

            return (
              <article className="flex gap-3" key={item.title}>
                <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl ${tone.soft} min-[1100px]:h-12 min-[1100px]:w-12`}>
                  <Icon className={`h-6 w-6 ${tone.icon} min-[1100px]:h-7 min-[1100px]:w-7`} src={item.icon} />
                </span>
                <div>
                  <h3 className="m-0 text-sm font-extrabold text-[#1F2430]">{item.title}</h3>
                  <p className={`${item.title === "Hari Belajar" || item.title === "Waktu" ? "text-base min-[1100px]:text-lg" : "text-sm"} mt-1 font-extrabold text-[#0B1B4D]`}>{item.value}</p>
                  {item.helper && (
                    <p className="mt-1 text-xs font-medium text-[#4F5565]">{item.helper}</p>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <div className="relative min-h-[220px] overflow-hidden rounded-[24px] min-[900px]:min-h-[270px]">
        <img
          className="h-full min-h-[220px] w-full object-cover min-[900px]:min-h-[270px]"
          src={classInfo.image}
          alt="Suasana belajar kelas Rumaisa School"
        />
        <div className="absolute right-4 bottom-4 max-w-[250px] rounded-[12px] bg-white/95 p-4 shadow-[0_16px_34px_rgba(20,42,80,0.12)] min-[900px]:right-5 min-[900px]:bottom-5 min-[900px]:p-5">
          <p className="text-sm font-extrabold leading-[1.65] text-[#0B1B4D] min-[1100px]:text-base">{classInfo.quote}</p>
          <span className="mt-4 block h-[3px] w-16 rounded-full bg-[#8DDEE5]" />
        </div>
      </div>
    </section>
  );
};

export default ClassInfo;
