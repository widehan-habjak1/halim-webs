import calendarIcon from "../assets/IMG_2914.PNG";
import classIcon from "../assets/IMG_2918.PNG";
import contactIcon from "../assets/Contact.PNG";
import heartIcon from "../assets/Like.PNG";
import homeIcon from "../assets/IMG_2915.PNG";
import infoIcon from "../assets/IMG_2920.PNG";
import studyPhoto from "../assets/rs-img-8313.jpg";

export const studentProfile = {
  name: "Ahmad Zakiy",
  nickname: "Zakiy",
  className: "Kelas Tengah",
  age: "7 - 9 Tahun",
  location: "Masjid Al-Falah Seoul",
  studentEmail: "zakiy@example.com",
  parentEmail: "ayahbunda@example.com",
  photo: "",
};

export const myPageHero = {
  title: "Assalamu'alaikum, Zakiy!",
  copy: "Ini halaman dashboard kelas, reminder, materi, dan perkembangan belajar Adik di Rumaisa School.",
  image: studyPhoto,
};

export const quickStats = [
  {
    label: "Kelas Saya",
    value: "Kelas Tengah",
    helper: "7 - 9 Tahun",
    icon: classIcon,
    tone: "blue",
  },
  {
    label: "Jadwal Rutin",
    value: "Minggu ke-2 & 4",
    helper: "Sabtu, 10.00 KST",
    icon: calendarIcon,
    tone: "green",
  },
];

export const sidebarMenu = [
  { label: "Beranda", icon: homeIcon },
  { label: "Jadwal", icon: calendarIcon },
  { label: "Materi", icon: null },
  { label: "Progress", icon: null },
  { label: "Profil", icon: contactIcon },
];

export const announcements = [
  {
    title: "Kelas berikutnya membawa Iqra' dan buku catatan",
    date: "Pengumuman kelas",
    className: "Semua Kelas",
    copy: "Mohon Adik membawa alat tulis dan datang 10 menit lebih awal.",
  },
  {
    title: "Latihan hafalan surat pendek",
    date: "Materi pekan ini",
    className: "Kelas Tengah",
    copy: "Ulangi bacaan Al-Fatihah dan tiga surat pendek bersama Ayah/Bunda.",
  },
];

export const materialsByClass = {
  "Kelas Kecil": [
    {
      title: "Iqra Dasar",
      copy: "Mengenal huruf hijaiyah dan latihan bunyi huruf.",
      current: 2,
      target: 5,
      unit: "Halaman",
      type: "practice",
      tone: "blue",
    },
    {
      title: "Doa Harian",
      copy: "Menghafal doa sebelum belajar dan doa untuk orang tua.",
      current: 1,
      target: 4,
      unit: "Doa",
      type: "practice",
      tone: "green",
    },
    {
      title: "Adab Kelas",
      copy: "Latihan kebiasaan salam, duduk rapi, dan mendengarkan guru.",
      current: 3,
      target: 5,
      unit: "Kebiasaan",
      type: "practice",
      tone: "pink",
    },
  ],
  "Kelas Tengah": [
    {
      title: "Tilawah Iqra",
      copy: "Belajar iqra dan panjang pendek bacaan.",
      current: 2,
      target: 5,
      unit: "Halaman",
      type: "practice",
      tone: "blue",
    },
    {
      title: "Hafalan Surat Pendek",
      copy: "Target pekan ini: Al-Ikhlas dan Al-Falaq.",
      current: 1,
      target: 2,
      unit: "Surat",
      type: "practice",
      tone: "green",
    },
    {
      title: "Adab Belajar",
      copy: "Membiasakan doa sebelum belajar dan menghormati guru.",
      current: 4,
      target: 5,
      unit: "Target",
      type: "practice",
      tone: "pink",
    },
  ],
  "Kelas Besar": [
    {
      title: "Modul Tahsin Lanjutan",
      copy: "File latihan makhraj, hukum mad, dan contoh bacaan untuk dipelajari sebelum kelas.",
      fileName: "tahsin-lanjutan.pdf",
      fileMeta: "PDF Materi - 8 halaman",
      fileUrl: "",
      current: 3,
      target: 8,
      unit: "Halaman",
      type: "file",
      tone: "blue",
    },
    {
      title: "Fiqih Ibadah Ringkas",
      copy: "Catatan bacaan tentang wudhu, shalat, dan adab ibadah harian.",
      fileName: "fiqih-ibadah-ringkas.pdf",
      fileMeta: "PDF Catatan - 5 halaman",
      fileUrl: "",
      current: 1,
      target: 5,
      unit: "Halaman",
      type: "file",
      tone: "green",
    },
    {
      title: "Worksheet Diskusi Akhlak",
      copy: "Lembar kerja pendek untuk diskusi kelompok dan refleksi setelah kelas.",
      fileName: "worksheet-akhlak.pdf",
      fileMeta: "Worksheet - 3 bagian",
      fileUrl: "",
      current: 1,
      target: 3,
      unit: "Bagian",
      type: "file",
      tone: "pink",
    },
  ],
};

export const learningProgress = [
  { label: "Kehadiran", value: "8/10", percent: 80, tone: "blue" },
  { label: "Hafalan", value: "5 Surat", percent: 58, tone: "green" },
  { label: "Adab Kelas", value: "Baik", percent: 86, tone: "pink" },
];

export const reminderSettings = {
  recipients: ["ayahbunda@example.com", "zakiy@example.com"],
  status: "Siap dikirim H-1 kelas",
};

export const toneClasses = {
  blue: {
    text: "text-[#1E88E5]",
    bg: "bg-[#EEF6FF]",
    soft: "bg-[#EAF5FF]",
    border: "border-[#B3E5FC]",
    icon: "bg-[#1E88E5]",
    bar: "bg-[#1E88E5]",
  },
  green: {
    text: "text-[#43A047]",
    bg: "bg-[#F8FCF5]",
    soft: "bg-[#EEF8EA]",
    border: "border-[#CBE8C8]",
    icon: "bg-[#43A047]",
    bar: "bg-[#43A047]",
  },
  pink: {
    text: "text-[#F48FB1]",
    bg: "bg-[#FFF7FA]",
    soft: "bg-[#FDEDF4]",
    border: "border-[#F8C9DA]",
    icon: "bg-[#F48FB1]",
    bar: "bg-[#F48FB1]",
  },
  teal: {
    text: "text-[#26A69A]",
    bg: "bg-[#EFFFFD]",
    soft: "bg-[#E8FAF8]",
    border: "border-[#BDEBE7]",
    icon: "bg-[#26A69A]",
    bar: "bg-[#26A69A]",
  }, 
};

export const dashboardIcons = {
  calendarIcon,
  contactIcon,
  heartIcon,
  infoIcon,
};
