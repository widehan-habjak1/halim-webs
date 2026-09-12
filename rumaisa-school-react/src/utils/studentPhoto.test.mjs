import assert from "node:assert/strict";
import { beforeEach, test } from "node:test";
import { getStudentPhoto } from "./studentPhoto.js";
import {
  clearStoredStudent,
  getStoredAccounts,
  getStoredStudent,
  loginStoredAccount,
  saveStoredAccount,
  saveStoredStudent,
  saveStoredStudentPhoto,
} from "./authStorage.js";

beforeEach(() => {
  const items = new Map();
  globalThis.localStorage = {
    getItem: (key) => items.get(key) ?? null,
    setItem: (key, value) => items.set(key, String(value)),
    removeItem: (key) => items.delete(key),
  };
  globalThis.window = new EventTarget();
});

test("new students receive the avatar matching their selected gender", () => {
  assert.match(getStudentPhoto({ gender: "Perempuan" }), /student-muslimah\.jpeg$/);
  assert.match(getStudentPhoto({ gender: "Laki-laki" }), /student-muslim\.jpeg$/);
});

test("existing registrations replace the demo photo in development and production", () => {
  for (const photo of [
    "",
    "/src/assets/rs-img-8313.jpg",
    "/assets/rs-img-8313-Bj7_abc9.jpg",
    "https://school.example/assets/rs-img-8313-abc123.jpg?v=1",
  ]) {
    for (const gender of ["Perempuan", "Laki-laki"]) {
      assert.equal(
        getStudentPhoto({ photo, registration: { gender } }),
        getStudentPhoto({ gender }),
      );
    }
  }
});

test("missing or unknown gender uses a neutral avatar", () => {
  for (const student of [null, {}, { gender: "" }, { gender: "unknown" }]) {
    assert.match(getStudentPhoto(student), /student-avatar-neutral\.svg$/);
  }
});

test("uploaded photos and custom URLs take precedence over gender defaults", () => {
  for (const photo of ["data:image/png;base64,dGVzdA==", "https://school.example/uploads/photo.jpg"]) {
    assert.equal(getStudentPhoto({ photo, gender: "Perempuan" }), photo);
    assert.equal(getStudentPhoto({ photo, registration: { gender: "Laki-laki" } }), photo);
  }
});

test("new account avatars remain correct after logout and login", () => {
  for (const gender of ["Perempuan", "Laki-laki"]) {
    const email = `${gender}@example.test`;
    const account = saveStoredAccount({
      password: "test-only-password",
      student: { gender, studentEmail: email, photo: "" },
    });
    saveStoredStudent(account.student);
    clearStoredStudent();
    const student = loginStoredAccount({ email, password: "test-only-password" });
    assert.equal(getStudentPhoto(student), getStudentPhoto({ gender }));
  }
});

test("a photo upload updates its account and survives logout and login", () => {
  const student = { gender: "Perempuan", studentEmail: "student@example.test" };
  const account = saveStoredAccount({ student, password: "test-only-password" });
  const other = saveStoredAccount({
    student: { studentEmail: "other@example.test", gender: "Laki-laki" },
    password: "other-test-password",
  });
  const photo = "data:image/png;base64,dGVzdA==";
  saveStoredStudentPhoto(account.student, photo);
  assert.equal(getStoredStudent().photo, photo);
  assert.deepEqual(getStoredAccounts().find((item) => item.id === other.id), other);
  clearStoredStudent();
  const loggedIn = loginStoredAccount({ email: student.studentEmail, password: "test-only-password" });
  assert.equal(getStudentPhoto(loggedIn), photo);
});

test("legacy sessions without IDs can save a photo to the matching account", () => {
  const student = { studentEmail: "legacy@example.test", registration: { gender: "Perempuan" } };
  const account = saveStoredAccount({ student, password: "test-only-password" });
  const updated = saveStoredStudentPhoto(student, "data:image/png;base64,dGVzdA==");
  assert.equal(updated.id, account.id);
  assert.equal(getStoredAccounts()[0].student.photo, updated.photo);
});
