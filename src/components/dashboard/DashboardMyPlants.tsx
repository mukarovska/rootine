import { PlantCard } from "../plants/PlantCard";
import { ActionHeader } from "../ui/ActionHeader";
import { Container } from "../ui/Container";

export function DashboardMyPlants() {
  return (
    <Container>
      <ActionHeader title="Mé rostliny" />
      <Container direction="horizontal">
        <PlantCard />
        <PlantCard />
      </Container>
    </Container>
  );
}
