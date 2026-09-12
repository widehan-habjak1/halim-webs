import { pengajarHero, pengajarStats, toneClasses } from "../../../content/pengajarContent.js";
import Icon from "../../ui/Icon.jsx";

const PengajarHero = () => {
  return (
    <section className="relative mx-auto w-full bg-white px-5 pt-8 pb-14 font-['Poppins',ui-sans-serif] sm:px-8 min-[920px]:px-[clamp(40px,7vw,96px)]">
      <div className="grid items-center gap-10 min-[960px]:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="mb-4 text-base font-extrabold uppercase tracking-normal text-[#26A69A]">
            {pengajarHero.eyebrow}
          </p>
          <h1 className="m-0 max-w-[600px] text-[clamp(2.35rem,4vw,3.95rem)] font-extrabold leading-[1.18] tracking-normal text-[#0B1B4D]">
            {pengajarHero.title}
          </h1>
          <span className="mt-5 mb-7 block h-[3px] w-[170px] rounded-full bg-[#8DDEE5] after:ml-[68px] after:block after:h-2.5 after:w-2.5 after:translate-y-[-3px] after:rotate-45 after:rounded-[2px] after:bg-[#8DDEE5] after:content-['']" />
          <p className="max-w-[590px] text-base leading-[1.85] text-[#4F5565]">{pengajarHero.copy}</p>
        </div>

        <div className="relative min-h-[310px]">
          <span className="absolute -right-2 bottom-10 h-20 w-20 rounded-full bg-[#26A69A]/25" />
          <span className="absolute right-4 -bottom-7 h-11 w-11 rounded-full bg-[#FFD76D]/55" />
          <img
            className="relative h-[320px] w-full rounded-[120px_0_120px_0] object-cover object-center shadow-[0_18px_42px_rgba(30,50,90,0.1)] min-[960px]:h-[380px]"
            src={pengajarHero.image}
            alt="Pengajar Rumaisa mendampingi anak-anak belajar Al-Qur'an"
          />
        </div>
      </div>

      <div className="mt-9 grid gap-4 min-[720px]:grid-cols-3">
        {pengajarStats.map((stat) => {
          const tone = toneClasses[stat.tone];

          return (
            <article
              className="flex items-center gap-4 rounded-[10px] border border-[#EEF2F6] bg-white px-5 py-4 shadow-[0_14px_34px_rgba(11,27,77,0.06)]"
              key={stat.title}
            >
              <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl ${tone.soft}`}>
                <Icon className={`h-7 w-7 ${tone.icon}`} src={stat.icon} />
              </span>
              <div>
                <strong className={`block text-3xl font-extrabold leading-none ${tone.text}`}>
                  {stat.value}
                </strong>
                <span className="mt-1 block text-sm font-extrabold text-[#0B1B4D]">{stat.title}</span>
                <span className="text-xs font-semibold text-[#596273]">{stat.copy}</span>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};

export default PengajarHero;
