import { kelasBenefits, kelasHero, toneClasses } from "../../../content/kelasContent.js";
import Icon from "../../ui/Icon.jsx";

const KelasHero = () => {
  return (
    <section className="relative mx-auto w-full overflow-hidden bg-white px-5 pt-8 pb-12 font-['Poppins',ui-sans-serif] sm:px-8 min-[920px]:px-[clamp(40px,7vw,96px)]">
      <div className="grid items-center gap-9 min-[920px]:grid-cols-[0.95fr_1.05fr]">
        <div className="text-left">
          <p className="mb-4 text-base font-bold uppercase tracking-normal text-[#26A69A]">
            {kelasHero.eyebrow}
          </p>
          <h1 className="m-0 max-w-[620px] text-[clamp(2.35rem,4vw,3.75rem)] font-extrabold leading-[1.18] tracking-normal text-[#0B1B4D]">
            {kelasHero.title}
          </h1>
          <span className="mt-5 mb-7 block h-[3px] w-[180px] rounded-full bg-[#8DDEE5] after:ml-auto after:block after:h-2.5 after:w-2.5 after:translate-y-[-3px] after:rotate-45 after:rounded-[2px] after:bg-[#8DDEE5] after:content-['']" />
          <p className="max-w-[560px] text-lg leading-[1.75] text-[#4F5565]">{kelasHero.copy}</p>
        </div>

        <div className="relative">
          <img
            className="h-[320px] w-full rounded-[42px_0_0_42px] object-cover object-center shadow-[0_20px_42px_rgba(30,50,90,0.1)] min-[920px]:h-[380px]"
            src={kelasHero.image}
            alt="Anak-anak Rumaisa belajar Al-Qur'an"
          />
          <span className="absolute -right-8 bottom-16 h-16 w-16 rounded-full bg-[#F48FB1]/50" />
          <span className="absolute -bottom-6 left-10 h-12 w-12 rounded-full bg-[#26A69A]/25" />
        </div>
      </div>

      <div className="mt-12 grid gap-5 min-[800px]:grid-cols-4">
        {kelasBenefits.map((benefit) => {
          const tone = toneClasses[benefit.tone];

          return (
            <article className="flex items-center gap-4" key={benefit.title}>
              <span className={`grid h-16 w-16 shrink-0 place-items-center rounded-3xl ${tone.soft}`}>
                <Icon className={`h-9 w-9 ${tone.icon}`} src={benefit.icon} />
              </span>
              <div>
                <h2 className={`m-0 text-base font-extrabold leading-snug ${tone.text}`}>
                  {benefit.title}
                </h2>
                <p className="mt-1 text-sm font-medium leading-[1.55] text-[#2D3142]">{benefit.copy}</p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};

export default KelasHero;
