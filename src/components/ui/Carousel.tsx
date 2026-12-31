import useEmblaCarousel from "embla-carousel-react";
import * as React from "react";
import { twMerge } from "tailwind-merge";

type UseCarouselParameters = Parameters<typeof useEmblaCarousel>;
type CarouselOptions = UseCarouselParameters[0];

interface CarouselProps {
  opts?: CarouselOptions;
}

type CarouselContextProps = {
  carouselRef: ReturnType<typeof useEmblaCarousel>[0];
} & CarouselProps;

const CarouselContext = React.createContext<CarouselContextProps | null>(null);

function useCarousel() {
  const context = React.useContext(CarouselContext);

  if (!context) {
    throw new Error("useCarousel must be used within a <Carousel />");
  }

  return context;
}

function Carousel({
  opts,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & CarouselProps) {
  const [carouselRef] = useEmblaCarousel(opts);

  return (
    <CarouselContext.Provider
      value={{
        carouselRef,
      }}
    >
      <div
        className={twMerge("relative", className)}
        role="region"
        aria-roledescription="carousel"
        data-slot="carousel"
        {...props}
      >
        {children}
      </div>
    </CarouselContext.Provider>
  );
}

function CarouselContent({ className, ...props }: React.ComponentProps<"div">) {
  const { carouselRef } = useCarousel();

  return (
    <div
      ref={carouselRef}
      className="-mr-page overflow-x-clip pr-page"
      data-slot="carousel-content"
    >
      <div className={twMerge("flex", "-ml-4", className)} {...props} />
    </div>
  );
}

function CarouselItem({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      role="group"
      aria-roledescription="slide"
      data-slot="carousel-item"
      className={twMerge(
        "min-w-0 shrink-0 grow-0 basis-full",
        "pl-4",
        className,
      )}
      {...props}
    />
  );
}

export { Carousel, CarouselContent, CarouselItem };
