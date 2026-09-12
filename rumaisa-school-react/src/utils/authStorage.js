const authKey = "rumaisa-student-session";
const authEvent = "rumaisa-auth-change";
const accountsKey = "rumaisa-student-accounts";
const registrationKey = "rumaisa-registration-submitted";

const notifyAuthChange = () => {
  window.dispatchEvent(new Event(authEvent));
};

export const getStoredStudent = () => {
  try {
    return JSON.parse(localStorage.getItem(authKey));
  } catch {
    return null;
  }
};

export const saveStoredStudent = (student) => {
  localStorage.setItem(authKey, JSON.stringify(student));
  notifyAuthChange();
};

export const clearStoredStudent = () => {
  localStorage.removeItem(authKey);
  notifyAuthChange();
};

export const subscribeAuthChanges = (callback) => {
  const handleChange = () => callback(getStoredStudent());

  window.addEventListener(authEvent, handleChange);
  window.addEventListener("storage", handleChange);

  return () => {
    window.removeEventListener(authEvent, handleChange);
    window.removeEventListener("storage", handleChange);
  };
};

const normalizeEmail = (email = "") => email.trim().toLowerCase();

const isMatchingStudentEmail = (student, normalizedEmail) => {
  const emails = [
    student?.parentEmail,
    student?.studentEmail,
    student?.registration?.parentEmail,
    student?.registration?.studentEmail,
    ...(student?.reminderEmails || []),
  ]
    .filter(Boolean)
    .map(normalizeEmail);

  return emails.includes(normalizedEmail);
};

export const getStoredRegistration = () => {
  try {
    return JSON.parse(localStorage.getItem(registrationKey));
  } catch {
    return null;
  }
};

const buildStudentFromRegistration = (registration) => {
  if (!registration) return null;

  return {
    id: registration.id || crypto.randomUUID(),
    name: registration.childName || registration.nickname || "Adik Rumaisa",
    nickname: registration.nickname || registration.childName || "Adik",
    className: registration.className || "Kelas Tengah",
    classAge: registration.classAge,
    age: registration.age,
    parentEmail: registration.parentEmail,
    studentEmail: registration.studentEmail,
    reminderEmails: [registration.parentEmail, registration.studentEmail].filter(Boolean),
    registration,
  };
};

const findLegacyStoredStudent = (email) => {
  const normalizedEmail = normalizeEmail(email);
  const currentStudent = getStoredStudent();

  if (isMatchingStudentEmail(currentStudent, normalizedEmail)) return currentStudent;

  const registrationStudent = buildStudentFromRegistration(getStoredRegistration());
  if (isMatchingStudentEmail(registrationStudent, normalizedEmail)) return registrationStudent;

  return null;
};

export const getStoredAccounts = () => {
  try {
    return JSON.parse(localStorage.getItem(accountsKey)) || [];
  } catch {
    return [];
  }
};

const getStudentEmails = (student, accountEmails = []) => [
  ...(accountEmails || []),
  student?.parentEmail,
  student?.studentEmail,
  student?.registration?.parentEmail,
  student?.registration?.studentEmail,
  ...(student?.reminderEmails || []),
]
  .filter(Boolean)
  .map(normalizeEmail);

const mergeStudentRecord = (records, nextRecord) => {
  const nextEmails = getStudentEmails(nextRecord.student, nextRecord.emails);
  const matchIndex = records.findIndex((record) => {
    const recordEmails = getStudentEmails(record.student, record.emails);
    const sameId = record.id && nextRecord.id && record.id === nextRecord.id;
    const sameEmail = nextEmails.some((email) => recordEmails.includes(email));

    return sameId || sameEmail;
  });

  if (matchIndex < 0) {
    return [
      ...records,
      {
        ...nextRecord,
        emails: nextEmails,
      },
    ];
  }

  const existingRecord = records[matchIndex];
  const mergedRecord = {
    ...existingRecord,
    ...nextRecord,
    password: nextRecord.password || existingRecord.password,
    sources: [...new Set([...(existingRecord.sources || []), ...(nextRecord.sources || [])])],
    emails: [...new Set([...getStudentEmails(existingRecord.student, existingRecord.emails), ...nextEmails])],
    student: {
      ...existingRecord.student,
      ...nextRecord.student,
      registration: {
        ...(existingRecord.student?.registration || {}),
        ...(nextRecord.student?.registration || {}),
      },
    },
  };
  const nextRecords = [...records];
  nextRecords[matchIndex] = mergedRecord;

  return nextRecords;
};

