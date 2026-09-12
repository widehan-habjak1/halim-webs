import { useMemo, useState } from "react";
import { ageClasses, toneClasses } from "../../../content/jadiAnakContent.js";
import InfoIcon from "../../../assets/IMG_2850.PNG";
import ArrowIcon from "../../ui/ArrowIcon.jsx";
import Icon from "../../ui/Icon.jsx";
import JoinTitle from "./JoinTitle.jsx";

const getAge = (birthDate) => {
  if (!birthDate) return null;

  const today = new Date();
  const birthday = new Date(`${birthDate}T00:00:00`);

  if (Number.isNaN(birthday.getTime()) || birthday > today) return null;

  let age = today.getFullYear() - birthday.getFullYear();
  const hasNotHadBirthday =
    today.getMonth() < birthday.getMonth() ||
    (today.getMonth() === birthday.getMonth() && today.getDate() < birthday.getDate());

  if (hasNotHadBirthday) age -= 1;

  return age;
};

const getClassRecommendation = (age) => {
  if (age === null) return null;
  if (age <= 6) return { className: "Kelas Kecil", note: "Cocok untuk usia 4 - 6 tahun." };
  if (age <= 9) return { className: "Kelas Tengah", note: "Cocok untuk usia 7 - 9 tahun." };
  if (age <= 13) return { className: "Kelas Besar", note: "Cocok untuk usia 10 - 13 tahun." };

  return { className: "Kelas Besar", note: "Usianya di atas rentang utama, jadi sebaiknya dikonfirmasi lagi ke tim Rumaisa." };
};

const ClassPicker = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [birthDate, setBirthDate] = useState("");
  const age = useMemo(() => getAge(birthDate), [birthDate]);
  const recommendation = useMemo(() => getClassRecommendation(age), [age]);

  return (
    <section className="mx-auto w-full px-5 py-6 font-['Poppins',ui-sans-serif] sm:px-8 min-[920px]:px-[clamp(40px,7vw,96px)]">
      <JoinTitle title="Pilih kelas yang sesuai dengan usia Adik" />

      <div className="mt-7 grid gap-5 min-[900px]:grid-cols-3">
        {ageClasses.map((classItem) => {
          const tone = toneClasses[classItem.tone];

          return (
            <article
              className={`flex h-full flex-col overflow-hidden rounded-[10px] border bg-white p-6 shadow-[0_14px_32px_rgba(11,27,77,0.055)] ${tone.border}`}
              key={classItem.title}
            >
              <div>
                <h3 className={`m-0 text-2xl font-extrabold ${tone.text}`}>{classItem.title}</h3>
                <p className="mt-1 mb-4 text-sm font-extrabold text-[#0B1B4D]">{classItem.age}</p>
                <p className="m-0 text-sm font-medium leading-[1.7] text-[#2D3142]">{classItem.copy}</p>
              </div>
              <div className="mt-5 h-36 w-full overflow-hidden rounded-[10px] bg-[#F5F7FA]">
                <img
                  className="h-full w-full object-cover object-center"
                  src={classItem.image}
                  alt={classItem.title}
                />
              </div>
              <div className="mt-auto pt-5">
                <a
                  className={`inline-flex items-center gap-2 rounded-[8px] border px-5 py-2.5 text-sm font-extrabold no-underline ${tone.border} ${tone.text}`}
                  href="#form-pendaftaran"
                >
                  {classItem.button}
                  <ArrowIcon />
                </a>
              </div>
            </article>
          );
        })}
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-[10px] bg-[#EEF6FF] px-6 py-4">
        <p className="m-0 flex items-center gap-3 text-sm font-semibold text-[#25304F]">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-white text-lg font-extrabold text-[#1E88E5]">i</span>
          Jika belum yakin, Anda bisa memilih berdasarkan tanggal lahir. Kami akan membantu menentukan kelas yang sesuai.
        </p>
        <button
          className="inline-flex items-center gap-2 rounded-[8px] border border-[#1E88E5] bg-white px-5 py-2.5 text-sm font-extrabold text-[#1E88E5] transition hover:bg-[#F3F8FD]"
          type="button"
          onClick={() => setIsModalOpen(true)}
        >
          <Icon className="h-4 w-4 bg-[#1E88E5]" src={InfoIcon} />
          Tentukan dari Tanggal Lahir
        </button>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-40 grid place-items-center bg-[#0B1B4D]/35 px-5 backdrop-blur-sm" role="dialog" aria-modal="true" aria-labelledby="birthdate-modal-title">
          <div className="w-full max-w-[430px] rounded-[12px] bg-white p-6 text-[#0B1B4D] shadow-[0_24px_70px_rgba(11,27,77,0.24)]">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="m-0 text-xs font-extrabold uppercase text-[#26A69A]">Bantu Pilih Kelas</p>
                <h2 className="mt-2 mb-0 text-2xl font-extrabold leading-tight" id="birthdate-modal-title">
                  Cek dari tanggal lahir
                </h2>
              </div>
              <button
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#F3F8FD] text-lg font-extrabold text-[#596273] transition hover:bg-[#EAF5FF]"
                type="button"
                onClick={() => setIsModalOpen(false)}
                aria-label="Tutup popup"
              >
                x
              </button>
            </div>

            <label className="mt-6 grid gap-2 text-sm font-extrabold">
              Tanggal Lahir Ananda
              <input
                className="h-12 rounded-[8px] border border-[#DDE6EF] bg-white px-4 text-sm font-semibold text-[#2D3142] outline-none transition focus:border-[#26A69A] focus:ring-4 focus:ring-[#26A69A]/10"
                type="date"
                value={birthDate}
                onChange={(event) => setBirthDate(event.target.value)}
              />
            </label>

            <div className="mt-5 rounded-[10px] bg-[#EEF6FF] p-4">
              {recommendation ? (
                <>
                  <p className="m-0 text-sm font-semibold text-[#596273]">Usia Ananda: {age} tahun</p>
                  <p className="mt-2 mb-1 text-xl font-extrabold text-[#1E88E5]">
                    Ananda cocok masuk {recommendation.className}.
                  </p>
                  <p className="m-0 text-sm font-semibold leading-[1.7] text-[#596273]">{recommendation.note}</p>
                </>
              ) : (
                <p className="m-0 text-sm font-semibold leading-[1.7] text-[#596273]">
                  Pilih tanggal lahir dulu, nanti kami bantu tampilkan kelas yang paling sesuai.
                </p>
              )}
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                className="inline-flex items-center justify-center rounded-[8px] border border-[#DDE6EF] bg-white px-5 py-3 text-sm font-extrabold text-[#596273]"
                type="button"
                onClick={() => setIsModalOpen(false)}
              >
                Tutup
              </button>
              <a
                className="inline-flex items-center justify-center gap-2 rounded-[8px] bg-[#26A69A] px-5 py-3 text-sm font-extrabold text-white no-underline"
                href="#form-pendaftaran"
                onClick={() => setIsModalOpen(false)}
              >
                Lanjut daftar
                <ArrowIcon />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default ClassPicker;
