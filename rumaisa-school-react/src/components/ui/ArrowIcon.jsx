const ArrowIcon = ({ className = "" }) => {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-current ${className}`}
    >
      →
    </span>
  );
};

export default ArrowIcon;
