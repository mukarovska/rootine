import type { ReactNode } from "react";
import { twJoin } from "tailwind-merge";

interface CardProps {
  className?: string;
  children: ReactNode;
}

export function Card({ className, children }: CardProps) {
  return (
    <div className={twJoin("glass rounded-2xl", className)}>{children}</div>
  );
}
