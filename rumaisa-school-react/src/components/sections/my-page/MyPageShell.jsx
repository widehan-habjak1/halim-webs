import { useEffect, useMemo, useState } from "react";
import {
  dashboardIcons,
  myPageHero,
  quickStats,
  reminderSettings,
  sidebarMenu,
  studentProfile,
  toneClasses,
} from "../../../content/myPageContent.js";
import { clearStoredStudent, getStoredStudent, saveStoredStudent, saveStoredStudentPhoto } from "../../../utils/authStorage.js";
import { getStudentPhoto } from "../../../utils/studentPhoto.js";
import {
  formatClassDate,
  formatReminderDate,
  getReminderDate,
  getUpcomingClassDates,
} from "../../../utils/classSchedule.js";
import { getTeacherData, subscribeTeacherDataChanges } from "../../../utils/teacherStorage.js";
import ArrowIcon from "../../ui/ArrowIcon.jsx";
import Icon from "../../ui/Icon.jsx";

const reminderKey = "rumaisa-reminder-settings";

const panelTitles = {
  Beranda: "Ruang Adik-adik dalam belajar",
  Jadwal: "Jadwal & Reminder",
  Materi: "Materi Belajar",
  Progress: "Perkembangan Belajar",
  Profil: "Profil Siswa",
};

const fieldClass =
  "w-full rounded-[8px] border border-[#DDE6F0] bg-white px-4 py-3 text-sm font-semibold text-[#0B1B4D] outline-none transition focus:border-[#1E88E5] focus:ring-4 focus:ring-[#1E88E5]/10";

const getStoredJson = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
};

const ProgressBar = ({ percent, tone = "blue" }) => {
  const toneClass = toneClasses[tone];

  return (
    <div className="h-2 overflow-hidden rounded-full bg-[#E9EEF5]">
      <div className={`h-full rounded-full ${toneClass.bar}`} style={{ width: `${percent}%` }} />
    </div>
  );
};

const BookLineIcon = ({ className = "" }) => (
  <svg className={`h-5 w-5 shrink-0 ${className}`} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M5 19.5V5.2C5 4 6 3 7.2 3H19v14H7.2A2.2 2.2 0 0 0 5 19.2" />
    <path d="M5 19.5A2.5 2.5 0 0 1 7.5 17H19v4H7.5A2.5 2.5 0 0 1 5 19.5Z" />
  </svg>
);

const ProgressStatusIcon = ({ className = "" }) => (
  <svg className={`h-5 w-5 shrink-0 ${className}`} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12ZM20 12C20 16.4183 16.4183 20 12 20C7.58172 20 4 16.4183 4 12C4 7.58172 7.58172 4 12 4C16.4183 4 20 7.58172 20 12ZM12 12V6C15.3137 6 18 8.68629 18 12H12Z" />
  </svg>
);

const FileMaterialIcon = ({ className = "" }) => (
  <svg className={`h-6 w-6 shrink-0 ${className}`} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M14 2L20 8V21C20 21.5523 19.5523 22 19 22H5C4.44772 22 4 21.5523 4 21V3C4 2.44772 4.44772 2 5 2H14ZM13 4H6V20H18V9H13V4ZM8 13H16V15H8V13ZM8 17H13V19H8V17Z" />
  </svg>
);

const SidebarIcon = ({ item, isActive }) => {
  const iconClass = isActive ? "text-[#1E88E5]" : "text-[#26A69A]";

  if (item.label === "Materi") {
    return <BookLineIcon className={iconClass} />;
  }

  if (item.label === "Progress") {
    return <ProgressStatusIcon className={iconClass} />;
  }

  return <Icon className={`h-5 w-5 ${isActive ? "bg-[#1E88E5]" : "bg-[#26A69A]"}`} src={item.icon} />;
};

