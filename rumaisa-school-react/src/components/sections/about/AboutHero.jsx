import aboutHeroImage from "../../../assets/rs-wa-0032.jpg";

const AboutHero = () => {
  return (
    <section className="relative mx-auto grid w-full items-center gap-12 overflow-hidden bg-white px-5 py-[58px_72px] font-['Poppins',ui-sans-serif] sm:px-8 min-[920px]:min-h-[456px] min-[920px]:grid-cols-[minmax(0,0.82fr)_minmax(430px,0.98fr)] min-[920px]:px-[clamp(40px,7vw,96px)]">
      <div className="relative z-[1] text-left">
        <h1 className="m-0 max-w-[545px] text-[clamp(2.6rem,4.4vw,4.25rem)] font-extrabold leading-[1.22] tracking-normal text-black">
          Mengenal Lebih Dekat Rumaisa
        </h1>
        <span
          className="mt-4 mb-[18px] block h-[3px] w-[min(425px,100%)] rounded-full bg-[#8DDEE5] after:ml-auto after:block after:h-2 after:w-2 after:translate-y-[-2.5px] after:rotate-45 after:rounded-[2px] after:bg-[#8DDEE5] after:content-['']"
          aria-hidden="true"
        />
        <p className="m-0 max-w-[500px] text-base leading-[1.55] text-black/55">
          Rumaisa School adalah lembaga Taman Pendidikan Al-Qur'an (TPA) untuk anak-anak
          muslim Indonesia di Korea sejak 2015, menjadi lembaga terpercaya & bermutu.
        </p>
      </div>
      <div className="h-72 w-full overflow-hidden rounded-l-full bg-[#EAF5FF] shadow-[0_24px_60px_rgba(50,78,118,0.14)] min-[920px]:h-[430px] min-[920px]:w-[calc(100%+80px)]">
        <img
          className="h-full w-full object-cover object-center"
          src={aboutHeroImage}
          alt="Anak-anak Rumaisa School bersama komunitas"
        />
      </div>
    </section>
  );
};

export default AboutHero;
