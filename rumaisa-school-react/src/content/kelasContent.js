import arrowIcon from "../assets/IMG_2852.PNG";
import calendarIcon from "../assets/IMG_2914.PNG";
import checkIcon from "../assets/Drop down.png";
import classBigImage from "../assets/rs-wa-0021.jpg";
import classMiddleImage from "../assets/rs-img-8310.jpeg";
import classSmallImage from "../assets/rs-whatsapp-125331-1.jpeg";
import groupIcon from "../assets/IMG_2919.PNG";
import heartIcon from "../assets/Like.PNG";
import heroImage from "../assets/rs-img-5913.jpg";
import infoIcon from "../assets/IMG_2918.PNG";
import infoPhoto from "../assets/rs-wa-0032.jpg";
import locationIcon from "../assets/Location_2847.PNG";
import ctaKids from "../assets/rs-img-8316.jpeg";

export const kelasHero = {
  eyebrow: "Kelas Rumaisa",
  title: "Belajar sesuai usia, tumbuh bersama Al-Qur'an",
  copy: "Rumaisa School menyediakan kelas belajar Al-Qur'an dan pendidikan Islam yang disesuaikan dengan usia anak, agar setiap anak dapat belajar dengan nyaman, senang, dan berkembang optimal.",
  image: heroImage,
};

export const kelasBenefits = [
  {
    title: "Kurikulum Islami sesuai Perkembangan Anak",
    copy: "Berbasis Al-Qur'an dan Sunnah",
    icon: checkIcon,
    tone: "blue",
  },
  {
    title: "Belajar Menyenangkan",
    copy: "Metode aktif & sesuai tahap perkembangan",
    icon: heartIcon,
    tone: "green",
  },
  {
    title: "Lingkungan Positif",
    copy: "Komunitas masjid penuh hangat, aman, dan suportif",
    icon: groupIcon,
    tone: "pink",
  },
  {
    title: "Tumbuh Berkarakter",
    copy: "Iman, ilmu, akhlak, dan kemandirian (+ teman baik)",
    icon: infoIcon,
    tone: "teal",
  },
];

export const classPrograms = [
  {
    title: "Kelas Kecil",
    age: "4 - 6 Tahun",
    image: classSmallImage,
    imagePosition: "object-center",
    tone: "green",
    points: [
      "Mengenal huruf hijaiyah",
      "Praktik Sholat, Haji, dan Adab Makan",
      "Do'a harian",
      "Adab & kebiasaan baik",
      "Aktivitas bermain edukatif",
    ],
  },
  {
    title: "Kelas Tengah",
    age: "≥ 7 Tahun",
    image: classMiddleImage,
    imagePosition: "object-center",
    tone: "blue",
    points: [
      "Tilawah Qur'an",
      "Tahsin tajwid dasar",
      "Hafalan surat pendek",
      "Kegiatan kelompok",
    ],
  },
  {
    title: "Kelas Besar",
    age: "≥ 10 Tahun",
    image: classBigImage,
    imagePosition: "object-center",
    tone: "pink",
    points: [
      "Materi Keislaman untuk Remaja",
      "Hafalan & Tilawah Al-Qur'an",
      "Kisah Para Nabi",
      "Hadits",
      "Diskusi & proyek Islami",
    ],
  },
];

export const classInfo = {
  image: infoPhoto,
  quote: "“Sebaik-baik kalian adalah orang yang mempelajari Al-Qur’an dan mengajarkannya.”",
  items: [
    {
      title: "Hari Belajar",
      value: "Sabtu & Ahad",
      icon: calendarIcon,
      tone: "blue",
    },
    {
      title: "Waktu",
      value: "10.00 - 12.00 (KST)",
      icon: infoIcon,
      tone: "teal",
    },
    {
      title: "Lokasi",
      value: "Masjid Al-Falah Seoul",
      helper: "(Yeongdeungpo-gu)",
      icon: locationIcon,
      tone: "blue",
    },
    {
      title: "Rasio",
      value: "Kecil & personal",
      helper: "(1 pengajar : 6-10 murid)",
      icon: groupIcon,
      tone: "blue",
    },
  ],
};

export const kelasCta = {
  image: ctaKids,
  title: "Yuk, mulai perjalanan belajar bersama Rumaisa School!",
  copy: "Kami siap mendampingi anak Anda tumbuh dengan Al-Qur'an dan nilai-nilai Islam.",
  arrowIcon,
};

export const toneClasses = {
  blue: {
    text: "text-[#1E88E5]",
    bg: "bg-[#EEF6FF]",
    soft: "bg-[#EAF5FF]",
    border: "border-[#B3E5FC]",
    icon: "bg-[#1E88E5]",
  },
  teal: {
    text: "text-[#26A69A]",
    bg: "bg-[#EFFFFD]",
    soft: "bg-[#E8FAF8]",
    border: "border-[#BDEBE7]",
    icon: "bg-[#26A69A]",
  },
  green: {
    text: "text-[#43A047]",
    bg: "bg-[#F8FCF5]",
    soft: "bg-[#EEF8EA]",
    border: "border-[#CBE8C8]",
    icon: "bg-[#43A047]",
  },
  pink: {
    text: "text-[#F48FB1]",
    bg: "bg-[#FFF7FA]",
    soft: "bg-[#FDEDF4]",
    border: "border-[#F8C9DA]",
    icon: "bg-[#F48FB1]",
  },
};
