import { useEffect, useState } from "react";
import { RiArrowRightLine, RiCalendarEventLine, RiCloseLine, RiMapPinLine } from "@remixicon/react";
import boyAvatar from "../../assets/student-muslim.jpeg";
import girlAvatar from "../../assets/student-muslimah.jpeg";
import { formatClassDate, getUpcomingClassDates } from "../../utils/classSchedule.js";
import { subscribeTeacherDataChanges } from "../../utils/teacherStorage.js";

const dismissalKey = "rumaisa-dismissed-class-reminder";
const readDismissedDate = () => {
  try {
    return sessionStorage.getItem(dismissalKey);
  } catch {
    return null;
  }
};

const ClassReminder = ({ floating = false }) => {
  const [now, setNow] = useState(() => new Date());
  const [dismissedDate, setDismissedDate] = useState(readDismissedDate);
  const meeting = getUpcomingClassDates(new Date(now.getTime() - 86400000), 100).find((date) => date.end > now);
  const meetingKey = `${meeting.toISOString()}-${meeting.title}-${meeting.time}`;
  const isInProgress = now >= meeting;

  useEffect(() => {
    const refresh = () => setNow(new Date());
    const timer = window.setInterval(refresh, 60000);
    window.addEventListener("focus", refresh);
    const unsubscribe = subscribeTeacherDataChanges(refresh);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("focus", refresh);
      unsubscribe();
    };
  }, []);

  const dismiss = () => {
    setDismissedDate(meetingKey);
    try {
      sessionStorage.setItem(dismissalKey, meetingKey);
    } catch {
      // Dismissal still works for this page when storage is unavailable.
    }
  };

  if (floating && dismissedDate === meetingKey) return null;

  return (
    <aside
      aria-label="Pengingat pertemuan Rumaisa"
      aria-live="polite"
      className={`${floating ? "fixed right-3 bottom-3 z-30 w-[calc(100%-24px)] max-w-[420px] sm:right-6 sm:bottom-6" : "w-full"} rounded-[10px] border border-[#DDEAF6] bg-white p-5 font-['Poppins',ui-sans-serif] text-[#0B1B4D] ${floating ? "shadow-[0_14px_48px_rgba(30,88,140,0.18)]" : "shadow-[0_6px_18px_rgba(30,88,140,0.04)]"}`}
    >
      <div className="flex items-center justify-between gap-4">
        <p className="m-0 flex items-center gap-2 text-xs font-extrabold uppercase tracking-normal text-[#26A69A]">
          <RiCalendarEventLine size={18} className="shrink-0" aria-hidden="true" />
          {isInProgress ? "Kelas sedang berlangsung" : "Pertemuan berikutnya"}
        </p>
        {floating && (
          <button type="button" onClick={dismiss} aria-label="Tutup pengingat jadwal" title="Tutup pengingat jadwal" className="-mr-2 -mt-2 grid h-9 w-9 shrink-0 cursor-pointer place-items-center rounded-full text-[#667085] transition hover:bg-[#EEF6FF] hover:text-[#0B1B4D] focus-visible:outline-2 focus-visible:outline-[#1E88E5]">
            <RiCloseLine size={22} aria-hidden="true" />
          </button>
        )}
      </div>

      <div className={`mt-3 flex flex-wrap items-center gap-4 ${floating ? "" : "min-[900px]:justify-between"}`}>
        <div className="flex min-w-0 flex-1 items-center gap-3">
          {floating && (
            <div className="flex shrink-0 -space-x-3" aria-hidden="true">
              <img src={boyAvatar} alt="" className="h-11 w-11 rounded-full border-[3px] border-white object-cover" />
              <img src={girlAvatar} alt="" className="h-11 w-11 rounded-full border-[3px] border-white object-cover" />
            </div>
          )}
          <div className="min-w-0">
            <h2 className="m-0 text-base font-extrabold leading-snug sm:text-lg">{formatClassDate(meeting)}</h2>
            <p className="mt-1 mb-0 text-xs leading-5 text-[#596273]">{meeting.title}</p>
          </div>
        </div>
        <div className="inline-flex shrink-0 items-center gap-2 rounded-[8px] bg-[#EEF6FF] px-3 py-2 text-sm font-extrabold text-[#1E88E5]">
          <span className={`h-2 w-2 rounded-full ${isInProgress ? "bg-[#43A047]" : "bg-[#1E88E5]"}`} aria-hidden="true" />
          {meeting.time}
        </div>
      </div>
      <div className={`mt-4 flex flex-wrap items-center justify-between gap-3 ${floating ? "border-t border-[#E4EDF5] pt-3" : ""}`}>
        <p className="m-0 flex items-center gap-1.5 text-xs leading-5 text-[#596273]">
          <RiMapPinLine size={16} className="shrink-0 text-[#26A69A]" aria-hidden="true" />
          {meeting.location}
        </p>
        {floating ? (
          <a href="#/kelas" onClick={() => window.scrollTo({ top: 0, behavior: "instant" })} className="inline-flex min-h-9 items-center gap-2 text-xs font-bold text-[#1E88E5] no-underline hover:underline">
            Lihat Kelas <RiArrowRightLine size={16} aria-hidden="true" />
          </a>
        ) : (
          <p className="m-0 text-xs leading-5 text-[#596273]">Jangan lupa siapkan buku dan alat tulis, ya.</p>
        )}
      </div>
    </aside>
  );
};

export default ClassReminder;
