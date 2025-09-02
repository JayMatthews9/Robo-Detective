import { RadarChart } from "@mantine/charts";
import { Paper, Text, Group, Box } from "@mantine/core";
import { IconArrowUpRight, IconChartRadar } from "@tabler/icons-react";
import { RadarData } from "../mockData/data";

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
