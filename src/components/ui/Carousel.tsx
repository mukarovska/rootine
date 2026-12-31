import useEmblaCarousel from "embla-carousel-react";
import * as React from "react";
import { twMerge } from "tailwind-merge";

type UseCarouselParameters = Parameters<typeof useEmblaCarousel>;
type CarouselOptions = UseCarouselParameters[0];

interface CarouselProps {
  opts?: CarouselOptions;
}

function Carousel({
  opts,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & CarouselProps) {
  const [carouselRef] = useEmblaCarousel(opts);

  return (
    <div role="region" aria-roledescription="carousel" {...props}>
      <div ref={carouselRef} className="-mr-page overflow-x-clip pr-page">
        <div className={twMerge("flex", "-ml-2.5", className)}>{children}</div>
      </div>
    </div>
  );
}

function CarouselItem({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      role="group"
      aria-roledescription="slide"
      className={twMerge(
        "min-w-0 shrink-0 grow-0 basis-auto",
        "pl-2.5",
        className,
      )}
      {...props}
    />
  );
}

export { Carousel, CarouselItem };
