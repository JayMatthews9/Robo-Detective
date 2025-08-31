import { DonutChart } from '@mantine/charts';
import { Paper, Group, Text } from '@mantine/core';
import { IconChartDonut } from '@tabler/icons-react';
import { DonutData } from '../mockData/data'; // Replace with your actual data

export function DonutGraph() {
  return (
    <Paper
      withBorder
      p="md"
      radius="md"
      h={400}
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
    >
      {/* Header */}
      <Group justify="space-between">
        <Text fz="xl" fw={700} c="white">
          Content Source Breakdown
        </Text>
        <IconChartDonut size={22} stroke={1.5} color="white" />
      </Group>

      <Text c="dimmed" fz="sm" mt={4}>
        Shows proportional distribution across categories
      </Text>

      {/* Chart Centered */}
      <div style={{ flexGrow: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <DonutChart
          tooltipDataSource="segment"
          size={220} // slightly larger for better visibility in card
          thickness={28}
          data={DonutData}
          chartLabel="Users by country"
        />
      </div>
    </Paper>
  );
}