export const getStoredStudentRecords = () => {
  const recordsFromAccounts = getStoredAccounts().reduce((records, account) => {
    if (!account?.student) return records;

    return mergeStudentRecord(records, {
      ...account,
      password: account.password || account.student?.registration?.password || "",
      sources: ["Akun My Page"],
    });
  }, []);

  const currentStudent = getStoredStudent();
  const recordsWithSession = currentStudent
    ? mergeStudentRecord(recordsFromAccounts, {
        id: currentStudent.id,
        password: currentStudent.registration?.password || "",
        student: currentStudent,
        sources: ["Session aktif"],
      })
    : recordsFromAccounts;

  const registration = getStoredRegistration();
  const registrationStudent = buildStudentFromRegistration(registration);

  return registrationStudent
    ? mergeStudentRecord(recordsWithSession, {
        id: registrationStudent.id,
        password: registration?.password || "",
        student: registrationStudent,
        sources: ["Pendaftaran terakhir"],
      })
    : recordsWithSession;
};

export const saveStoredAccount = ({ password, student }) => {
  const accounts = getStoredAccounts();
  const studentEmails = [student.parentEmail, student.studentEmail].filter(Boolean).map(normalizeEmail);
  const id = student.id || crypto.randomUUID();
  const nextAccount = {
    id,
    password,
    student: {
      ...student,
      id,
    },
    emails: studentEmails,
    updatedAt: new Date().toISOString(),
  };
  const otherAccounts = accounts.filter((account) => !account.emails.some((email) => studentEmails.includes(email)));

  localStorage.setItem(accountsKey, JSON.stringify([...otherAccounts, nextAccount]));
  return nextAccount;
};

export const findStoredAccount = (email) => {
  const normalizedEmail = normalizeEmail(email);

  return getStoredAccounts().find((account) => account.emails.includes(normalizedEmail)) || null;
};

export const saveStoredStudentPhoto = (student, photo) => {
  const accounts = getStoredAccounts();
  const email = normalizeEmail(student.studentEmail || student.parentEmail);
  const accountIndex = accounts.findIndex((account) =>
    student.id ? account.id === student.id : email && account.emails.includes(email),
  );
  const nextStudent = { ...student, photo };

  if (accountIndex >= 0) {
    const account = accounts[accountIndex];
    nextStudent.id = account.id;
    accounts[accountIndex] = {
      ...account,
      student: { ...account.student, photo },
      updatedAt: new Date().toISOString(),
    };
    localStorage.setItem(accountsKey, JSON.stringify(accounts));
  }

  saveStoredStudent(nextStudent);
  return nextStudent;
};

export const updateStoredAccountPassword = (email, password) => {
  const normalizedEmail = normalizeEmail(email);
  const accounts = getStoredAccounts();
  const accountIndex = accounts.findIndex((account) => account.emails.includes(normalizedEmail));

  if (accountIndex < 0) {
    const legacyStudent = findLegacyStoredStudent(email);
    if (!legacyStudent) return null;

    return saveStoredAccount({ password, student: legacyStudent });
  }

  const nextAccount = {
    ...accounts[accountIndex],
    password,
    updatedAt: new Date().toISOString(),
  };
  const nextAccounts = [...accounts];
  nextAccounts[accountIndex] = nextAccount;
  localStorage.setItem(accountsKey, JSON.stringify(nextAccounts));

  return nextAccount;
};

export const loginStoredAccount = ({ email, password }) => {
  const account = findStoredAccount(email);

  if (!account || account.password !== password) return null;

  saveStoredStudent(account.student);
  return account.student;
};
