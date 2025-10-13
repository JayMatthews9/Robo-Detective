/**
 * @fileoverview Carousel displaying rotating analytics components for the dashboard.
 *
 * @remarks
 * - Built using Mantine {@link https://mantine.dev/others/carousel/ | Carousel} with indicator and control styling.
 * - Cycles through three analytic visualizations:
 *   1. {@link StatsSegments} – segmented statistics summary.
 *   2. {@link SpiderChart} – radar chart for comparative performance.
 *   3. {@link DonutGraph} – donut chart breakdown of data proportions.
 * - Configured with looping enabled (`emblaOptions.loop = true`) for continuous rotation.
 * - Custom indicator styling applied via `CarouselIndicatorStyle.module.css`.
 */

import { Carousel } from "@mantine/carousel";
import { StatsSegments } from "./statsSegments";
import classes from "../css/CarouselIndicatorStyle.module.css";
import { SpiderChart } from "./radarChart";
import { DonutGraph } from "./donutChart";

/**
 * Carousel component for switching between multiple analytics charts.
 *
 * @remarks
 * **Behavior**
 * - Displays one slide at a time; users can navigate using arrows or indicator dots.
 * - Embla options disable drag-free scrolling for smoother snapping between charts.
 * - Designed for use in parent dashboards summarizing user or module performance.
 *
 * **Slides**
 * - Each slide contains a standalone data visualization component (`StatsSegments`, `SpiderChart`, `DonutGraph`).
 *
 * @returns A looping, indicator-based carousel cycling through analytics visualizations.
 */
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
