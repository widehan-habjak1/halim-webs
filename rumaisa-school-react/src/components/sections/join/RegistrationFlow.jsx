import { useState } from "react";
import {
  processSteps,
  registrationQuote,
  registrationSteps,
  toneClasses,
} from "../../../content/jadiAnakContent.js";
import { studentProfile } from "../../../content/myPageContent.js";
import { saveStoredAccount, saveStoredStudent } from "../../../utils/authStorage.js";
import ArrowIcon from "../../ui/ArrowIcon.jsx";
import Icon from "../../ui/Icon.jsx";

const fieldClass = "h-12 rounded-[8px] border border-[#DDE6EF] bg-white px-4 text-sm font-medium text-[#2D3142] outline-none focus:border-[#26A69A]";
const textareaClass = "min-h-28 rounded-[8px] border border-[#DDE6EF] bg-white px-4 py-3 text-sm font-medium text-[#2D3142] outline-none focus:border-[#26A69A]";

const emptyForm = {
  childName: "",
  nickname: "",
  birthDate: "",
  gender: "",
  className: "",
  experience: "",
  parentName: "",
  relationship: "",
  parentEmail: "",
  studentEmail: "",
  phone: "",
  password: "",
  confirmPassword: "",
  note: "",
};

const classAges = {
  "Kelas Kecil": "4 - 6 Tahun",
  "Kelas Tengah": "7 - 9 Tahun",
  "Kelas Besar": "10 - 13 Tahun",
};

