import { createFileRoute } from "@tanstack/react-router";

import { DashboardHeader } from "../components/dashboard/DashboardHeader";
import { DashboardMyPlants } from "../components/dashboard/DashboardMyPlants";
import { DashboardTasks } from "../components/dashboard/DashboardTasks";
import { MenuLayout } from "../components/layouts/MenuLayout";

export const Route = createFileRoute("/")({
  component: DashboardPage,
});

function DashboardPage() {
  return (
    <MenuLayout>
      <DashboardHeader />
      <DashboardMyPlants />
      <DashboardTasks />
    </MenuLayout>
  );
}
