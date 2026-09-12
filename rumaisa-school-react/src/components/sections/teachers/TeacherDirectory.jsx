import { useState } from "react";
import { teacherFilters, teachers, toneClasses } from "../../../content/pengajarContent.js";
import SectionTitle from "./SectionTitle.jsx";

const teacherIcons = {
  book: "M3 18.5V5C3 3.34315 4.34315 2 6 2H20C20.5523 2 21 2.44772 21 3V21C21 21.5523 20.5523 22 20 22H6.5C4.567 22 3 20.433 3 18.5ZM19 20V17H6.5C5.67157 17 5 17.6716 5 18.5C5 19.3284 5.67157 20 6.5 20H19ZM5 15.3368C5.45463 15.1208 5.9632 15 6.5 15H19V4H6C5.44772 4 5 4.44772 5 5V15.3368Z",
  happy: "M12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22ZM12 20C16.4183 20 20 16.4183 20 12C20 7.58172 16.4183 4 12 4C7.58172 4 4 7.58172 4 12C4 16.4183 7.58172 20 12 20ZM8 13H16C16 15.2091 14.2091 17 12 17C9.79086 17 8 15.2091 8 13ZM8 10C8 9.17157 8.67157 8.5 9.5 8.5C10.3284 8.5 11 9.17157 11 10H8ZM13 10C13 9.17157 13.6716 8.5 14.5 8.5C15.3284 8.5 16 9.17157 16 10H13Z",
  "hand-heart": "M14.5998 8.00033L12.707 6.10744C11.9259 5.32639 10.6596 5.32639 9.87857 6.10744C9.09752 6.88849 9.09752 8.15482 9.87857 8.93587L12.0002 11.0575L14.1218 8.93587C14.9029 8.15482 14.9029 6.88849 14.1218 6.10744C13.3408 5.32639 12.0744 5.32639 11.2934 6.10744L9.40047 8.00033L8.69336 7.29323L10.5863 5.40033C11.7578 4.22876 13.6573 4.22876 14.8289 5.40033C16.0005 6.5719 16.0005 8.47139 14.8289 9.64296L12.0002 12.4717L9.17146 9.64296C8.58568 9.05718 8.29279 8.2895 8.29279 7.52182C8.29279 6.75414 8.58568 5.98646 9.17146 5.40068L9.87857 6.10779C9.48805 6.49831 9.29279 7.01007 9.29279 7.52182C9.29279 8.03358 9.48805 8.54534 9.87857 8.93587L12.0002 11.0575L14.5998 8.00033ZM2 20H22V18H2V20ZM4 16H20L16.5 12.5L14 15L10.5 11.5L4 16Z",
  "pencil-ruler": "M3 17.25V21H6.75L17.81 9.94L14.06 6.19L3 17.25ZM20.71 7.04C21.1 6.65 21.1 6.02 20.71 5.63L18.37 3.29C17.98 2.9 17.35 2.9 16.96 3.29L15.13 5.12L18.88 8.87L20.71 7.04ZM7 3H5V9H7V7H9V5H7V3ZM17 17H15V19H21V17H19V15H17V17Z",
  presentation: "M3 4H21V6H20V16C20 17.1046 19.1046 18 18 18H13V20H16V22H8V20H11V18H6C4.89543 18 4 17.1046 4 16V6H3V4ZM6 6V16H18V6H6ZM8 8H16V10H8V8ZM8 12H13V14H8V12Z",
};

const TeacherIcon = ({ icon, className = "" }) => (
  <svg aria-hidden="true" className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d={teacherIcons[icon] ?? teacherIcons.book} />
  </svg>
);

const TeacherDirectory = () => {
  const [activeFilter, setActiveFilter] = useState("Semua");
  const visibleTeachers = activeFilter === "Semua"
    ? teachers
    : teachers.filter((teacher) => teacher.focus === activeFilter);

  return (
    <section className="mx-auto w-full px-5 py-7 font-['Poppins',ui-sans-serif] sm:px-8 min-[920px]:px-[clamp(40px,7vw,96px)]">
      <SectionTitle
        title="Kenali Para Pengajar Kami"
        copy="Setiap pengajar memiliki peran penting dalam perjalanan belajar anak-anak di Rumaisa."
      />

      <div className="mt-8 flex flex-wrap justify-center gap-3 pb-2">
        {teacherFilters.map((filter) => (
          <button
            className={`shrink-0 rounded-full border px-5 py-2.5 text-sm font-bold transition ${
              activeFilter === filter
                ? "border-[#26A69A] bg-[#26A69A] text-white"
                : "border-[#DDE6EF] bg-white text-[#596273] hover:border-[#26A69A] hover:text-[#26A69A]"
            }`}
            key={filter}
            onClick={() => setActiveFilter(filter)}
            aria-pressed={activeFilter === filter}
            type="button"
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="mt-7 grid justify-center gap-5 min-[620px]:grid-cols-[repeat(2,minmax(240px,260px))] min-[1080px]:grid-cols-[repeat(4,minmax(240px,260px))]">
        {visibleTeachers.map((teacher) => {
          const tone = toneClasses[teacher.tone];

          return (
            <article
              className="relative rounded-[10px] border border-[#E6EDF4] bg-white p-6 text-center shadow-[0_18px_34px_rgba(11,27,77,0.06)]"
              key={teacher.name}
            >
              <span className={`absolute top-8 right-7 grid h-9 w-9 place-items-center rounded-full ${tone.soft}`}>
                <TeacherIcon className={`h-5 w-5 ${tone.text}`} icon={teacher.icon} />
              </span>
              <img
                className="mx-auto h-28 w-28 rounded-full bg-[#EEF2F6] object-cover object-center"
                src={teacher.image}
                alt={teacher.name}
              />
              <h3 className="mt-5 mb-1 text-xl font-extrabold leading-tight text-[#0B1B4D]">{teacher.name}</h3>
              <p className="m-0 text-sm font-semibold text-[#2D3142]">{teacher.role}</p>
              <span className={`mt-4 inline-flex rounded-full px-4 py-1.5 text-xs font-extrabold ${tone.bg} ${tone.text}`}>
                {teacher.focus}
              </span>
              <p className="mx-auto mt-5 min-h-[92px] max-w-[220px] text-sm font-medium leading-[1.7] text-[#2D3142]">
                {teacher.copy}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
};

export default TeacherDirectory;
