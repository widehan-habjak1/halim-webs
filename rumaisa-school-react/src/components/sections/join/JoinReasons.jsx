import { reasons, toneClasses } from "../../../content/jadiAnakContent.js";
import Icon from "../../ui/Icon.jsx";
import JoinTitle from "./JoinTitle.jsx";

const JoinReasons = () => {
  return (
    <section className="mx-auto w-full px-5 py-5 font-['Poppins',ui-sans-serif] sm:px-8 min-[920px]:px-[clamp(40px,7vw,96px)]">
      <div className="rounded-[10px] bg-white p-6 shadow-[0_18px_44px_rgba(11,27,77,0.08)]">
        <JoinTitle title="Kenapa jadi Adik Rumaisa?" />
        <div className="mt-6 grid gap-5 min-[720px]:grid-cols-2 min-[1040px]:grid-cols-4">
          {reasons.map((reason) => {
            const tone = toneClasses[reason.tone];

            return (
              <article className="flex items-start gap-4" key={reason.title}>
                <span className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl ${tone.soft}`}>
                  <Icon className={`h-8 w-8 ${tone.icon}`} src={reason.icon} />
                </span>
                <div>
                  <h3 className={`m-0 text-sm font-extrabold ${tone.text}`}>{reason.title}</h3>
                  <p className="mt-2 mb-0 text-sm font-medium leading-[1.65] text-[#2D3142]">
                    {reason.copy}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default JoinReasons;