const MyPageShell = () => {
  const storedStudent = getStoredStudent();
  const initialProfile = storedStudent ? { ...studentProfile, ...storedStudent } : studentProfile;
  const initialTeacherData = getTeacherData();
  const [activePanel, setActivePanel] = useState("Beranda");
  const [profile, setProfile] = useState(initialProfile);
  const profilePhoto = getStudentPhoto(profile);
  const [profileDraft, setProfileDraft] = useState(initialProfile);
  const [teacherData, setTeacherData] = useState(initialTeacherData);
  const [reminderDraft, setReminderDraft] = useState(() =>
    getStoredJson(reminderKey, {
      parent: true,
      student: true,
    }),
  );
  const [notice, setNotice] = useState("");
  const [isPhotoModalOpen, setIsPhotoModalOpen] = useState(false);
  const [nextClassDate, ...upcomingDates] = useMemo(() => getUpcomingClassDates(new Date(), 4, teacherData.schedule ?? []), [teacherData.schedule]);
  const reminderDate = getReminderDate(nextClassDate);
  const currentMaterials = teacherData.materialsByClass[profile.className] ?? teacherData.materialsByClass["Kelas Tengah"];
  const visibleAnnouncements = teacherData.announcements.filter((item) =>
    !item.className || item.className === "Semua Kelas" || item.className === profile.className,
  );
  const dynamicStats = quickStats.map((stat) => {
    if (stat.label === "Kelas Saya") {
      return { ...stat, value: profile.className, helper: profile.age };
    }

    return stat;
  });

  useEffect(() => {
    localStorage.setItem(reminderKey, JSON.stringify(reminderDraft));
  }, [reminderDraft]);

  useEffect(() => subscribeTeacherDataChanges(setTeacherData), []);

  useEffect(() => {
    if (!notice) {
      return undefined;
    }

    const noticeTimer = window.setTimeout(() => {
      setNotice("");
    }, 2500);

    return () => window.clearTimeout(noticeTimer);
  }, [notice]);

  const handleProfileSave = (event) => {
    event.preventDefault();
    const nextProfile = { ...profile, ...profileDraft };

    setProfile(nextProfile);
    saveStoredStudent(nextProfile);
    setNotice("Profil siswa tersimpan. Navbar juga ikut diperbarui.");
  };

  const handlePhotoUpload = (event) => {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      try {
        const nextProfile = saveStoredStudentPhoto(profile, reader.result);
        setProfile(nextProfile);
        setProfileDraft(nextProfile);
        setIsPhotoModalOpen(false);
        setNotice("Foto profil berhasil diganti.");
      } catch {
        setIsPhotoModalOpen(false);
        setNotice("Foto belum tersimpan. Coba gambar dengan ukuran file lebih kecil.");
      }
    };

    reader.readAsDataURL(file);
  };

  const handleLogout = () => {
    clearStoredStudent();
    window.location.hash = "#/auth";
  };

  const shouldShow = (panelName) => activePanel === "Beranda" || activePanel === panelName;

  return (
    <section className="mx-auto grid w-full gap-6 px-5 py-8 font-['Poppins',ui-sans-serif] text-[#0B1B4D] sm:px-8 min-[920px]:px-[clamp(40px,7vw,96px)] min-[1020px]:grid-cols-[280px_minmax(0,1fr)]">
      <aside className="rounded-[10px] border border-[#DDEAF6] bg-white p-6 shadow-[0_16px_40px_rgba(11,27,77,0.06)]">
        <div className="flex items-center gap-4">
          <button
            className="group relative h-20 w-20 shrink-0 rounded-full border-[6px] border-[#EAF5FF] p-0"
            type="button"
            onClick={() => setIsPhotoModalOpen(true)}
            aria-label="Ganti foto profil"
          >
            <img
              className="h-full w-full rounded-full object-cover object-center"
              src={profilePhoto}
              alt={profile.name}
            />
            <span className="absolute inset-0 grid place-items-center rounded-full bg-[#0B1B4D]/55 text-[10px] font-extrabold text-white opacity-0 transition group-hover:opacity-100">
              Ganti
            </span>
          </button>
          <div>
            <p className="m-0 text-xs font-extrabold uppercase text-[#26A69A]">My Page</p>
            <h1 className="m-0 text-xl font-extrabold leading-tight">{profile.nickname}</h1>
            <p className="m-0 text-sm font-semibold text-[#596273]">{profile.className}</p>
          </div>
        </div>

        <nav className="mt-7 grid gap-2" aria-label="Menu My Page">
          {sidebarMenu.map((item) => (
            <button
              className={`flex items-center gap-3 rounded-[8px] px-4 py-3 text-left text-sm font-extrabold transition ${
                activePanel === item.label
                  ? "bg-[#EEF6FF] text-[#1E88E5]"
                  : "text-[#596273] hover:bg-[#F5F7FA]"
              }`}
              key={item.label}
              type="button"
              onClick={() => setActivePanel(item.label)}
            >
              <SidebarIcon item={item} isActive={activePanel === item.label} />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="mt-7 rounded-[10px] bg-[#F8FCF5] p-5">
          <p className="m-0 text-xs font-extrabold uppercase text-[#43A047]">Kontak Reminder</p>
          <p className="mt-3 mb-1 break-words text-sm font-extrabold">{profile.parentEmail}</p>
          <p className="m-0 break-words text-sm font-semibold text-[#596273]">{profile.studentEmail}</p>
        </div>

        <button
          className="mt-4 w-full rounded-[8px] border border-[#DDE6F0] bg-white px-4 py-3 text-sm font-extrabold text-[#596273]"
          type="button"
          onClick={handleLogout}
        >
          Logout
        </button>
      </aside>

      <div className="grid gap-6">
        <div className="grid items-center gap-6 overflow-hidden rounded-[10px] bg-[#DDF0FF] p-7 min-[840px]:grid-cols-[minmax(0,1fr)_minmax(260px,420px)] min-[840px]:pr-8">
          <div className="min-w-0">
            <p className="m-0 text-sm font-extrabold uppercase text-[#26A69A]">Dashboard Rumaisa School</p>
            <h2 className="mt-3 mb-3 max-w-[620px] text-[clamp(2rem,2.45vw,2.65rem)] font-extrabold leading-tight">
              {myPageHero.title.replace("Zakiy", profile.nickname)}
            </h2>
            <p className="m-0 max-w-[640px] text-base font-medium leading-[1.75] text-[#4F5565]">
              {panelTitles[activePanel]}. {myPageHero.copy}
            </p>
          </div>
          <img
            className="max-h-72 w-auto max-w-full justify-self-center rounded-[10px] object-contain object-center shadow-[0_14px_34px_rgba(11,27,77,0.1)] min-[840px]:max-h-[340px] min-[1100px]:max-h-[380px]"
            src={profilePhoto}
            alt={profile.name}
          />
        </div>

        {notice && (
          <div className="rounded-[10px] border border-[#BDEBE7] bg-[#EFFFFD] px-5 py-4 text-sm font-extrabold text-[#26A69A]">
            {notice}
          </div>
        )}

        {shouldShow("Beranda") && (
          <div className="grid gap-4 min-[820px]:grid-cols-2">
            {dynamicStats.map((stat) => {
              const tone = toneClasses[stat.tone];

              return (
                <article className="rounded-[10px] border border-[#E6EDF4] bg-white p-5 shadow-[0_14px_32px_rgba(11,27,77,0.055)]" key={stat.label}>
                  <span className={`grid h-12 w-12 place-items-center rounded-2xl ${tone.soft}`}>
                    <Icon className={`h-7 w-7 ${tone.icon}`} src={stat.icon} />
                  </span>
                  <p className="mt-4 mb-1 text-sm font-extrabold text-[#596273]">{stat.label}</p>
                  <h3 className={`m-0 text-xl font-extrabold ${tone.text}`}>{stat.value}</h3>
                  <p className="mt-1 mb-0 text-sm font-semibold text-[#596273]">{stat.helper}</p>
                </article>
              );
            })}
          </div>
        )}

        {shouldShow("Jadwal") && (
          <div className="grid gap-6 min-[960px]:grid-cols-[1fr_0.82fr]">
            <article className="rounded-[10px] border border-[#E6EDF4] bg-white p-6 shadow-[0_14px_32px_rgba(11,27,77,0.055)]">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="m-0 text-sm font-extrabold uppercase text-[#26A69A]">Jadwal Berikutnya</p>
                  <h3 className="mt-3 mb-2 text-2xl font-extrabold">{formatClassDate(nextClassDate)}</h3>
                  <p className="m-0 text-sm font-semibold text-[#596273]">{nextClassDate.time}, {nextClassDate.location}</p>
                </div>
                <span className="rounded-full bg-[#EEF6FF] px-4 py-2 text-sm font-extrabold text-[#1E88E5]">
                  {nextClassDate.title}
                </span>
              </div>

              <div className="mt-6 grid gap-3">
                {upcomingDates.map((date) => (
                  <div className="flex items-center justify-between gap-4 rounded-[8px] bg-[#F5F7FA] px-4 py-3" key={date.toISOString()}>
                    <span className="text-sm font-extrabold text-[#25304F]">{formatClassDate(date)}</span>
                    <span className="text-xs font-bold text-[#596273]">{date.title} · {date.time} · {date.location}</span>
                  </div>
                ))}
              </div>
            </article>

            <article className="rounded-[10px] border border-[#BDEBE7] bg-[#EFFFFD] p-6 shadow-[0_14px_32px_rgba(11,27,77,0.055)]">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white">
                <Icon className="h-7 w-7 bg-[#26A69A]" src={dashboardIcons.contactIcon} />
              </span>
              <h3 className="mt-4 mb-2 text-2xl font-extrabold">Reminder Email</h3>
              <p className="m-0 text-sm font-semibold leading-[1.7] text-[#596273]">{reminderSettings.status}</p>
              <p className="mt-4 mb-0 text-sm font-extrabold text-[#26A69A]">
                Jadwal kirim: {formatReminderDate(reminderDate)}
              </p>
              <div className="mt-5 grid gap-3">
                <label className="flex items-center gap-3 rounded-[8px] bg-white px-4 py-3 text-sm font-bold text-[#25304F]">
                  <input
                    checked={reminderDraft.parent}
                    type="checkbox"
                    onChange={(event) => setReminderDraft((currentDraft) => ({ ...currentDraft, parent: event.target.checked }))}
                  />
                  {profile.parentEmail}
                </label>
                <label className="flex items-center gap-3 rounded-[8px] bg-white px-4 py-3 text-sm font-bold text-[#25304F]">
                  <input
                    checked={reminderDraft.student}
                    type="checkbox"
                    onChange={(event) => setReminderDraft((currentDraft) => ({ ...currentDraft, student: event.target.checked }))}
                  />
                  {profile.studentEmail}
                </label>
              </div>
              <p className="mt-5 mb-0 rounded-[8px] bg-white px-4 py-3 text-sm font-bold leading-[1.7] text-[#596273]">
                Reminder otomatis akan dikirim oleh sistem sesuai jadwal kelas.
              </p>
            </article>
          </div>
        )}

        {shouldShow("Materi") && (
          <div className="grid gap-6 min-[960px]:grid-cols-[1fr_0.78fr]">
            <section className="rounded-[10px] border border-[#E6EDF4] bg-white p-6 shadow-[0_14px_32px_rgba(11,27,77,0.055)]">
              <h3 className="m-0 text-2xl font-extrabold">Materi Belajar</h3>
              <div className="mt-5 grid gap-4">
                {currentMaterials.map((material) => {
                  const tone = toneClasses[material.tone];
                  const target = Number(material.target) || 1;
                  const progress = Math.min(target, Number(material.current) || 0);
                  const progressPercent = Math.round((progress / target) * 100);
                  const isComplete = progress >= target;

                  return (
                    <article className={`rounded-[10px] border p-5 ${tone.border} ${tone.bg}`} key={material.title}>
                      <div className="flex items-start justify-between gap-4">
                        <div className={material.type === "file" ? "flex min-w-0 gap-4" : ""}>
                          {material.type === "file" && (
                            <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-[10px] bg-white ${tone.text}`}>
                              <FileMaterialIcon />
                            </span>
                          )}
                          <div className="min-w-0">
                          <h4 className="m-0 text-lg font-extrabold">{material.title}</h4>
                          <p className="mt-2 mb-0 text-sm font-semibold leading-[1.65] text-[#596273]">{material.copy}</p>
                            {material.type === "file" && (
                              <p className="mt-3 mb-0 inline-flex rounded-full bg-white px-3 py-1 text-xs font-extrabold text-[#596273]">
                                {material.fileName} - {material.fileMeta}
                              </p>
                            )}
                          </div>
                        </div>
                        <span className={`shrink-0 text-sm font-extrabold ${tone.text}`}>
                          {progress}/{material.target || target} {material.unit}
                        </span>
                      </div>
                      <div className="mt-4">
                        <ProgressBar percent={progressPercent} tone={material.tone} />
                      </div>
                      <div className="mt-4 flex flex-wrap items-center gap-2">
                        <span className={`rounded-[8px] border bg-white px-4 py-2 text-sm font-extrabold ${tone.border} ${tone.text}`}>
                          {isComplete ? "Selesai dinilai" : "Dinilai Ustadzah"}
                        </span>
                        {material.type === "file" && (
                          <button
                            className={`rounded-[8px] border bg-white px-4 py-2 text-sm font-extrabold ${tone.border} ${tone.text}`}
                            type="button"
                            onClick={() => {
                              if (material.fileUrl) {
                                window.open(material.fileUrl, "_blank", "noopener,noreferrer");
                                return;
                              }

                              setNotice("Eh bentar, aku lupa buku materinya dimana :) coba tanya ustadzahmu untuk buku materi.");
                            }}
                          >
                            Buka File
                          </button>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>

            <section className="rounded-[10px] border border-[#E6EDF4] bg-white p-6 shadow-[0_14px_32px_rgba(11,27,77,0.055)]">
              <h3 className="m-0 text-2xl font-extrabold">Pengumuman</h3>
              <div className="mt-5 grid gap-4">
                {visibleAnnouncements.map((item, index) => (
                  <article className="rounded-[10px] bg-[#F5F7FA] p-5" key={`${item.title}-${item.date}-${index}`}>
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="m-0 text-xs font-extrabold uppercase text-[#26A69A]">{item.date}</p>
                      {item.className && (
                        <span className="rounded-full bg-white px-2 py-1 text-[10px] font-extrabold uppercase text-[#596273]">
                          {item.className}
                        </span>
                      )}
                    </div>
                    <h4 className="mt-2 mb-2 text-base font-extrabold">{item.title}</h4>
                    <p className="m-0 text-sm font-semibold leading-[1.65] text-[#596273]">{item.copy}</p>
                  </article>
                ))}
                {!visibleAnnouncements.length && (
                  <p className="m-0 rounded-[10px] bg-[#F5F7FA] p-5 text-sm font-semibold leading-[1.7] text-[#596273]">
                    Belum ada pengumuman untuk {profile.className}.
                  </p>
                )}
              </div>
            </section>
          </div>
        )}

        {shouldShow("Progress") && (
          <section className="rounded-[10px] border border-[#E6EDF4] bg-white p-6 shadow-[0_14px_32px_rgba(11,27,77,0.055)]">
            <h3 className="m-0 text-2xl font-extrabold">Perkembangan Belajar</h3>
            <div className="mt-5 grid gap-4 min-[760px]:grid-cols-3">
              {teacherData.learningProgress.map((item) => {
                const tone = toneClasses[item.tone];

                return (
                  <article className="rounded-[10px] bg-[#F5F7FA] p-5" key={item.label}>
                    <div className="mb-4 flex items-center justify-between">
                      <span className="text-sm font-extrabold text-[#596273]">{item.label}</span>
                      <strong className={`text-lg ${tone.text}`}>{item.value}</strong>
                    </div>
                    <ProgressBar percent={item.percent} tone={item.tone} />
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {shouldShow("Profil") && (
          <form
            className="rounded-[10px] border border-[#E6EDF4] bg-white p-6 shadow-[0_14px_32px_rgba(11,27,77,0.055)]"
            onSubmit={handleProfileSave}
          >
            <h3 className="m-0 text-2xl font-extrabold">Profil Siswa</h3>
            <div className="mt-5 grid gap-4 min-[760px]:grid-cols-2">
              <label className="grid gap-2 text-sm font-extrabold">
                Nama Lengkap
                <input
                  className={fieldClass}
                  value={profileDraft.name}
                  onChange={(event) => setProfileDraft((currentDraft) => ({ ...currentDraft, name: event.target.value }))}
                />
              </label>
              <label className="grid gap-2 text-sm font-extrabold">
                Nama Panggilan
                <input
                  className={fieldClass}
                  value={profileDraft.nickname}
                  onChange={(event) => setProfileDraft((currentDraft) => ({ ...currentDraft, nickname: event.target.value }))}
                />
              </label>
              <label className="grid gap-2 text-sm font-extrabold">
                Email Orang Tua
                <input
                  className={fieldClass}
                  type="email"
                  value={profileDraft.parentEmail}
                  onChange={(event) => setProfileDraft((currentDraft) => ({ ...currentDraft, parentEmail: event.target.value }))}
                />
              </label>
              <label className="grid gap-2 text-sm font-extrabold">
                Email Siswa
                <input
                  className={fieldClass}
                  type="email"
                  value={profileDraft.studentEmail}
                  onChange={(event) => setProfileDraft((currentDraft) => ({ ...currentDraft, studentEmail: event.target.value }))}
                />
              </label>
            </div>
            <button className="mt-6 inline-flex items-center gap-2 rounded-[8px] bg-[#1E88E5] px-5 py-3 text-sm font-extrabold text-white" type="submit">
              Simpan Profil
              <ArrowIcon />
            </button>
          </form>
        )}
      </div>

      {isPhotoModalOpen && (
        <div className="fixed inset-0 z-40 grid place-items-center bg-[#0B1B4D]/35 px-4 font-['Poppins',ui-sans-serif]">
          <div className="w-[min(420px,100%)] rounded-[10px] bg-white p-6 text-[#0B1B4D] shadow-[0_24px_70px_rgba(11,27,77,0.24)]">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="m-0 text-xs font-extrabold uppercase text-[#26A69A]">Foto Profil</p >
                <h3 className="mt-2 mb-1 text-2xl font-extrabold">Ganti foto siswa</h3>
                <p className="m-0 text-sm font-semibold leading-[1.7] text-[#596273]">
                  Pilih file gambar dari device untuk menjadi foto profilmu.
                </p>
              </div>
              <button
                className="grid h-9 w-9 place-items-center rounded-full bg-[#F5F7FA] text-lg font-extrabold text-[#596273]"
                type="button"
                onClick={() => setIsPhotoModalOpen(false)}
                aria-label="Tutup popup upload foto"
              >
                x
              </button>
            </div>

            <div className="mt-6 flex items-center gap-4 rounded-[10px] bg-[#EAF5FF] p-4">
              <img
                className="h-20 w-20 rounded-full border-[6px] border-white object-cover object-center"
                src={profilePhoto}
                alt={profile.name}
              />
              <div>
                <p className="m-0 text-sm font-extrabold">{profile.nickname}</p>
                <p className="m-0 text-sm font-semibold text-[#596273]">{profile.className}</p>
              </div>
            </div>

            <label className="mt-5 grid cursor-pointer place-items-center rounded-[10px] border-2 border-dashed border-[#B3E5FC] bg-[#F8FCFF] px-5 py-7 text-center text-sm font-extrabold text-[#1E88E5]">
              Upload Foto Baru
              <input className="sr-only" accept="image/*" type="file" onChange={handlePhotoUpload} />
            </label>
          </div>
        </div>
      )}
    </section>
  );
};

export default MyPageShell;
