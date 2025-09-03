"use client";

import '@mantine/core/styles.css';
import '@mantine/charts/styles.css';
import { LineChart } from '@mantine/charts';


const data = [
  { date: "Mar 20", Apples: 10, Oranges: 5 },
  { date: "Mar 21", Apples: 15, Oranges: 8 },
  { date: "Mar 22", Apples: 12, Oranges: 10 },
  { date: "Mar 23", Apples: 18, Oranges: 12 },
  { date: "Mar 24", Apples: 20, Oranges: 15 },
];

export function ExampleLineChart() {
  return (
    <LineChart
      h={300}
      data={data}
      dataKey="date"
      withLegend
      withPointLabels
      series={[
        { name: 'Apples', color: 'indigo.6' },
        { name: 'Oranges', color: 'blue.6' },
      ]}
    />
  );
}