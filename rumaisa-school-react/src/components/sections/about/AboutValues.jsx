import { aboutValues } from "../../../content/tentangContent.js";

const AboutValues = () => {
  return (
    <section className="mx-auto w-full bg-white px-5 pt-[54px] pb-16 font-['Poppins',ui-sans-serif] sm:px-8 min-[920px]:px-[clamp(40px,7vw,96px)]">
      <div className="text-center">
        <h2 className="m-0 text-[clamp(1.9rem,3vw,2.45rem)] font-extrabold leading-[1.12] tracking-normal text-black">
          Nilai-Nilai Rumaisa School
        </h2>
        <span
          className="mx-auto mt-3 block h-[3px] w-[250px] rounded-full bg-[#8DDEE5] before:block before:h-2 before:w-2 before:translate-y-[-2.5px] before:rotate-45 before:rounded-[2px] before:bg-[#8DDEE5] before:content-['']"
          aria-hidden="true"
        />
      </div>

      <div className="mt-[42px] grid grid-cols-1 gap-7 min-[920px]:grid-cols-3 min-[920px]:gap-16">
        {aboutValues.map((value) => (
          <article
            className={`relative min-h-[147px] rounded-[10px] border border-[#263238] px-7 py-[30px] text-center ${value.bgClass}`}
            key={value.title}
          >
            <svg
              className={`absolute top-4 right-4 h-7 w-7 opacity-80 ${value.textClass}`}
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d={value.svgPath} />
            </svg>
            <h3 className={`mb-3 text-2xl font-extrabold ${value.textClass}`}>{value.title}</h3>
            <p className="mx-auto m-0 max-w-[220px] text-xs font-medium leading-[1.45] text-black">
              {value.copy}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default AboutValues;
