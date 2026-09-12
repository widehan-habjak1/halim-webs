import backpackElement from "../../../assets/rs-element-backpack.png";
import dropDownIcon from "../../../assets/Drop down.png";
import greenBookElement from "../../../assets/rs-element-book-green.png";
import masjidElement from "../../../assets/rs-element-masjid.png";
import pinkBookElement from "../../../assets/rs-element-book-pink.png";
import ArrowIcon from "../../ui/ArrowIcon.jsx";
import Icon from "../../ui/Icon.jsx";

const HeroSection = () => {
  return (
    <section
      className="relative w-full overflow-hidden bg-white px-5 py-12 sm:px-8 min-[920px]:px-[clamp(40px,7vw,96px)] min-[920px]:py-[72px_92px]"
      id="beranda"
    >
      <div className="relative isolate min-h-[560px] overflow-hidden rounded-[28px] border border-[#E5EEF8] bg-[radial-gradient(circle_at_center,rgba(141,222,229,0.16),transparent_34%),linear-gradient(180deg,#FFFFFF_0%,#F8FCFF_100%)] px-5 py-16 shadow-[0_24px_70px_rgba(11,27,77,0.08)] sm:px-8 min-[920px]:min-h-[650px] min-[920px]:py-24">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(#DCEAF7_1px,transparent_1.4px)] [background-size:18px_18px] opacity-55" />
        <img
          className="pointer-events-none absolute -left-16 top-12 -z-10 w-[150px] rotate-[-13deg] opacity-90 drop-shadow-[0_24px_34px_rgba(11,27,77,0.13)] sm:left-3 sm:w-[180px] min-[920px]:left-[7%] min-[920px]:top-[9%] min-[920px]:w-[220px]"
          src={greenBookElement}
          alt=""
          aria-hidden="true"
        />
        <img
          className="pointer-events-none absolute -right-16 top-20 -z-10 w-[170px] rotate-[10deg] opacity-90 drop-shadow-[0_24px_34px_rgba(11,27,77,0.13)] sm:right-2 sm:w-[200px] min-[920px]:right-[7%] min-[920px]:top-[8%] min-[920px]:w-[250px]"
          src={pinkBookElement}
          alt=""
          aria-hidden="true"
        />
        <img
          className="pointer-events-none absolute -bottom-12 left-0 -z-10 w-[180px] rotate-[7deg] opacity-90 drop-shadow-[0_24px_34px_rgba(11,27,77,0.15)] sm:left-8 sm:w-[220px] min-[920px]:bottom-[-6%] min-[920px]:left-[10%] min-[920px]:w-[300px]"
          src={backpackElement}
          alt=""
          aria-hidden="true"
        />
        <img
          className="pointer-events-none absolute -right-16 -bottom-10 -z-10 w-[190px] opacity-90 drop-shadow-[0_24px_34px_rgba(11,27,77,0.14)] sm:right-6 sm:w-[230px] min-[920px]:right-[10%] min-[920px]:bottom-[-5%] min-[920px]:w-[330px]"
          src={masjidElement}
          alt=""
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto flex max-w-[800px] flex-col items-center text-center">
          <p className="mb-4 text-base font-bold uppercase tracking-normal text-[#0d50eb]">
            Rumaisa School
          </p>
          <h1 className="m-0 text-[clamp(2.35rem,6.8vw,5.8rem)] font-extrabold leading-[1.05] tracking-normal text-[#20304a]">
            TPA Indonesia di Korea
            <span className="mx-auto mt-3 block max-w-[680px] text-[clamp(2.05rem,4.9vw,4.15rem)] leading-[1.04] text-[#1e88e5]">
              Belajar Al-Qur'an Bersama
            </span>
          </h1>
          <span className="mx-auto mt-6 mb-7 block h-[3px] w-[180px] rounded-full bg-[#8DDEE5] after:mx-auto after:block after:h-2.5 after:w-2.5 after:translate-y-[-3px] after:rotate-45 after:rounded-[2px] after:bg-[#8DDEE5] after:content-['']" />
          <p className="m-0 max-w-[620px] text-base font-medium leading-[1.85] text-[#667085] sm:text-lg">
            Rumaisa School adalah ruang belajar Al-Qur'an untuk anak-anak Muslim Indonesia di Korea,
            tempat ilmu, adab, dan rasa kebersamaan tumbuh dengan hangat.
          </p>
          <div className="mt-8 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
            <a
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[10px] bg-[#1E88E5] px-7 text-sm font-extrabold text-white no-underline shadow-[0_14px_28px_rgba(30,136,229,0.22)] transition hover:-translate-y-0.5 hover:bg-[#176FBD]"
              href="#/tentang"
            >
              Kenalan dengan Rumaisa School
              <ArrowIcon />
            </a>
            <a
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[10px] border border-[#26A69A] bg-white/80 px-7 text-sm font-extrabold text-[#26A69A] no-underline shadow-[0_14px_28px_rgba(38,166,154,0.12)] backdrop-blur transition hover:-translate-y-0.5 hover:bg-white"
              href="#kelas-program"
            >
              <Icon className="h-4 w-4 bg-[#26A69A]" src={dropDownIcon} />
              Lihat Kelas
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
