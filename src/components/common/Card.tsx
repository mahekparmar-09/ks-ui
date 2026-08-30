import { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  as?: "div" | "section" | "article";
}

export default function Card({ children, className = "", as: As = "div" }: CardProps) {
  return (
    <As
      className={`rounded-2xl border border-black/5 bg-white shadow-sm transition hover:shadow-md ${className}`}
    >
      {children}
    </As>
  );
}
