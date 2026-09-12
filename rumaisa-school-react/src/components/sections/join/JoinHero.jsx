import { jadiAnakHero } from "../../../content/jadiAnakContent.js";

const JoinHero = () => {
  return (
    <section className="relative mx-auto grid w-full items-center gap-8 px-5 pt-8 pb-5 font-['Poppins',ui-sans-serif] sm:px-8 min-[860px]:grid-cols-[0.82fr_1fr] min-[920px]:px-[clamp(40px,7vw,96px)]">
      <div>
        <p className="mb-4 text-base font-extrabold uppercase tracking-normal text-[#26A69A]">
          {jadiAnakHero.eyebrow}
        </p>
        <h1 className="m-0 max-w-[560px] text-[clamp(2.35rem,4vw,3.55rem)] font-extrabold leading-[1.18] tracking-normal text-[#0B1B4D]">
          {jadiAnakHero.title}
        </h1>
        <p className="mt-5 max-w-[520px] text-lg font-medium leading-[1.7] text-[#4F5565]">
          {jadiAnakHero.copy}
        </p>
        <span className="mt-5 block h-[3px] w-[170px] rounded-full bg-[#8DDEE5] after:ml-[70px] after:block after:h-2.5 after:w-2.5 after:translate-y-[-3px] after:rotate-45 after:rounded-[2px] after:bg-[#8DDEE5] after:content-['']" />
      </div>

      <div className="relative min-h-[260px] overflow-hidden rounded-[10px] bg-[#F3FAFF]">
        <img
          className="h-[320px] w-full object-cover object-center min-[860px]:h-[360px]"
          src={jadiAnakHero.image}
          alt="Anak-anak Rumaisa School"
        />
      </div>
    </section>
  );
};

export default JoinHero;
