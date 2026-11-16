import type { ElementType, ReactNode } from "react";
import { twMerge } from "tailwind-merge";

type TextColor = "primary" | "secondary";
type TextVariant = "h1" | "h2" | "base" | "small";
type TextWeight = "normal" | "bold";

interface TextProps {
  children: ReactNode;
  color?: TextColor;
  variant?: TextVariant;
  weight?: TextWeight;
  className?: string;
  as?: ElementType;
}

const colors: Record<TextColor, string> = {
  primary: "text-primary",
  secondary: "text-secondary",
};

const variants: Record<TextVariant, string> = {
  h1: "text-h1",
  h2: "text-h2",
  base: "text-base",
  small: "text-small",
};

const weights: Record<TextWeight, string> = {
  normal: "font-extralight",
  bold: "font-bold",
};

export function Text({
  children,
  color = "primary",
  variant = "base",
  weight = "normal",
  as,
  className,
}: TextProps) {
  const Component =
    variant === "h1" ? "h1" : variant === "h2" ? "h2" : (as ?? "p");

  return (
    <Component
      className={twMerge(
        `${colors[color]} ${variants[variant]} ${weights[weight]}`,
        className,
      )}
    >
      {children}
    </Component>
  );
}
