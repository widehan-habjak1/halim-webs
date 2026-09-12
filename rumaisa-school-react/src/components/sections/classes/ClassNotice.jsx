import infoIcon from "../../../assets/IMG_2918.PNG";
import ArrowIcon from "../../ui/ArrowIcon.jsx";
import Icon from "../../ui/Icon.jsx";

const ClassNotice = () => {
  return (
    <section className="mx-auto flex w-full flex-col gap-5 bg-[#EEF6FF] px-5 py-6 font-['Poppins',ui-sans-serif] sm:px-8 min-[760px]:flex-row min-[760px]:items-center min-[760px]:justify-between min-[920px]:px-[clamp(40px,7vw,96px)]">
      <div className="flex items-center gap-4">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white">
          <Icon className="h-7 w-7 bg-[#1E88E5]" src={infoIcon} />
        </span>
        <p className="m-0 max-w-[690px] text-sm font-semibold leading-[1.6] text-[#2D3142]">
          Setiap kelas dibimbing oleh pengajar yang berpengalaman dan penuh kasih sayang,
          serta kurikulum yang disesuaikan dengan kebutuhan anak.
        </p>
      </div>
      <a
        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[10px] border border-[#1E88E5] bg-white px-8 text-sm font-bold text-[#1E88E5] no-underline"
        href="#informasi-kelas"
      >
        Lihat Kurikulum
        <ArrowIcon />
      </a>
    </section>
  );
};

export default ClassNotice;
