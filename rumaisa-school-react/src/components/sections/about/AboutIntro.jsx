import { aboutFacts } from "../../../content/tentangContent.js";
import Icon from "../../ui/Icon.jsx";

const AboutIntro = () => {
  return (
    <section className="mx-auto grid w-full items-center gap-9 bg-white px-5 py-[42px_76px] font-['Poppins',ui-sans-serif] sm:px-8 min-[920px]:grid-cols-[minmax(280px,0.72fr)_minmax(0,1.28fr)] min-[920px]:gap-[86px] min-[920px]:px-[clamp(40px,7vw,96px)]">
      <div className="text-left">
        <h2 className="m-0 text-[clamp(1.95rem,3vw,2.55rem)] font-extrabold leading-[1.15] tracking-normal text-black">
          Apa itu Rumaisa School?
        </h2>
        <span
          className="mt-3 mb-5 block h-[3px] w-[150px] rounded-full bg-[#8DDEE5] after:ml-auto after:block after:h-2 after:w-2 after:translate-y-[-2.5px] after:rotate-45 after:rounded-[2px] after:bg-[#8DDEE5] after:content-['']"
          aria-hidden="true"
        />
        <p className="m-0 max-w-[390px] text-[13px] font-medium leading-[1.35] text-black">
          <strong>Rumaisa School</strong> hadir untuk menanamkan cinta Al-Qur'an, membentuk
          akhlak (karakter) islami, dan membangun generasi muslim yang berilmu, berakhlak,
          dan bermanfaat untuk anak-anak muslim Indonesia di Korea.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 min-[920px]:grid-cols-3">
        {aboutFacts.map((fact) => (
          <article
            className={`grid min-h-[180px] justify-items-center content-center gap-3 px-5 py-6 text-center ${fact.bgClass}`}
            key={fact.title}
          >
            <Icon className={`h-8 w-8 ${fact.iconBgClass}`} src={fact.icon} />
            <h3 className={`m-0 text-2xl font-extrabold ${fact.textClass}`}>{fact.title}</h3>
            <p className="m-0 max-w-[150px] text-xs font-medium leading-[1.45] text-black">
              {fact.copy}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default AboutIntro;
