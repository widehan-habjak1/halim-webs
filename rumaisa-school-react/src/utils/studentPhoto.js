const defaultPhotos = {
  Perempuan: new URL("../assets/student-muslimah.jpeg", import.meta.url).href,
  "Laki-laki": new URL("../assets/student-muslim.jpeg", import.meta.url).href,
};
const neutralPhoto = new URL("../assets/student-avatar-neutral.svg", import.meta.url).href;

// Older registrations copied this demo photo, including Vite's production hash.
const legacyDemoPhoto = /(?:^|\/)rs-img-8313(?:-[^/?#]+)?\.jpe?g(?:[?#].*)?$/i;

export const getStudentPhoto = (student) => {
  if (student?.photo && !legacyDemoPhoto.test(student.photo)) {
    return student.photo;
  }

  const gender = student?.gender || student?.registration?.gender;
  return defaultPhotos[gender] || neutralPhoto;
};
