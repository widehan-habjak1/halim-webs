import { RiBusFill, RiGroupFill, RiHomeHeartFill, RiSeedlingFill, RiStarFill } from "@remixicon/react";
import contactIcon from "../assets/Contact.PNG";
import likeIcon from "../assets/Like.PNG";
import locationIcon from "../assets/Location_2847.PNG";

export const aboutFacts = [
  {
    title: "2015",
    copy: "Rumaisa School mulai berjalan",
    bgClass: "bg-[#EEF6FF]",
    iconBgClass: "bg-[#1E88E5]",
    textClass: "text-[#1E88E5]",
    icon: contactIcon,
  },
  {
    title: "Korea",
    copy: "Berpusat di Masjid Al-Falah Seoul",
    bgClass: "bg-[#F9FCF6]",
    iconBgClass: "bg-[#43A047]",
    textClass: "text-[#43A047]",
    icon: locationIcon,
  },
  {
    title: "Indonesia",
    copy: "Untuk anak-anak muslim Indonesia di Korea",
    bgClass: "bg-[#FEF8F7]",
    iconBgClass: "bg-[#F48FB1]",
    textClass: "text-[#F46D78]",
    icon: likeIcon,
  },
];

export const timelineItems = [
  {
    year: "2015",
    title: "Rumaisa School",
    copy: "mulai hadir sebagai ruang belajar Al-Qur'an untuk anak-anak muslim Indonesia di Korea.",
    textClass: "text-[#1E88E5]",
    dotClass: "bg-[#1E88E5]",
    icon: RiStarFill,
  },
  {
    year: "2017",
    title: "Sanlat Ramadhan",
    copy: "mulai rutin diadakan sebagai kegiatan Ramadhan untuk anak-anak dan keluarga Rumaisa.",
    textClass: "text-[#26A69A]",
    dotClass: "bg-[#26A69A]",
    icon: RiGroupFill,
  },
  {
    year: "Sebelum pandemi",
    title: "Outing semester",
    copy: "menjadi agenda kebersamaan setiap semester agar anak-anak belajar, bermain, dan bertumbuh bersama.",
    textClass: "text-[#43A047]",
    dotClass: "bg-[#43A047]",
    icon: RiBusFill,
  },
  {
    year: "Setelah pandemi",
    title: "Kegiatan kembali berjalan",
    copy: "outing mulai diadakan kembali, termasuk kunjungan ke museum, meski belum sesering sebelumnya.",
    textClass: "text-[#f8b927]",
    dotClass: "bg-[#f8b927]",
    icon: RiHomeHeartFill,
  },
  {
    year: "Hari ini",
    title: "Terus bertumbuh",
    copy: "dengan jumlah siswa yang semakin banyak, terutama di Seoul dan sekitar Masjid Al-Falah.",
    textClass: "text-[#253758]",
    dotClass: "bg-[#f47e7f]",
    icon: RiSeedlingFill,
  },
];

export const aboutValues = [
  {
    title: "Iman",
    copy: "Menanamkan keimanan & kecintaan terhadap Allah dan Rasulnya",
    svgPath:
      "M12.001 4.52853C14.35 2.42 17.98 2.49 20.2426 4.75736C22.5053 7.02422 22.583 10.637 20.4786 12.993L12 21.485L3.52138 12.993C1.41705 10.637 1.49471 7.02422 3.75736 4.75736C6.01964 2.49501 9.651 2.41983 12.001 4.52853Z",
    bgClass: "bg-[#EEF6FF]",
    iconBgClass: "bg-[#1E88E5]",
    textClass: "text-[#1E88E5]",
  },
  {
    title: "Ilmu",
    copy: "Mengenalkan Islam dengan cara yang mudah dipahami dan relevan.",
    svgPath:
      "M12 6.253V20.253C10.832 19.477 9.24649 19 7.5 19C5.57914 19 3.8151 19.6508 2.41059 20.7436C2.14865 20.9474 1.771 20.7607 1.771 20.4287V6.09634C1.771 5.79066 1.91083 5.50168 2.15067 5.31228C3.60263 4.16502 5.44341 3.5 7.5 3.5C9.24649 3.5 10.832 3.97675 12 4.7525C13.168 3.97675 14.7535 3.5 16.5 3.5C18.5566 3.5 20.3974 4.16502 21.8493 5.31228C22.0892 5.50168 22.229 5.79066 22.229 6.09634V20.4287C22.229 20.7607 21.8514 20.9474 21.5894 20.7436C20.1849 19.6508 18.4209 19 16.5 19C14.7535 19 13.168 19.477 12 20.253V6.253Z",
    bgClass: "bg-[#F9FCF6]",
    iconBgClass: "bg-[#43A047]",
    textClass: "text-[#43A047]",
  },
  {
    title: "Akhlak",
    copy: "Membentuk karakter yang bertanggung jawab, santun, dan bermanfaat.",
    svgPath:
      "M4 22C4 17.5817 7.58172 14 12 14C16.4183 14 20 17.5817 20 22H4ZM12 13C8.685 13 6 10.315 6 7C6 3.685 8.685 1 12 1C15.315 1 18 3.685 18 7C18 10.315 15.315 13 12 13ZM9 7C9 8.65685 10.3431 10 12 10C13.6569 10 15 8.65685 15 7H9Z",
    bgClass: "bg-[#FEF8F7]",
    iconBgClass: "bg-[#F48FB1]",
    textClass: "text-[#F46D78]",
  },
];
