const CtaSection = () => {
  return (
    <section
      className="mx-auto grid w-full justify-items-center gap-[18px] bg-[linear-gradient(135deg,rgba(47,125,246,0.12),rgba(27,183,164,0.12)),#ffffff] px-5 py-[72px] text-center sm:px-8 min-[920px]:px-[clamp(40px,7vw,96px)]"
      id="bergabung"
    >
      <p className="mb-0 text-[0.82rem] font-extrabold uppercase tracking-normal text-[#1bb7a4]">
        Bergabung
      </p>
      <h2 className="m-0 text-[clamp(2.1rem,4vw,3.6rem)] leading-[1.05] tracking-normal text-[#20304a]">
        Mari tumbuh bersama Rumaisa School.
      </h2>
      <a
        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[10px] bg-[#1E88E5] px-[22px] font-bold text-white no-underline shadow-[0_16px_34px_rgba(30,136,229,0.22)]"
        href="#/jadi-anak"
      >
        Yuk, Jadi Adik Rumaisa!
      </a>
    </section>
  );
};

export default CtaSection;
