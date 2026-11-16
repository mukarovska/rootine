import { ActionCard } from "../ui/ActionCard";
import { ActionHeader } from "../ui/ActionHeader";
import { Container } from "../ui/Container";

export function DashboardTasks() {
  return (
    <Container>
      <ActionHeader title="Úkoly" />
      <Container>
        <ActionCard />
        <ActionCard />
      </Container>
    </Container>
  );
}
