import type { ReactNode } from "react";

import { BottomNavigation } from "./BottomNavigation";

interface MenuLayoutProps {
  children: ReactNode;
}

export function MenuLayout({ children }: MenuLayoutProps) {
  return (
    <div className="overflow-x-clip relative">
      <main className="p-page pb-22 min-h-dvh flex flex-col gap-5">
        {children}
      </main>
      <BottomNavigation />
    </div>
  );
}