const RegistrationFlow = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [form, setForm] = useState(emptyForm);
  const [message, setMessage] = useState("");

  const updateField = (field, value) => {
    const nextForm = { ...form, [field]: value };
    setForm(nextForm);
    setMessage("");
  };

  const validateStep = () => {
    const requiredByStep = [
      ["childName", "nickname", "birthDate", "gender", "className", "experience"],
      ["parentName", "relationship", "parentEmail", "phone", "password", "confirmPassword"],
      [],
      [],
    ];
    const missingField = requiredByStep[activeStep].find((field) => !String(form[field]).trim());

    if (missingField) {
      setMessage("Lengkapi dulu bagian yang wajib, ya.");
      return false;
    }

    if (activeStep === 1 && !form.parentEmail.includes("@")) {
      setMessage("Email orang tua/wali perlu ditulis dengan benar.");
      return false;
    }

    if (activeStep === 1 && form.studentEmail && !form.studentEmail.includes("@")) {
      setMessage("Email siswa perlu ditulis dengan benar.");
      return false;
    }

    if (activeStep === 1 && form.password.length < 6) {
      setMessage("Password minimal 6 karakter.");
      return false;
    }

    if (activeStep === 1 && form.password !== form.confirmPassword) {
      setMessage("Konfirmasi password belum sama.");
      return false;
    }

    return true;
  };

  const goNext = () => {
    if (!validateStep()) return;
    setActiveStep((step) => Math.min(step + 1, registrationSteps.length - 1));
    setMessage("");
  };

  const goBack = () => {
    setActiveStep((step) => Math.max(step - 1, 0));
    setMessage("");
  };

  const submitRegistration = () => {
    const registeredStudent = {
      ...studentProfile,
      name: form.childName,
      nickname: form.nickname,
      gender: form.gender,
      className: form.className,
      age: classAges[form.className] || studentProfile.age,
      classAge: classAges[form.className] || studentProfile.classAge,
      parentEmail: form.parentEmail,
      studentEmail: form.studentEmail,
      reminderEmails: [form.parentEmail, form.studentEmail].filter(Boolean),
      registration: form,
    };

    const account = saveStoredAccount({ password: form.password, student: registeredStudent });
    saveStoredStudent(account.student);
    localStorage.setItem("rumaisa-registration-submitted", JSON.stringify({
      ...form,
      submittedAt: new Date().toISOString(),
    }));
    setActiveStep(3);
    setMessage("Alhamdulillah, pendaftaran dan akun My Page tersimpan.");
  };

  const openMyPage = () => {
    window.location.hash = "#/my-page";
  };

  const stepStatusClass = (index) => {
    if (index === activeStep) return "bg-[#26A69A] text-white";
    if (index < activeStep) return "bg-[#E8FAF8] text-[#26A69A]";
    return "bg-[#F1F4F8] text-[#8A93A3]";
  };

  const renderStepContent = () => {
    if (activeStep === 0) {
      return (
        <>
          <h2 className="m-0 text-2xl font-extrabold text-[#0B1B4D]">1. Data Adik</h2>
          <p className="mt-2 mb-6 text-sm font-medium text-[#596273]">Isi data Adik dengan lengkap, ya.</p>
          <div className="grid gap-5 min-[700px]:grid-cols-2">
            <label className="grid gap-2 text-sm font-extrabold text-[#2D3142]">
              Nama Lengkap Adik
              <input className={fieldClass} placeholder="Contoh: Ahmad Zakiy" type="text" value={form.childName} onChange={(event) => updateField("childName", event.target.value)} />
            </label>
            <label className="grid gap-2 text-sm font-extrabold text-[#2D3142]">
              Nama Panggilan
              <input className={fieldClass} placeholder="Contoh: Zakiy" type="text" value={form.nickname} onChange={(event) => updateField("nickname", event.target.value)} />
            </label>
            <label className="grid gap-2 text-sm font-extrabold text-[#2D3142]">
              Tanggal Lahir
              <input className={fieldClass} placeholder="Pilih tanggal lahir" type="date" value={form.birthDate} onChange={(event) => updateField("birthDate", event.target.value)} />
            </label>
            <fieldset className="grid gap-3 text-sm font-extrabold text-[#2D3142]">
              <legend>Jenis Kelamin</legend>
              <div className="flex flex-wrap gap-5 text-sm font-semibold text-[#596273]">
                {["Laki-laki", "Perempuan"].map((gender) => (
                  <label className="inline-flex items-center gap-2" key={gender}>
                    <input checked={form.gender === gender} name="gender" type="radio" onChange={() => updateField("gender", gender)} />
                    {gender}
                  </label>
                ))}
              </div>
            </fieldset>
            <label className="grid gap-2 text-sm font-extrabold text-[#2D3142]">
              Kelas yang Dipilih
              <select className={fieldClass} value={form.className} onChange={(event) => updateField("className", event.target.value)}>
                <option disabled value="">Pilih kelas</option>
                <option>Kelas Kecil</option>
                <option>Kelas Tengah</option>
                <option>Kelas Besar</option>
              </select>
            </label>
            <label className="grid gap-2 text-sm font-extrabold text-[#2D3142]">
              Pengalaman Belajar Al-Qur'an
              <select className={fieldClass} value={form.experience} onChange={(event) => updateField("experience", event.target.value)}>
                <option disabled value="">Pilih pengalaman</option>
                <option>Baru mulai</option>
                <option>Sudah Iqra'</option>
                <option>Sudah membaca Al-Qur'an</option>
              </select>
            </label>
          </div>
        </>
      );
    }

    if (activeStep === 1) {
      return (
        <>
          <h2 className="m-0 text-2xl font-extrabold text-[#0B1B4D]">2. Data Orang Tua / Wali</h2>
          <p className="mt-2 mb-6 text-sm font-medium text-[#596273]">Kontak ini dipakai untuk konfirmasi, reminder kelas, dan akses My Page.</p>
          <div className="grid gap-5 min-[700px]:grid-cols-2">
            <label className="grid gap-2 text-sm font-extrabold text-[#2D3142]">
              Nama Orang Tua / Wali
              <input className={fieldClass} placeholder="Contoh: Halimah" type="text" value={form.parentName} onChange={(event) => updateField("parentName", event.target.value)} />
            </label>
            <label className="grid gap-2 text-sm font-extrabold text-[#2D3142]">
              Hubungan dengan Adik
              <select className={fieldClass} value={form.relationship} onChange={(event) => updateField("relationship", event.target.value)}>
                <option disabled value="">Pilih hubungan</option>
                <option>Ayah</option>
                <option>Ibu</option>
                <option>Wali</option>
              </select>
            </label>
            <label className="grid gap-2 text-sm font-extrabold text-[#2D3142]">
              Email Orang Tua / Wali
              <input className={fieldClass} placeholder="ayahbunda@example.com" type="email" value={form.parentEmail} onChange={(event) => updateField("parentEmail", event.target.value)} />
            </label>
            <label className="grid gap-2 text-sm font-extrabold text-[#2D3142]">
              Email Siswa
              <input className={fieldClass} placeholder="adik@example.com" type="email" value={form.studentEmail} onChange={(event) => updateField("studentEmail", event.target.value)} />
            </label>
            <label className="grid gap-2 text-sm font-extrabold text-[#2D3142]">
              Nomor WhatsApp
              <input className={fieldClass} placeholder="+82 atau +62" type="tel" value={form.phone} onChange={(event) => updateField("phone", event.target.value)} />
            </label>
            <label className="grid gap-2 text-sm font-extrabold text-[#2D3142]">
              Password My Page
              <input className={fieldClass} placeholder="Minimal 6 karakter" type="password" value={form.password} onChange={(event) => updateField("password", event.target.value)} />
            </label>
            <label className="grid gap-2 text-sm font-extrabold text-[#2D3142]">
              Ulangi Password
              <input className={fieldClass} placeholder="Tulis ulang password" type="password" value={form.confirmPassword} onChange={(event) => updateField("confirmPassword", event.target.value)} />
            </label>
            <label className="grid gap-2 text-sm font-extrabold text-[#2D3142] min-[700px]:col-span-2">
              Catatan Tambahan
              <textarea className={textareaClass} placeholder="Misalnya alergi, kebutuhan belajar, atau pertanyaan untuk pengajar." value={form.note} onChange={(event) => updateField("note", event.target.value)} />
            </label>
          </div>
        </>
      );
    }

    if (activeStep === 2) {
      const summary = [
        ["Nama Adik", form.childName],
        ["Panggilan", form.nickname],
        ["Kelas", form.className],
        ["Pengalaman", form.experience],
        ["Orang tua/wali", `${form.parentName} (${form.relationship})`],
        ["Email reminder", [form.parentEmail, form.studentEmail].filter(Boolean).join(", ")],
        ["WhatsApp", form.phone],
      ];

      return (
        <>
          <h2 className="m-0 text-2xl font-extrabold text-[#0B1B4D]">3. Konfirmasi</h2>
          <p className="mt-2 mb-6 text-sm font-medium text-[#596273]">Cek sekali lagi sebelum dikirim ke tim Rumaisa.</p>
          <div className="grid gap-3">
            {summary.map(([label, value]) => (
              <div className="grid gap-1 rounded-[10px] bg-[#F6F9FC] p-4 min-[700px]:grid-cols-[0.34fr_1fr]" key={label}>
                <span className="text-xs font-extrabold uppercase text-[#26A69A]">{label}</span>
                <span className="text-sm font-bold text-[#0B1B4D]">{value || "-"}</span>
              </div>
            ))}
          </div>
        </>
      );
    }

    return (
      <div className="grid min-h-[430px] place-items-center text-center">
        <div>
          <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-[#E8FAF8] text-4xl font-extrabold text-[#26A69A]">✓</span>
          <h2 className="mt-5 mb-3 text-3xl font-extrabold text-[#0B1B4D]">Pendaftaran Tersimpan</h2>
          <p className="mx-auto m-0 max-w-[520px] text-sm font-semibold leading-[1.8] text-[#596273]">
            Data Adik dan akun My Page sudah disimpan untuk MVP ini. Silakan masuk untuk melihat jadwal, materi, dan perkembangan belajar.
          </p>
          <button className="mt-7 inline-flex items-center gap-2 rounded-[8px] bg-[#1E88E5] px-6 py-3 text-sm font-extrabold text-white" type="button" onClick={openMyPage}>
            Buka My Page
            <ArrowIcon />
          </button>
        </div>
      </div>
    );
  };

  return (
    <section className="mx-auto w-full px-5 py-5 font-['Poppins',ui-sans-serif] sm:px-8 min-[920px]:px-[clamp(40px,7vw,96px)]" id="form-pendaftaran">
      <div className="grid gap-5 min-[900px]:grid-cols-[0.36fr_1fr_0.45fr]">
        <aside className="rounded-[10px] border border-[#E6EDF4] bg-white p-6 shadow-[0_14px_32px_rgba(11,27,77,0.055)]">
          <h2 className="m-0 text-base font-extrabold text-[#0B1B4D]">Langkah Pendaftaran</h2>
          <ol className="mt-6 grid gap-5 p-0">
            {registrationSteps.map((step, index) => (
              <li className="flex items-center gap-3 text-sm font-extrabold text-[#596273]" key={step}>
                <button
                  className={`grid h-7 w-7 place-items-center rounded-full text-xs font-extrabold transition ${stepStatusClass(index)} ${index <= activeStep ? "cursor-pointer" : "cursor-default"}`}
                  disabled={index > activeStep}
                  type="button"
                  onClick={() => setActiveStep(index)}
                  aria-label={`Buka langkah ${index + 1}: ${step}`}
                >
                  {index < activeStep ? "✓" : index + 1}
                </button>
                {step}
              </li>
            ))}
          </ol>
        </aside>

        <form className="rounded-[10px] border border-[#E6EDF4] bg-white p-7 shadow-[0_14px_32px_rgba(11,27,77,0.055)]" onSubmit={(event) => event.preventDefault()}>
          {renderStepContent()}
          {message && (
            <p className="mt-5 rounded-[8px] border border-[#BDEBE7] bg-[#EFFFFD] px-4 py-3 text-sm font-extrabold text-[#26A69A]">
              {message}
            </p>
          )}
          {activeStep < 3 && (
            <div className="mt-7 flex flex-wrap gap-3">
              {activeStep > 0 && (
                <button className="inline-flex items-center gap-2 rounded-[8px] border border-[#DDE6EF] bg-white px-6 py-3 text-sm font-extrabold text-[#596273]" type="button" onClick={goBack}>
                  Kembali
                </button>
              )}
              {activeStep < 2 ? (
                <button className="inline-flex items-center gap-2 rounded-[8px] bg-[#26A69A] px-6 py-3 text-sm font-extrabold text-white" type="button" onClick={goNext}>
                  {activeStep === 0 ? "Selanjutnya: Data Orang Tua / Wali" : "Selanjutnya: Konfirmasi"}
                  <ArrowIcon />
                </button>
              ) : (
                <button className="inline-flex items-center gap-2 rounded-[8px] bg-[#26A69A] px-6 py-3 text-sm font-extrabold text-white" type="button" onClick={submitRegistration}>
                  Kirim Pendaftaran
                  <ArrowIcon />
                </button>
              )}
            </div>
          )}
        </form>

        <aside className="rounded-[10px] bg-[#EEF6FF] p-6 text-center">
          <p className="mx-auto max-w-[240px] text-lg font-extrabold leading-[1.55] text-[#0B1B4D]">
            {registrationQuote.copy}
          </p>
          <div className="mx-auto mt-7 h-40 w-40 overflow-hidden rounded-full border-[8px] border-white/80 bg-white/70 shadow-[0_14px_34px_rgba(11,27,77,0.12)]">
            <img
              className="h-full w-full object-cover object-center"
              src={registrationQuote.image}
              alt="Adik Rumaisa School setelah kegiatan belajar"
            />
          </div>
        </aside>
      </div>

      <div className="mt-6 grid items-center gap-5 rounded-[10px] bg-[#F8FCF5] px-7 py-6 min-[840px]:grid-cols-[0.38fr_1fr]">
        <div className="flex items-center gap-5">
          <span className="grid h-20 w-20 shrink-0 place-items-center rounded-full border-4 border-[#43A047] text-4xl font-extrabold text-[#43A047]">✓</span>
          <div>
            <h2 className="m-0 text-xl font-extrabold text-[#43A047]">Pendaftaran Mudah & Aman</h2>
            <p className="mt-2 mb-0 text-sm font-semibold leading-[1.7] text-[#596273]">
              Data Adik akan kami jaga kerahasiaannya. Tim kami akan menghubungi Ayah/Bunda untuk informasi selanjutnya.
            </p>
          </div>
        </div>
        <div className="grid gap-4 min-[680px]:grid-cols-4">
          {processSteps.map((step) => {
            const tone = toneClasses[step.tone];

            return (
              <article className="text-center" key={step.title}>
                <span className={`mx-auto grid h-12 w-12 place-items-center rounded-2xl ${tone.soft}`}>
                  <Icon className={`h-7 w-7 ${tone.icon}`} src={step.icon} />
                </span>
                <h3 className="mt-3 mb-1 text-sm font-extrabold text-[#0B1B4D]">{step.title}</h3>
                <p className="m-0 text-xs font-medium leading-[1.5] text-[#596273]">{step.copy}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default RegistrationFlow;
