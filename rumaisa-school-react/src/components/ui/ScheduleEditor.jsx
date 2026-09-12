import { useState } from "react";
import { dateKey, formatClassDate, getUpcomingClassDates } from "../../utils/classSchedule.js";
import { getTeacherData, saveTeacherData } from "../../utils/teacherStorage.js";

const empty = { title: "", date: "", start: "10:00", end: "12:00", location: "Masjid Al-Falah Seoul", originalDate: "", cancelled: false };
const input = "w-full rounded-[8px] border border-[#DDE6F0] bg-white p-3 text-sm";

export default function ScheduleEditor() {
  const [schedule, setSchedule] = useState(() => getTeacherData().schedule ?? []);
  const [draft, setDraft] = useState(empty);
  const [notice, setNotice] = useState("");
  const persist = (next) => {
    try {
      saveTeacherData({ ...getTeacherData(), schedule: next });
      setSchedule(next);
      setNotice("Jadwal tersimpan.");
      return true;
    } catch {
      setNotice("Jadwal gagal disimpan. Coba lagi.");
      return false;
    }
  };
  const edit = (date) => {
    const existing = schedule.find((item) => item.originalDate === dateKey(date) || (!item.cancelled && item.date === dateKey(date)));
    setDraft(existing ?? { ...empty, title: "Pertemuan Rumaisa", date: dateKey(date), originalDate: dateKey(date) });
    setNotice("");
  };
  return <section className="rounded-[8px] border border-[#DDEAF6] bg-white p-6">
    <h2 className="mb-5 text-2xl font-extrabold">Jadwal Pertemuan</h2>
    <form className="grid gap-4 sm:grid-cols-2" onSubmit={(event) => {
      event.preventDefault();
      if (draft.end <= draft.start) { setNotice("Jam selesai harus setelah jam mulai."); return; }
      const item = { ...draft, title: draft.title.trim(), location: draft.location.trim(), id: draft.id ?? crypto.randomUUID() };
      if (!item.title || !item.location) { setNotice("Lengkapi nama kegiatan dan lokasi."); return; }
      if (persist([...schedule.filter((row) => row.id !== item.id && (!item.originalDate || row.originalDate !== item.originalDate)), item])) setDraft(empty);
    }}>
      {[["title", "Nama kegiatan", "text"], ["date", "Tanggal (KST)", "date"], ["start", "Jam mulai (KST)", "time"], ["end", "Jam selesai (KST)", "time"], ["location", "Lokasi", "text"]].map(([key, label, type]) => <label key={key} className="grid gap-2 text-sm font-bold">{label}<input className={input} type={type} required value={draft[key]} onChange={(event) => setDraft({ ...draft, [key]: event.target.value })} /></label>)}
      {draft.originalDate && <label className="flex items-center gap-2"><input type="checkbox" checked={draft.cancelled} onChange={(event) => setDraft({ ...draft, cancelled: event.target.checked })} />Batalkan pertemuan ini</label>}
      <div className="flex gap-3 sm:col-span-2"><button className="rounded-[8px] bg-[#1E88E5] px-5 py-3 font-bold text-white">Simpan Jadwal</button><button type="button" className="px-4" onClick={() => setDraft(empty)}>Event Baru</button></div>
    </form>
    {notice && <p role="status" className="mt-4">{notice}</p>}
    <div className="mt-6 divide-y divide-[#DDEAF6]">
      {getUpcomingClassDates(new Date(), 8, schedule).map((date) => <div key={date.toISOString()} className="flex flex-wrap items-center justify-between gap-3 py-4"><div><strong>{date.title}</strong><p>{formatClassDate(date)} · {date.time}</p><p className="text-sm text-[#596273]">{date.location}</p></div><button type="button" className="font-bold text-[#1E88E5]" onClick={() => edit(date)}>Edit Pertemuan</button></div>)}
    </div>
    {schedule.map((item) => <div key={item.id} className="flex flex-wrap justify-between gap-3 border-t py-3"><span>{item.title} · {item.date}{item.cancelled ? " · Dibatalkan" : " · Jadwal khusus"}</span><button type="button" className="text-[#D95786]" onClick={() => persist(schedule.filter((row) => row.id !== item.id))}>{item.originalDate ? "Pulihkan jadwal rutin" : "Hapus event"}</button></div>)}
  </section>;
}
