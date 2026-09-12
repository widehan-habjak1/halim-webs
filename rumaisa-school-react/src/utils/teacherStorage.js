import {
  announcements,
  learningProgress,
  materialsByClass,
} from "../content/myPageContent.js";

const teacherDataKey = "rumaisa-teacher-data";
const teacherDataEvent = "rumaisa-teacher-data-change";

export const teacherPin = "rumaisa2026";

export const defaultTeacherData = {
  announcements,
  learningProgress,
  materialsByClass,
};

const notifyTeacherDataChange = () => {
  window.dispatchEvent(new Event(teacherDataEvent));
};

export const getTeacherData = () => {
  try {
    return {
      ...defaultTeacherData,
      ...JSON.parse(localStorage.getItem(teacherDataKey)),
    };
  } catch {
    return defaultTeacherData;
  }
};

export const saveTeacherData = (data) => {
  localStorage.setItem(teacherDataKey, JSON.stringify(data));
  notifyTeacherDataChange();
};

export const subscribeTeacherDataChanges = (callback) => {
  const handleChange = () => callback(getTeacherData());

  window.addEventListener(teacherDataEvent, handleChange);
  window.addEventListener("storage", handleChange);

  return () => {
    window.removeEventListener(teacherDataEvent, handleChange);
    window.removeEventListener("storage", handleChange);
  };
};
