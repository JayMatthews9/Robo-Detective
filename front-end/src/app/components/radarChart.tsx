/**
 * @fileoverview Radar (spider) chart visualizing AI content detection performance across categories.
 *
 * @remarks
 * - Built with Mantine {@link https://mantine.dev/charts/radar-chart/ | RadarChart} for radial data visualization.
 * - Displays two data series (Initial vs Latest Scores) drawn from static `RadarData`.
 * - Wrapped in a styled Mantine {@link https://mantine.dev/core/paper/ | Paper} container with header, subtitle, and iconography.
 * - Intended for analytics dashboards or performance comparison panels.
 */

import { RadarChart } from "@mantine/charts";
import { Paper, Text, Group, Box } from "@mantine/core";
import { IconArrowUpRight, IconChartRadar } from "@tabler/icons-react";
import { RadarData } from "../mockData/data";

/**
 * Spider/radar chart component for displaying comparative AI content detection metrics.
 *
 * @remarks
 * **Layout**
 * - Header shows title, trend indicator (+12% improvement), and a {@link https://tabler-icons.io/ | Tabler} radar icon.
 * - Subheading clarifies metric context (“Performance comparison across categories and months”).
 * - Chart area expands to fill available vertical space (`flexGrow: 1`).
 *
 * **Chart configuration**
 * - `data`: Imported `RadarData` array defining categories (under the `skill` key) and series values.
 * - `series`: Two series visualized — `"Initial Score"` (blue) and `"Latest Score"` (green).
 * - Enables grid, axes, legend, tooltips, and data point dots for readability.
 *
 * **Usage**
 * - Ideal for summarizing comparative performance data between time periods, models, or evaluation metrics.
 * - Can be reused with other datasets following the same key structure.
 *
 * @returns A styled Mantine Paper containing a labeled radar chart.
 */
export function SpiderChart() {
  return (
    <Paper
      p="md"
      radius="xl"
      h={400}
      style={{ display: "flex", flexDirection: "column" }}
    >
      {/* Header Section */}
      <Group justify="space-between">
        <Group align="flex-end" gap="xs">
          <Text fz="xl" fw={700}>
            AI Content Detection
          </Text>
          <Text c="cyan" fz="sm" fw={700}>
            <span>+12%</span>
            <IconArrowUpRight
              size={16}
              style={{ marginBottom: 4 }}
              stroke={1.5}
            />
          </Text>
        </Group>
        <IconChartRadar size={22} stroke={1.5} />
      </Group>

      {/* Subheading */}
      <Text c="dimmed" fz="sm" mt={4}>
        Performance comparison across categories and months
      </Text>

      {/* Chart Container */}
      <Box mt="md" style={{ flexGrow: 1 }}>
        <RadarChart
          h="100%"
          data={RadarData}
          dataKey="skill" // Axis names key
          series={[
            { name: "Initial Score", color: "blue.6", opacity: 0.4 },
            { name: "Latest Score", color: "green.6", opacity: 0.2 },
          ]}
          withPolarGrid
          withPolarAngleAxis
          withPolarRadiusAxis
          withTooltip
          withDots
          withLegend
        />
      </Box>
    </Paper>
  );
}
