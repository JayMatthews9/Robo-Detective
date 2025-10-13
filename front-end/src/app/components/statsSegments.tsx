/**
 * @fileoverview Segment-based statistics component showing page views by device category.
 *
 * @remarks
 * - Built with Mantine {@link https://mantine.dev/core/progress/ | Progress} and {@link https://mantine.dev/core/simple-grid/ | SimpleGrid}.
 * - Displays a large cumulative metric with growth percentage, a stacked progress bar by device type, and per-segment details.
 * - Styled via `StatsSegments.module.css` to align with other charts (e.g., `SpiderChart`, `DonutGraph`).
 * - Fixed height (`h={400}`) ensures visual consistency when used in carousels or grid dashboards.
 */

import { IconArrowUpRight, IconDeviceAnalytics } from "@tabler/icons-react";
import { Box, Group, Paper, Progress, SimpleGrid, Text } from "@mantine/core";
import classes from "../css/StatsSegments.module.css";

const data = [
  { label: "Mobile", count: "204,001", part: 59, color: "#47d6ab" },
  { label: "Desktop", count: "121,017", part: 35, color: "#03141a" },
  { label: "Tablet", count: "31,118", part: 6, color: "#4fcdf7" },
];

/**
 * Card component showing total views, growth rate, and device breakdown.
 *
 * @remarks
 * - Header with total and growth percentage.
 * - Stacked progress bar representing device distribution.
 * - Grid below lists each category with count and percentage.
 * - Segments over 10% display a label inside the progress bar.
 *
 * @returns A styled analytics card visualizing traffic distribution.
 */
export function StatsSegments() {
  const segments = data.map((segment) => (
    <Progress.Section
      value={segment.part}
      color={segment.color}
      key={segment.color}
    >
      {segment.part > 10 && <Progress.Label>{segment.part}%</Progress.Label>}
    </Progress.Section>
  ));

  const descriptions = data.map((stat) => (
    <Box
      key={stat.label}
      style={{ borderBottomColor: stat.color }}
      className={classes.stat}
    >
      <Text tt="uppercase" fz="xs" c="dimmed" fw={700}>
        {stat.label}
      </Text>

      <Group justify="space-between" align="flex-end" gap={0}>
        <Text fw={700}>{stat.count}</Text>
        <Text c={stat.color} fw={700} size="sm" className={classes.statCount}>
          {stat.part}%
        </Text>
      </Group>
    </Box>
  ));

  return (
    <Paper
      p="md"
      radius="xl"
      h={400} // 🔹 Match height to other charts (SpiderChart, DonutGraph, etc.)
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      {/* Header */}
      <Group justify="space-between">
        <Group align="flex-end" gap="xs">
          <Text fz="xl" fw={700}>
            345,765
          </Text>
          <Text c="teal" className={classes.diff} fz="sm" fw={700}>
            <span>18%</span>
            <IconArrowUpRight
              size={16}
              style={{ marginBottom: 4 }}
              stroke={1.5}
            />
          </Text>
        </Group>
        <IconDeviceAnalytics size={22} className={classes.icon} stroke={1.5} />
      </Group>

      <Text c="dimmed" fz="sm">
        Page views compared to previous month
      </Text>

      {/* Progress Bar */}
      <Progress.Root
        size={34}
        classNames={{ label: classes.progressLabel }}
        mt={30}
      >
        {segments}
      </Progress.Root>

      {/* Device breakdown */}
      <SimpleGrid cols={{ base: 1, xs: 3 }} mt="xl">
        {descriptions}
      </SimpleGrid>
    </Paper>
  );
}
