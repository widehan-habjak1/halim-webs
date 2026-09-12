import { timelineItems } from "../../../content/tentangContent.js";

const AboutTimeline = () => {
  return (
    <section className="mx-auto w-full bg-white px-5 py-[54px_74px] font-['Poppins',ui-sans-serif] sm:px-8 min-[920px]:px-[clamp(40px,7vw,96px)]">
      <div className="text-center">
        <h2 className="m-0 text-[clamp(1.9rem,3vw,2.45rem)] font-extrabold leading-[1.12] tracking-normal text-black">
          Perjalanan Rumaisa School
        </h2>
        <span
          className="mx-auto mt-3 block h-[3px] w-[250px] rounded-full bg-[#8DDEE5] before:block before:h-2 before:w-2 before:translate-y-[-2.5px] before:rotate-45 before:rounded-[2px] before:bg-[#8DDEE5] before:content-['']"
          aria-hidden="true"
        />
      </div>

      <div className="mt-10 grid grid-cols-1 gap-9 min-[920px]:grid-cols-5 min-[920px]:gap-8">
        {timelineItems.map((item) => (
          <article className="grid justify-items-center gap-2.5 text-center" key={item.year}>
            <p className={`m-0 min-h-8 text-xs font-extrabold leading-tight ${item.textClass}`}>{item.year}</p>
            <span className={`h-5 w-[3px] rounded-full ${item.dotClass}`} aria-hidden="true" />
            <span
              className={`grid h-[69px] w-[69px] place-items-center rounded-full shadow-[0_5px_8px_rgba(0,0,0,0.22)] ${item.dotClass}`}
              aria-hidden="true"
            >
              <item.icon className="h-8 w-8 text-white" size={32} />
            </span>
            <p className="m-0 max-w-[190px] text-[11px] font-medium leading-[1.32] text-[#253758]">
              <strong>{item.title}</strong> {item.copy}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default AboutTimeline;
