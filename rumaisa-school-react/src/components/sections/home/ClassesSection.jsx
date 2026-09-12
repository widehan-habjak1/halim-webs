import classImage from "../../../assets/rs-img-8308.jpeg";
import { classes } from "../../../content/berandaContent.js";
import ArrowIcon from "../../ui/ArrowIcon.jsx";

const ClassesSection = () => {
  return (
    <section
      className="mx-auto w-full border-t border-[#e4edf5] px-5 py-[78px] sm:px-8 min-[920px]:px-[clamp(40px,7vw,96px)]"
      id="kelas-program"
    >
      <div className="max-w-[700px] text-left">
        <p className="mb-3.5 text-[0.82rem] font-extrabold uppercase tracking-normal text-[#1bb761]">
          Kelas
        </p>
        <h2 className="m-0 text-[clamp(2.1rem,4vw,3.6rem)] leading-[1.05] tracking-normal text-[#20304a]">
          Kelas untuk adik-adik sesuai umurnya
        </h2>
        <p className="mt-5 text-[1.05rem] leading-[1.8] text-[#667085]">
          Rumaisa School mengajar adik-adik muslim dengan 3 kelas: Kecil, Menengah, dan Besar. Adik-adik sesuai umurnya akan ditempatkan di kelas tersebut, dan naik kelas apabila sudah memasuki umurnya.
        </p>
      </div>

      <div className="mt-[38px] grid items-stretch gap-7 min-[920px]:grid-cols-[0.9fr_1.1fr]">
        <img
          className="h-full min-h-80 w-full rounded-3xl object-cover shadow-[0_24px_60px_rgba(50,78,118,0.16)] min-[920px]:min-h-[440px]"
          src={classImage}
          alt="Suasana kelas Rumaisa School"
        />
        <div className="grid gap-3.5">
          {classes.map((classItem) => (
            <article
              className="flex flex-col items-start rounded-[18px] border border-[#e4edf5] bg-white p-6 text-left"
              key={classItem.title}
            >
              <h3 className="mb-2.5 text-xl font-bold text-[#20304a]">{classItem.title}</h3>
              <p className="m-0 leading-[1.65] text-[#667085]">{classItem.copy}</p>
              <a
                className="mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-[8px] bg-[#1E88E5] px-5 py-2.5 text-sm font-bold text-white no-underline transition hover:bg-[#176fbd] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E88E5]"
                href="#/kelas"
                aria-label={`Lihat ${classItem.title}`}
                onClick={() => window.scrollTo({ top: 0, behavior: "instant" })}
              >
                Lihat Kelas
                <ArrowIcon />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClassesSection;
