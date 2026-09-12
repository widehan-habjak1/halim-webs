const IntroSection = () => {
  return (
    <section
      className="mx-auto grid w-full gap-10 border-t border-[#e4edf5] px-5 py-[62px] text-left sm:px-8 min-[920px]:grid-cols-[0.88fr_1.12fr] min-[920px]:gap-14 min-[920px]:px-[clamp(40px,7vw,96px)]"
      id="tentang-rs"
    >
      <div>
        <p className="mb-3.5 text-[0.82rem] font-extrabold uppercase tracking-normal text-[#1bb7a4]">
          Tentang Rumaisa
        </p>
        <h2 className="m-0 text-[clamp(2.1rem,4vw,3.6rem)] leading-[1.05] tracking-normal text-[#20304a]">
          Rumaisa bukan hanya ruang kelas.
        </h2>
      </div>
      <p className="text-[1.05rem] leading-[1.8] text-[#667085]">
        Kami ingin membantu anak-anak Muslim Indonesia di Korea merasa dekat dengan Islam,
        punya teman belajar, dan bertumbuh bersama komunitas yang peduli.
      </p>
    </section>
  );
};

export default IntroSection;
