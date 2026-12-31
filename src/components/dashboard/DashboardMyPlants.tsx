import { PlantCard } from "../plants/PlantCard";
import { ActionHeader } from "../ui/ActionHeader";
import { Carousel, CarouselItem } from "../ui/Carousel";
import { Container } from "../ui/Container";

export function DashboardMyPlants() {
  return (
    <Container>
      <ActionHeader title="Mé rostliny" />
      <Carousel opts={{ align: "start" }} aria-label="Mé rostliny">
        <CarouselItem>
          <PlantCard />
        </CarouselItem>
        <CarouselItem>
          <PlantCard />
        </CarouselItem>
        <CarouselItem>
          <PlantCard />
        </CarouselItem>
        <CarouselItem>
          <PlantCard />
        </CarouselItem>
        <CarouselItem>
          <PlantCard />
        </CarouselItem>
      </Carousel>
    </Container>
  );
}
