import { RiArrowRightLine, RiBookOpenLine, RiCameraLine, RiGroupLine, RiHeartLine } from "@remixicon/react";
import learningPhoto from "../../../assets/rs-img-8310.jpeg";
import prayerPhoto from "../../../assets/rs-img-8294.jpeg";
import activityPhoto from "../../../assets/rs-img-5913.jpg";
import communityPhoto from "../../../assets/rs-img-8282.jpeg";
import teachingPhoto from "../../../assets/rs-img-5756.jpg";
import presentationPhoto from "../../../assets/rs-wa-0021.jpg";
import { teachers } from "../../../content/pengajarContent.js";

const activities = [
  { title: "Belajar Al-Qur'an", image: learningPhoto, alt: "Anak-anak belajar bersama dengan pendampingan di Rumaisa", icon: RiBookOpenLine, color: "text-[#26A69A]" },
  { title: "Kegiatan Islami", image: prayerPhoto, alt: "Anak-anak dan pendamping berdoa bersama", icon: RiHeartLine, color: "text-[#43A047]" },
  { title: "Aktivitas Bersama", image: activityPhoto, alt: "Anak-anak menunjukkan hasil karya mereka", icon: RiCameraLine, color: "text-[#1E88E5]" },
  { title: "Komunitas Hangat", image: communityPhoto, alt: "Kebersamaan anak-anak dan keluarga di Rumaisa", icon: RiGroupLine, color: "text-[#C94F7B]" },
];

const teachingTeams = [
  { title: "Kelas Kecil", image: learningPhoto, alt: "Pendamping menemani anak-anak mengerjakan kegiatan belajar", color: "text-[#43A047]", copy: "Menyiapkan kegiatan dan alat bantu belajar untuk adik-adik kecil." },
  { title: "Kelas Tengah", image: teachingPhoto, alt: "Pendamping membantu anak-anak membuat karya di kelas", color: "text-[#1E88E5]", copy: "Menyusun rencana belajar dan mendampingi kegiatan di kelas." },
  { title: "Kelas Besar", image: presentationPhoto, alt: "Suasana pengajaran dengan presentasi di kelas", color: "text-[#C94F7B]", copy: "Menyiapkan materi, PPT, dan membimbing pembelajaran kelas besar." },
];

const linkClass = "inline-flex min-h-11 items-center justify-center gap-3 rounded-[8px] bg-[#1E88E5] px-5 py-3 text-sm font-bold text-white no-underline transition hover:bg-[#176fbd] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E88E5]";
const scrollToTop = () => window.scrollTo({ top: 0, behavior: "instant" });

const AboutCommunity = () => (
  <>
    <section
      className="w-full border-y border-[#E4EDF5] bg-[#F4FAFD] px-5 py-12 font-['Poppins',ui-sans-serif] sm:px-8 min-[920px]:px-[clamp(40px,7vw,96px)] min-[1200px]:py-14"
      aria-labelledby="about-community-title"
    >
      <div className="grid items-center gap-8 min-[1200px]:grid-cols-[minmax(0,0.85fr)_minmax(0,3fr)] min-[1200px]:gap-10">
        <div>
          <h2 id="about-community-title" className="m-0 max-w-lg text-2xl font-extrabold leading-snug text-[#0B1B4D]">
            Rumaisa bukan hanya tentang ruang kelas.
          </h2>
          <span className="mt-4 block h-[3px] w-20 rounded-full bg-[#8DDEE5]" aria-hidden="true" />
          <p className="mt-5 mb-6 max-w-lg text-sm leading-7 text-[#596273]">
            Belajar mengaji, berkarya, dan bertemu teman baru. Di Rumaisa, anak-anak belajar nilai Islam lewat kegiatan sehari-hari dan kebersamaan.
          </p>
          <a className={linkClass} href="#/kelas" onClick={scrollToTop}>
            Lihat Program Belajar
            <RiArrowRightLine size={18} className="shrink-0" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-2 gap-x-4 gap-y-6 min-[700px]:grid-cols-4 min-[1200px]:gap-x-5">
          {activities.map((activity) => (
            <figure className="m-0 min-w-0" key={activity.title}>
              <img
                className="aspect-[4/3] w-full rounded-[8px] object-cover object-center"
                src={activity.image}
                alt={activity.alt}
                loading="lazy"
                decoding="async"
                width={800}
                height={600}
              />
              <figcaption className="mt-4 flex items-start gap-2 text-sm font-bold leading-6 text-[#253758]">
                <activity.icon size={22} className={`mt-0.5 shrink-0 ${activity.color}`} aria-hidden="true" />
                {activity.title}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>

    <section
      className="w-full bg-white px-5 py-14 font-['Poppins',ui-sans-serif] sm:px-8 min-[920px]:px-[clamp(40px,7vw,96px)] min-[920px]:py-16"
      aria-labelledby="about-teachers-title"
    >
      <div className="mb-9 text-center">
        <h2 id="about-teachers-title" className="m-0 text-3xl font-extrabold leading-tight text-[#0B1B4D]">Para Pengajar Kami</h2>
        <span className="mx-auto mt-4 block h-[3px] w-24 rounded-full bg-[#8DDEE5]" aria-hidden="true" />
        <p className="mx-auto mt-5 mb-0 max-w-xl text-sm leading-7 text-[#596273]">
          Dari menyiapkan pelajaran sampai mendampingi di kelas, para ustadzah membersamai setiap langkah belajar adik-adik.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 min-[1100px]:grid-cols-4">
        {teachingTeams.map((team) => (
          <article className="min-w-0 overflow-hidden rounded-[8px] border border-[#E4EDF5] bg-white" key={team.title}>
            <img
              className="aspect-[16/10] w-full object-cover object-center"
              src={team.image}
              alt={team.alt}
              loading="lazy"
              decoding="async"
              width={800}
              height={500}
            />
            <div className="p-5">
              <h3 className={`m-0 text-lg font-extrabold ${team.color}`}>Tim {team.title}</h3>
              <ul className="mt-3 mb-4 grid list-none gap-1 p-0 text-sm font-semibold leading-6 text-[#253758]">
                {teachers.filter((teacher) => teacher.focus === team.title).map((teacher) => (
                  <li key={teacher.name}>{teacher.name}</li>
                ))}
              </ul>
              <p className="m-0 text-sm leading-6 text-[#596273]">{team.copy}</p>
            </div>
          </article>
        ))}

        <div className="flex min-w-0 flex-col items-start justify-center px-2 py-6 min-[1100px]:border-l min-[1100px]:border-[#E4EDF5] min-[1100px]:pl-7">
          <RiGroupLine size={36} className="text-[#26A69A]" aria-hidden="true" />
          <h3 className="mt-5 mb-3 text-xl font-extrabold leading-snug text-[#0B1B4D]">Bersama membimbing generasi Qur'ani.</h3>
          <p className="mt-0 mb-6 text-sm leading-7 text-[#596273]">Kenali para ustadzah yang mendampingi anak-anak di Rumaisa School.</p>
          <a className={`${linkClass} w-full`} href="#/pengajar" onClick={scrollToTop}>
            Lihat Semua Pengajar
            <RiArrowRightLine size={18} className="shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  </>
);

export default AboutCommunity;
