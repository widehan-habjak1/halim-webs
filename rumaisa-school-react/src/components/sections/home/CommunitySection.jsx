import communityImage from "../../../assets/rs-img-8303.jpg";

const CommunitySection = () => {
  return (
    <section
      className="mx-auto grid w-full items-center gap-11 border-t border-[#e4edf5] px-5 py-[78px] text-left sm:px-8 min-[920px]:grid-cols-[0.95fr_1.05fr] min-[920px]:px-[clamp(40px,7vw,96px)]"
      id="pengajar"
    >
      <img
        className="aspect-[4/3] w-full rounded-[28px] object-cover shadow-[0_24px_60px_rgba(50,78,118,0.16)]"
        src={communityImage}
        alt="Komunitas Rumaisa School"
      />
      <div>
        <p className="mb-3.5 text-[0.82rem] font-extrabold uppercase tracking-normal text-[#1bb7a4]">
          Pengajar Rumaisa School
        </p>
        <h2 className="m-0 text-[clamp(2.1rem,4vw,3.6rem)] leading-[1.05] tracking-normal text-[#20304a]">
          Belajar bersama orang-orang yang dekat dan peduli.
        </h2>
        <p className="mt-[22px] text-[1.05rem] leading-[1.8] text-[#667085]">
          Rumaisa School mengajar adik-adik muslim indonesia dengan para ustadzah-ustadzah yang berkualitas, ramah dan peduli tumbuh bersama.
        </p>
      </div>
    </section>
  );
};

export default CommunitySection;
