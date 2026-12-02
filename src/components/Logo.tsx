interface LogoProps {
  size?: "sm" | "lg";
  className?: string;
}

export function Logo({ size = "sm", className = "" }: LogoProps) {
  const dimensions =
    size === "lg"
      ? "w-[220px] md:w-[260px] h-auto"
      : "w-[110px] h-[44px] md:w-[120px] md:h-[48px]";

  return (
    <svg
      viewBox="0 0 180 112"
      width={size === "lg" ? 260 : 120}
      height={size === "lg" ? 162 : 48}
      preserveAspectRatio="xMidYMid meet"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${dimensions} shrink-0 text-berry ${className}`}
      role="img"
      aria-label="Love, Leo"
    >
      <text
        x="76"
        y="48"
        textAnchor="middle"
        className="font-script fill-current"
        fontSize="56"
        fontWeight="700"
        letterSpacing="-0.5"
      >
        love,
      </text>
      <text
        x="104"
        y="94"
        textAnchor="middle"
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
