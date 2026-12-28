import type { ReactNode } from "react";

interface ContainerProps {
  direction?: "horizontal" | "vertical";
  children: ReactNode;
}

export function Container({
  direction = "vertical",
  children,
}: ContainerProps) {
  return (
    <div
      className={`flex gap-2.5 ${direction === "vertical" ? "flex-col" : ""}`}
    >
      {children}
    </div>
  );
}
