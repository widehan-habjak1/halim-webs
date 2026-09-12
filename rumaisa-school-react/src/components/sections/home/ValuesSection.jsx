import { values } from "../../../content/berandaContent.js";
import rumaisaIcon from "../../../assets/rs_logo.png";

const ValuesSection = () => {
  return (
    <section className="mx-auto grid w-full grid-cols-1 gap-[18px] px-5 py-[28px_78px] sm:px-8 min-[920px]:grid-cols-3 min-[920px]:px-[clamp(40px,7vw,96px)]">
      {values.map((value) => (
        <article
          className="min-h-[220px] rounded-[18px] border border-[#e4edf5] bg-white p-7 text-left"
          key={value.title}
        >
          <img className="mb-5 h-10 w-10 object-contain" src={rumaisaIcon} alt="" aria-hidden="true" />
          <h3 className="mb-2.5 text-xl font-bold text-[#20304a]">{value.title}</h3>
          <p className="m-0 leading-[1.65] text-[#667085]">{value.copy}</p>
        </article>
      ))}
    </section>
  );
};

export default ValuesSection;
