const SectionTitle = ({ title, copy }) => {
  return (
    <div className="mx-auto max-w-[720px] text-center">
      <h2 className="m-0 text-[clamp(1.75rem,3vw,2.45rem)] font-extrabold leading-tight tracking-normal text-[#0B1B4D]">
        {title}
      </h2>
      <span className="mx-auto mt-3 mb-4 block h-[3px] w-[132px] rounded-full bg-[#8DDEE5] after:mx-auto after:block after:h-2.5 after:w-2.5 after:translate-y-[-3px] after:rotate-45 after:rounded-[2px] after:bg-[#8DDEE5] after:content-['']" />
      {copy && <p className="m-0 text-base font-medium leading-[1.8] text-[#596273]">{copy}</p>}
    </div>
  );
};

export default SectionTitle;
