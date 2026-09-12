import { getTeacherData } from "./teacherStorage.js";

export const dateKey = (date) => new Date(date.getTime() + 9 * 3600000).toISOString().slice(0, 10);
const classWeekday = 6;
const classWeeks = [2, 4];

const getNthWeekdayOfMonth = (year, month, weekday, nth) => {
  const firstDay = new Date(Date.UTC(year, month, 1));
  const offset = (weekday - firstDay.getUTCDay() + 7) % 7;

  // 10.00 KST is 01.00 UTC, regardless of the visitor's device timezone.
  return new Date(Date.UTC(year, month, 1 + offset + (nth - 1) * 7, 1));
};

export const getUpcomingClassDates = (fromDate = new Date(), limit = 4, schedule = getTeacherData().schedule ?? []) => {
  const dates = [];
  const seoulDate = new Date(fromDate.getTime() + 9 * 60 * 60 * 1000);
  let monthCursor = seoulDate.getUTCMonth();
  let yearCursor = seoulDate.getUTCFullYear();

  while (dates.length < limit) {
    classWeeks.forEach((week) => {
      const classDate = getNthWeekdayOfMonth(yearCursor, monthCursor, classWeekday, week);

      if (classDate >= fromDate && !schedule.some((item) => item.originalDate === dateKey(classDate))) {
        classDate.title = "Pertemuan rutin";
        classDate.time = "10.00 - 12.00 KST";
        classDate.location = "Masjid Al-Falah Seoul";
        classDate.end = new Date(classDate.getTime() + 2 * 3600000);
        dates.push(classDate);
      }
    });

    monthCursor += 1;
    if (monthCursor > 11) {
      monthCursor = 0;
      yearCursor += 1;
    }
  }

  schedule.filter((item) => !item.cancelled).forEach((item) => {
    const date = new Date(`${item.date}T${item.start}:00+09:00`);
    if (date >= fromDate) {
      date.title = item.title;
      date.time = `${item.start} - ${item.end} KST`;
      date.location = item.location;
      date.end = new Date(`${item.date}T${item.end}:00+09:00`);
      dates.push(date);
    }
  });
  return dates.sort((a, b) => a - b).slice(0, limit);
};

export const formatClassDate = (date) =>
  new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Seoul",
  }).format(date);

export const getReminderDate = (date) => {
  const reminder = new Date(date);
  reminder.setUTCDate(reminder.getUTCDate() - 1);
  reminder.setUTCHours(10, 0, 0, 0);

  return reminder;
};

export const formatReminderDate = (date) =>
  `${formatClassDate(date)}, 19.00 KST`;
