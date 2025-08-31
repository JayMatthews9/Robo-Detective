import { Carousel } from "@mantine/carousel";
import { StatsSegments } from "./statsSegments";
import classes from "../css/CarouselIndicatorStyle.module.css";
import { SpiderChart } from "./radarChart";
import { DonutGraph } from "./donutChart";

export function StatsCarousel() {
  return (
    <Carousel
      controlSize={40}
      withControls
      withIndicators
      emblaOptions={{
        loop: true,
        dragFree: false,
        align: "center",
      }}
      classNames={classes}
    >
      <Carousel.Slide>
        <StatsSegments />
      </Carousel.Slide>
      <Carousel.Slide>
        <SpiderChart />
      </Carousel.Slide>
      <Carousel.Slide>
        <DonutGraph />
      </Carousel.Slide>
    </Carousel>
  );
}
