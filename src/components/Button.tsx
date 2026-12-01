import Link from "next/link";
import type { ReactNode } from "react";

interface ButtonBaseProps {
  variant?: "primary" | "secondary";
  children: ReactNode;
  className?: string;
}

interface LinkButtonProps extends ButtonBaseProps {
  href: string;
  onClick?: never;
  type?: never;
}

interface ActionButtonProps extends ButtonBaseProps {
  href?: never;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
}

type ButtonProps = LinkButtonProps | ActionButtonProps;

export function Button({
  variant = "primary",
  children,
  className = "",
  ...rest
}: ButtonProps) {
  const base =
    "inline-flex min-h-[48px] items-center justify-center rounded-full px-7 py-3 font-sans text-16 font-medium transition-colors";

  const variants = {
    primary: "bg-berry text-canvas hover:bg-cherry",
    secondary:
      "border border-berry text-berry bg-transparent hover:bg-berry/12",
  };

  const classes = `${base} ${variants[variant]} ${className}`;

  if ("href" in rest && rest.href) {
    return (
      <Link href={rest.href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={rest.type ?? "button"}
      onClick={rest.onClick}
      className={classes}
    >
      {children}
    </button>
  );
}
