import { ButtonHTMLAttributes, ReactNode } from "react";
import Link from "next/link";

type Variant = "primary" | "secondary" | "ghost";

interface BaseProps {
  children: ReactNode;
  variant?: Variant;
  className?: string;
  fullWidth?: boolean;
}

const VARIANT_CLASSES: Record<Variant, string> = {
  primary: "bg-ks-green-deep text-white hover:bg-ks-green-deep/90 shadow-sm",
  secondary: "border-2 border-ks-green-deep text-ks-green-deep hover:bg-ks-green-deep/5",
  ghost: "text-ks-green-deep hover:bg-ks-gold-soft",
};

interface ButtonProps extends BaseProps, Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  href?: undefined;
}

interface LinkButtonProps extends BaseProps {
  href: string;
  "aria-label"?: string;
}

export default function Button({
  children,
  variant = "primary",
  className = "",
  fullWidth = false,
  href,
  ...rest
}: ButtonProps | LinkButtonProps) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40 ${
    VARIANT_CLASSES[variant]
  } ${fullWidth ? "w-full" : ""} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes} aria-label={(rest as LinkButtonProps)["aria-label"]}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  );
}
