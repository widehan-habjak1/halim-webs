import { classPrograms, toneClasses } from "../../../content/kelasContent.js";
import ArrowIcon from "../../ui/ArrowIcon.jsx";

const ClassChoices = () => {
  return (
    <section className="mx-auto w-full bg-white px-5 py-12 font-['Poppins',ui-sans-serif] sm:px-8 min-[920px]:px-[clamp(40px,7vw,96px)]">
      <div className="text-center">
        <h2 className="m-0 text-[clamp(2rem,3.2vw,2.7rem)] font-extrabold text-[#0B1B4D]">
          Pilihan Kelas Kami
        </h2>
        <span className="mx-auto mt-2 mb-5 block h-[3px] w-[96px] rounded-full bg-[#8DDEE5] after:mx-auto after:block after:h-2 after:w-2 after:translate-y-[-2.5px] after:rotate-45 after:rounded-[2px] after:bg-[#8DDEE5] after:content-['']" />
        <p className="text-sm font-medium text-[#5E6675]">
          Rumaisa School mengajar adik-adik muslim dengan 3 kelas: Kecil, Tengah, dan Besar. Adik-adik sesuai umurnya akan ditempatkan di kelas tersebut, dan naik kelas apabila sudah memasuki umurnya.
        </p>
      </div>

      <div className="mt-9 grid gap-7 min-[900px]:grid-cols-3">
        {classPrograms.map((program) => {
          const tone = toneClasses[program.tone];

          return (
            <article
              className={`flex h-full flex-col overflow-hidden rounded-[22px] border ${tone.border} ${tone.bg} p-7 shadow-[0_12px_30px_rgba(20,42,80,0.07)]`}
              key={program.title}
            >
              <div className="min-[900px]:min-h-[312px]">
                <h3 className={`m-0 text-2xl font-extrabold ${tone.text}`}>{program.title}</h3>
                <p className="mt-2 text-lg font-extrabold text-[#1F2430]">{program.age}</p>
                <ul className="mt-8 grid gap-3 p-0 text-sm font-semibold text-[#2D3142]">
                  {program.points.map((point) => (
                    <li className="flex items-start gap-2" key={point}>
                      <span className={`mt-1 h-3 w-3 rounded-full border-2 ${tone.border}`} />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 aspect-[16/7] w-full overflow-hidden rounded-[18px] bg-white/60 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.7)] min-[900px]:mt-0">
                <img
                  className={`h-full w-full object-cover ${program.imagePosition}`}
                  src={program.image}
                  alt={`Suasana ${program.title} Rumaisa School`}
                />
              </div>

              <a
                className={`mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-[10px] border bg-white text-sm font-bold no-underline transition hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(20,42,80,0.08)] ${tone.border} ${tone.text}`}
                href="#informasi-kelas"
              >
                Selengkapnya
                <ArrowIcon />
              </a>
            </article>
          );
        })}
      </div>
    </section>
  );
};

export default ClassChoices;
