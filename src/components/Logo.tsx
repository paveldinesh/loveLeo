interface LogoProps {
  size?: "sm" | "lg";
  className?: string;
}

export function Logo({ size = "sm", className = "" }: LogoProps) {
  const dimensions =
    size === "lg"
      ? "w-[220px] md:w-[260px] h-auto"
      : "w-[76px] h-[32px] md:w-[96px] md:h-[40px]";

  return (
    <svg
      viewBox="0 0 180 112"
      width={size === "lg" ? 260 : 96}
      height={size === "lg" ? 162 : 40}
      preserveAspectRatio="xMidYMid meet"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${dimensions} shrink-0 text-berry ${className}`}
      role="img"
      aria-label="Love, Leo"
    >
      <text
        x="12"
        y="52"
        className="font-script fill-current"
        fontSize="56"
        fontWeight="700"
        letterSpacing="-0.5"
      >
        love,
      </text>
      <text
        x="48"
        y="96"
        className="font-script fill-current"
        fontSize="56"
        fontWeight="700"
        letterSpacing="-0.5"
      >
        leo
      </text>
    </svg>
  );
}
