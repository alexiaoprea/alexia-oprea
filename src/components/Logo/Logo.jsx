function Logo({ size = 24, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <rect
        x="1"
        y="1"
        width="62"
        height="62"
        fill="#F5F3EE"
        stroke="#161615"
        strokeWidth="3"
      />
      <path
        d="M26.8 16H30.2L41.6 47H45V48.5H34.2V47H37.4L34.3 38.2H22.3L19.1 47H22.6V48.5H14.5V47H17.2L26.8 16ZM28.3 20.6L23 36.4H33.7L28.3 20.6Z"
        fill="#161615"
      />
      <rect x="45.5" y="42.5" width="6" height="6" fill="#1D4ED8" />
    </svg>
  );
}

export default Logo;
