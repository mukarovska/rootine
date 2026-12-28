import { PlantCard } from "../plants/PlantCard";
import { ActionHeader } from "../ui/ActionHeader";
import { Carousel, CarouselContent, CarouselItem } from "../ui/Carousel";
import { Container } from "../ui/Container";

export function DashboardMyPlants() {
  return (
    <Container>
      <ActionHeader title="Mé rostliny" />
      <Carousel opts={{ align: "start" }}>
        <CarouselContent className="-ml-2.5">
          <CarouselItem className="basis-auto pl-2.5">
            <PlantCard />
          </CarouselItem>
          <CarouselItem className="basis-auto pl-2.5">
            <PlantCard />
          </CarouselItem>
          <CarouselItem className="basis-auto pl-2.5">
            <PlantCard />
          </CarouselItem>
          <CarouselItem className="basis-auto pl-2.5">
            <PlantCard />
          </CarouselItem>
          <CarouselItem className="basis-auto pl-2.5">
            <PlantCard />
          </CarouselItem>
        </CarouselContent>
      </Carousel>
    </Container>
  );
}
