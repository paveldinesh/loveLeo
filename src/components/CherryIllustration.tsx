export function CherryIllustration({
  variant = "full",
  className = "",
}: {
  variant?: "full" | "motif";
  className?: string;
}) {
  if (variant === "motif") {
    return (
      <svg
        viewBox="0 0 64 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`w-12 h-9 ${className}`}
        aria-hidden="true"
      >
        <path
          d="M28 8C28 16 20 26 16 32"
          className="stroke-cherry"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <path
          d="M28 8C32 16 38 24 42 30"
          className="stroke-cherry"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
        <path
          d="M28 8C34 4 44 5 49 11C42 15 33 14 28 8Z"
          className="fill-olive"
        />
        <circle cx="15" cy="35" r="7" className="fill-cherry" />
        <circle cx="43" cy="33" r="6.5" className="fill-cherry" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 260 280"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`w-48 h-auto md:w-60 ${className}`}
      aria-hidden="true"
    >
      {/* Stems */}
      <path
        d="M132 34C126 88 94 146 78 188"
        className="stroke-cherry"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M132 34C144 90 166 138 182 178"
        className="stroke-cherry"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {/* Leaves (olive only) */}
      <path
        d="M132 34C158 18 198 22 216 48C190 66 152 60 132 34Z"
        className="fill-olive"
      />
      <path
        d="M132 34C166 36 188 42 204 47"
        className="stroke-canvas"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <path
        d="M132 38C104 28 74 38 60 62C88 72 118 62 132 38Z"
        className="fill-olive"
      />
      {/* Cherries */}
      <circle cx="76" cy="212" r="34" className="fill-cherry" />
      <path
        d="M62 198C66 192 73 190 79 192"
        className="stroke-canvas"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="184" cy="202" r="31" className="fill-cherry" />
      <path
        d="M171 189C175 184 181 182 186 184"
        className="stroke-canvas"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
