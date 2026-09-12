import { useState } from "react";
import Footer from "../components/layout/Footer.jsx";
import Navbar from "../components/layout/Navbar.jsx";
import ArrowIcon from "../components/ui/ArrowIcon.jsx";
import {
  loginStoredAccount,
  updateStoredAccountPassword,
} from "../utils/authStorage.js";

const fieldClass =
  "w-full rounded-[8px] border border-[#DDE6F0] bg-white px-4 py-3 text-sm font-semibold text-[#0B1B4D] outline-none transition placeholder:text-[#A2AABD] focus:border-[#1E88E5] focus:ring-4 focus:ring-[#1E88E5]/10";

const initialForm = {
  parentEmail: "",
  password: "",
};

const AuthPage = () => {
  const [showRecovery, setShowRecovery] = useState(false);
  const [form, setForm] = useState(initialForm);
  const [recoveryForm, setRecoveryForm] = useState({
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [notice, setNotice] = useState({
    type: "info",
    text: "",
  });

  const updateField = (field, value) => {
    setForm((currentForm) => ({ ...currentForm, [field]: value }));
    setNotice({ type: "info", text: "" });
  };

  const updateRecoveryField = (field, value) => {
    setRecoveryForm((currentForm) => ({ ...currentForm, [field]: value }));
    setNotice({ type: "info", text: "" });
  };

  const handleLogin = () => {
    if (!form.parentEmail.trim() || !form.password.trim()) {
      setNotice({ type: "error", text: "Isi email dan password dulu untuk login." });
      return;
    }

    const student = loginStoredAccount({
      email: form.parentEmail,
      password: form.password,
    });

    if (!student) {
      setNotice({
        type: "error",
        text: "Akun belum ketemu atau passwordnya belum cocok. Kalau belum punya akun, daftar dulu lewat halaman Jadi Adik-adik RS.",
      });
      return;
    }

    window.location.hash = "#/my-page";
  };

  const handleRecovery = () => {
    if (!recoveryForm.email.trim()) {
      setNotice({ type: "error", text: "Tulis email orang tua/wali atau email siswa dulu." });
      return;
    }

    if (recoveryForm.password.length < 6) {
      setNotice({ type: "error", text: "Password baru minimal 6 karakter." });
      return;
    }

    if (recoveryForm.password !== recoveryForm.confirmPassword) {
      setNotice({ type: "error", text: "Konfirmasi password baru belum sama." });
      return;
    }

    const account = updateStoredAccountPassword(recoveryForm.email, recoveryForm.password);

    if (!account) {
      setNotice({
        type: "error",
        text: "Akun belum ditemukan di perangkat ini. Untuk MVP, coba daftar ulang dulu.",
      });
      return;
    }

    setShowRecovery(false);
    setForm((currentForm) => ({
      ...currentForm,
      parentEmail: recoveryForm.email,
      password: "",
    }));
    setNotice({ type: "success", text: "Password berhasil diganti. Sekarang coba login lagi." });
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (showRecovery) {
      handleRecovery();
      return;
    }

    handleLogin();
  };

  return (
    <main className="min-h-svh overflow-hidden bg-[#EAF5FF]">
      <Navbar surface="blue" />

      <section className="mx-auto grid w-full gap-8 px-5 py-12 font-['Poppins',ui-sans-serif] text-[#0B1B4D] sm:px-8 min-[900px]:grid-cols-[0.9fr_1.1fr] min-[920px]:px-[clamp(40px,7vw,96px)]">
        <div className="self-center">
          <p className="m-0 text-sm font-extrabold uppercase text-[#26A69A]">Entering Dashboard</p>
          <h1 className="mt-3 mb-4 text-[clamp(2.2rem,4vw,4.1rem)] font-extrabold leading-tight">
            Masuk ke My Page Rumaisa
          </h1>
          <p className="m-0 max-w-[520px] text-base font-medium leading-[1.8] text-[#4F5565]">
            Login untuk melihat jadwal kelas, reminder email, materi belajar, dan perkembangan Adik.
          </p>

          <a
            className="mt-7 inline-flex items-center gap-2 rounded-[10px] bg-[#26A69A] px-6 py-3 text-sm font-extrabold text-white no-underline shadow-[0_14px_28px_rgba(38,166,154,0.22)] transition hover:bg-[#208E83]"
            href="#/teacher"
          >
            Teacher Page
            <ArrowIcon />
          </a>
        </div>

        <form
          className="rounded-[10px] border border-[#DDEAF6] bg-white p-7 shadow-[0_18px_44px_rgba(11,27,77,0.08)]"
          onSubmit={handleSubmit}
        >
          <div className="mb-6 rounded-[10px] bg-[#F3F8FD] p-5">
            <p className="m-0 text-sm font-extrabold uppercase text-[#26A69A]">
              Student Login
            </p>
            <h2 className="mt-2 mb-0 text-2xl font-extrabold text-[#0B1B4D]">
              Masuk ke akun My Page
            </h2>
          </div>

          {showRecovery ? (
            <div>
              <p className="mb-5 mt-0 text-sm font-semibold leading-[1.7] text-[#596273]">
                Masukkan email yang pernah dipakai, lalu buat password baru untuk akun My Page.
              </p>
              <div className="grid gap-4">
                <label className="grid gap-2 text-sm font-extrabold">
                  Email Akun
                  <input
                    className={fieldClass}
                    placeholder="Email orang tua/wali atau siswa"
                    type="email"
                    value={recoveryForm.email}
                    onChange={(event) => updateRecoveryField("email", event.target.value)}
                  />
                </label>
                <label className="grid gap-2 text-sm font-extrabold">
                  Password Baru
                  <input
                    className={fieldClass}
                    placeholder="Minimal 6 karakter"
                    type="password"
                    value={recoveryForm.password}
                    onChange={(event) => updateRecoveryField("password", event.target.value)}
                  />
                </label>
                <label className="grid gap-2 text-sm font-extrabold">
                  Ulangi Password Baru
                  <input
                    className={fieldClass}
                    placeholder="Tulis ulang password baru"
                    type="password"
                    value={recoveryForm.confirmPassword}
                    onChange={(event) => updateRecoveryField("confirmPassword", event.target.value)}
                  />
                </label>
              </div>
            </div>
          ) : (
            <>
              <a
                className="mb-5 inline-flex w-full items-center justify-center gap-2 rounded-[10px] border border-[#BDEBE7] bg-[#EFFFFD] px-6 py-3 text-sm font-extrabold text-[#26A69A] no-underline transition hover:bg-[#E8FAF8]"
                href="#/jadi-anak"
              >
                Belum punya akun? Daftar dulu
                <ArrowIcon />
              </a>

              <div className="grid gap-4">
                <label className="grid gap-2 text-sm font-extrabold">
                  Email Akun
                  <input
                    className={fieldClass}
                    placeholder="Email orang tua/wali atau siswa"
                    type="email"
                    value={form.parentEmail}
                    onChange={(event) => updateField("parentEmail", event.target.value)}
                  />
                </label>
                <label className="grid gap-2 text-sm font-extrabold">
                  Password
                  <input
                    className={fieldClass}
                    placeholder="Masukkan password"
                    type="password"
                    value={form.password}
                    onChange={(event) => updateField("password", event.target.value)}
                  />
                </label>
              </div>
            </>
          )}

          {notice.text && (
            <p className={`mt-5 rounded-[8px] border px-4 py-3 text-sm font-extrabold ${
              notice.type === "error"
                ? "border-[#F8C9DA] bg-[#FFF7FA] text-[#D95786]"
                : "border-[#BDEBE7] bg-[#EFFFFD] text-[#26A69A]"
            }`}
            >
              {notice.text}
            </p>
          )}

          <button
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-[10px] bg-[#1E88E5] px-6 py-3.5 text-sm font-extrabold text-white shadow-[0_14px_28px_rgba(30,136,229,0.22)] transition hover:bg-[#176FBD]"
            type="submit"
          >
            {showRecovery ? "Simpan Password Baru" : "Login ke My Page"}
            <ArrowIcon />
          </button>

          <button
            className="mt-4 w-full text-center text-sm font-extrabold text-[#26A69A] transition hover:text-[#208E83]"
            type="button"
            onClick={() => {
              setShowRecovery((currentValue) => !currentValue);
              setNotice({ type: "info", text: "" });
            }}
          >
            {showRecovery ? "Kembali ke login" : "Lupa akun / password?"}
          </button>
        </form>
      </section>

      <Footer />
    </main>
  );
};

export default AuthPage;
