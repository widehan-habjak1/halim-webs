import bookIcon from "../assets/IMG_2851.PNG";
import calendarIcon from "../assets/IMG_2914.PNG";
import checkIcon from "../assets/Drop down.png";
import contactIcon from "../assets/Contact.PNG";
import groupIcon from "../assets/IMG_2919.PNG";
import heartIcon from "../assets/Like.PNG";
import heroImage from "../assets/rs-img-8288.jpg";
import infoIcon from "../assets/IMG_2918.PNG";
import classBigImage from "../assets/rs-wa-0021.jpg";
import classMiddleImage from "../assets/rs-img-8310.jpeg";
import classSmallImage from "../assets/rs-whatsapp-125331-1.jpeg";
import registrationQuoteImage from "../assets/rs-img-8332.jpg";

export const jadiAnakHero = {
  eyebrow: "Jadi Anak-anak Rumaisa School",
  title: "Yuk, jadi bagian dari Rumaisa School!",
  copy: "Tempat belajar Al-Qur'an, tumbuh bersama, dan menemukan teman-teman baru.",
  image: heroImage,
};

export const reasons = [
  {
    title: "Belajar Al-Qur'an",
    copy: "Belajar membaca, memahami, dan mencintai Al-Qur'an",
    icon: bookIcon,
    tone: "blue",
  },
  {
    title: "Bertumbuh Bersama",
    copy: "Bersama teman-teman dalam lingkungan yang hangat dan positif",
    icon: groupIcon,
    tone: "green",
  },
  {
    title: "Nilai-Islami",
    copy: "Belajar nilai-nilai Islam yang membentuk akhlak mulia setiap hari",
    icon: contactIcon,
    tone: "pink",
  },
  {
    title: "Komunitas Ramah",
    copy: "Menjadi bagian dari keluarga besar Rumaisa School di Korea",
    icon: heartIcon,
    tone: "yellow",
  },
];

export const ageClasses = [
  {
    title: "Kelas Kecil",
    age: "4 - 6 Tahun",
    copy: "Belajar dasar-dasar Al-Qur'an dengan cara yang menyenangkan melalui bermain dan bernyanyi.",
    image: classSmallImage,
    button: "Pilih Kelas Kecil",
    tone: "green",
  },
  {
    title: "Kelas Tengah",
    age: "7 - 9 Tahun",
    copy: "Membaca Al-Qur'an dengan lancar dan memahami arti serta nilai kebaikan dalam kehidupan.",
    image: classMiddleImage,
    button: "Pilih Kelas Tengah",
    tone: "blue",
  },
  {
    title: "Kelas Besar",
    age: "10 - 13 Tahun",
    copy: "Memperdalam pemahaman Islam, memperbaiki bacaan, dan belajar menjadi pribadi yang bermanfaat.",
    image: classBigImage,
    button: "Pilih Kelas Besar",
    tone: "pink",
  },
];

export const registrationSteps = [
  "Data Adik",
  "Data Orang Tua / Wali",
  "Konfirmasi",
  "Selesai",
];

export const registrationQuote = {
  image: registrationQuoteImage,
  copy: '"Setiap langkah kecil hari ini adalah awal dari perjalanan besar menuju generasi Qur\'ani."',
};

export const processSteps = [
  {
    title: "1. Daftar",
    copy: "Isi formulir pendaftaran",
    icon: checkIcon,
    tone: "green",
  },
  {
    title: "2. Kami Hubungi",
    copy: "Tim akan menghubungi orang tua/wali",
    icon: contactIcon,
    tone: "pink",
  },
  {
    title: "3. Konfirmasi",
    copy: "Informasi kelas & jadwal diberikan",
    icon: calendarIcon,
    tone: "yellow",
  },
  {
    title: "4. Selamat Datang!",
    copy: "Menjadi Adik Rumaisa School",
    icon: infoIcon,
    tone: "blue",
  },
];

export const toneClasses = {
  blue: {
    text: "text-[#1E88E5]",
    bg: "bg-[#EEF6FF]",
    soft: "bg-[#EAF5FF]",
    border: "border-[#B3E5FC]",
    icon: "bg-[#1E88E5]",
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
  yellow: {
    text: "text-[#F4B62E]",
    bg: "bg-[#FFF9E9]",
    soft: "bg-[#FFF4CF]",
    border: "border-[#F7D67B]",
    icon: "bg-[#F4B62E]",
  },
  teal: {
    text: "text-[#26A69A]",
    bg: "bg-[#EFFFFD]",
    soft: "bg-[#E8FAF8]",
    border: "border-[#BDEBE7]",
    icon: "bg-[#26A69A]",
  },
};
