const Icon = ({ src, className = "", label }) => {
  const maskStyle = {
    WebkitMask: `url(${src}) center / contain no-repeat`,
    mask: `url(${src}) center / contain no-repeat`,
  };

  return (
    <span
      aria-hidden={label ? undefined : true}
      aria-label={label}
      className={`inline-block shrink-0 ${className}`}
      role={label ? "img" : undefined}
      style={maskStyle}
    />
  );
};

export default Icon;
