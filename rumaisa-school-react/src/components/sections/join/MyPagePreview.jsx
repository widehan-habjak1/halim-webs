import { profilePreview } from "../../../content/jadiAnakContent.js";
import ArrowIcon from "../../ui/ArrowIcon.jsx";

const MyPagePreview = () => {
  return (
    <section className="mx-auto w-full px-5 py-8 font-['Poppins',ui-sans-serif] sm:px-8 min-[920px]:px-[clamp(40px,7vw,96px)]">
      <div className="grid items-center gap-8 overflow-hidden rounded-[10px] bg-[#EAF5FF] px-8 py-8 min-[860px]:grid-cols-[0.55fr_1fr]">
        <div>
          <p className="mb-3 text-sm font-extrabold uppercase text-[#26A69A]">{profilePreview.eyebrow}</p>
          <h2 className="m-0 text-[clamp(1.8rem,3vw,2.55rem)] font-extrabold leading-tight text-[#0B1B4D]">
            {profilePreview.title}
          </h2>
          <p className="mt-4 max-w-[440px] text-base font-medium leading-[1.75] text-[#4F5565]">
            {profilePreview.copy}
          </p>
          <a
            className="mt-5 inline-flex items-center gap-2 rounded-[9px] bg-[#1E88E5] px-6 py-3 text-sm font-extrabold text-white no-underline shadow-[0_14px_28px_rgba(30,136,229,0.2)]"
            href="#/my-page"
          >
            {profilePreview.button}
            <ArrowIcon />
          </a>
        </div>
        <img
          className="h-[310px] w-full rounded-[10px] object-contain object-center"
          src={profilePreview.image}
          alt="Contoh My Page Rumaisa School"
        />
      </div>
    </section>
  );
};

export default MyPagePreview;
