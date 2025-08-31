import { RadarChart } from '@mantine/charts';
import { Paper, Text, Group, Box } from '@mantine/core';
import {
  IconArrowUpRight,
  IconChartRadar,
} from '@tabler/icons-react';
import { RadarData } from '../mockData/data'; // Use your real or mock data

export function SpiderChart() {
  return (
    <Paper
      withBorder
      p="md"
      radius="md"
      h={400} // Match height with StatsSegments
      style={{ display: 'flex', flexDirection: 'column' }}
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
          h="100%" // Fills available vertical space
          data={RadarData}
          dataKey="product"
          series={[
            { name: 'Sales January', color: 'lime.4', opacity: 0.1 },
            { name: 'Sales February', color: 'cyan.4', opacity: 0.1 },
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
