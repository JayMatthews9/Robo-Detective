"use client";

import "@mantine/core/styles.css";
import "@mantine/charts/styles.css";
import { AreaChart } from "@mantine/charts";
import { Paper, Text } from "@mantine/core";
import classes from "../css/HouseHouldInterntChart.module.css";

interface YearRange {
  from: number;
  to: number;
}

interface HouseholdEntry {
  state: string;
  With_Internet: number;
  Total_Households: number;
  With_Internet_Percentage: number;
}

interface YearData {
  year: string;
  data: HouseholdEntry[];
}

interface HouseHouldInterntChartProps {
  states: string[]; // no "All" now, already handled in parent
  yearRange: YearRange;
  backendData: YearData[]; // new prop for dynamic data
}

export function HouseHouldInterntChart({
  states,
  yearRange,
  backendData,
}: HouseHouldInterntChartProps) {
  // Extract all unique states from backendData
  const allStates = Array.from(
    new Set(
      backendData.flatMap((yearEntry) =>
        yearEntry.data.map((stateEntry) => stateEntry.state)
      )
    )
  );

  // Filter states that are actually in the data, just in case
  const selectedStates = states.filter((state) => allStates.includes(state));

  // Filter data by year range
  const filteredData = backendData.filter(({ year }) => {
    const yearNum = Number(year);
    return yearNum >= yearRange.from && yearNum <= yearRange.to;
  });

  // Map filtered data to chart format
  const chartData = filteredData.map(({ year, data }) => {
    const entry: Record<string, any> = { year };

    selectedStates.forEach((state) => {
      const stateData = data.find((d) => d.state === state);
      if (stateData) {
        entry[`${state} Internet Access (%)`] =
          stateData.With_Internet_Percentage;
        entry[`${state} With_Internet`] = stateData.With_Internet;
        entry[`${state} Total_Households`] = stateData.Total_Households;
      }
    });

    return entry;
  });

  // Colors for series
  const colors = [
    "indigo.6",
    "blue.6",
    "teal.6",
    "orange.6",
    "pink.6",
    "red.6",
    "green.6",
    "cyan.6",
    "violet.6",
    "yellow.6",
  ];

  // Setup series for selected states
  const series = selectedStates.map((state, i) => ({
    name: `${state} Internet Access (%)`,
    dataKey: `${state} Internet Access (%)`,
    color: colors[i % colors.length],
  }));

  // Tooltip content for chart
  function ChartTooltip({
    label,
    payload,
  }: {
    label: React.ReactNode;
    payload: any[] | undefined;
  }) {
    if (!payload || payload.length === 0) return null;

    const data = payload[0].payload;

    return (
      <Paper p="xl" shadow="lg" radius="lg" style={{ minWidth: 280 }}>
        <Text fw={600} mb={5} fz="xl">
          Year: {label}
        </Text>
        {selectedStates.map((state) => (
          <div key={state} style={{ marginBottom: 8 }}>
            <Text fw={700} fz="lg">
              {state}
            </Text>
            <Text c="blue" fz="xs">
              With Internet:{" "}
              {Intl.NumberFormat("en", {
                notation: "compact",
                compactDisplay: "short",
                maximumFractionDigits: 2,
              }).format(data[`${state} With_Internet`] ?? 0)}
            </Text>
            <Text c="green" fz="xs">
              Total Households:{" "}
              {Intl.NumberFormat("en", {
                notation: "compact",
                compactDisplay: "short",
                maximumFractionDigits: 2,
              }).format(data[`${state} Total_Households`] ?? 0)}
            </Text>
            <Text c="indigo" fz="xs">
              Percentage: {data[`${state} Internet Access (%)`] ?? "N/A"}%
            </Text>
          </div>
        ))}
      </Paper>
    );
  }

  // Render chart or no data message
  return chartData.length > 0 && series.length > 0 ? (
    <AreaChart
      h={400}
      data={chartData}
      dataKey="year"
      series={series}
      tooltipProps={{
        content: ({ label, payload }) => (
          <ChartTooltip label={label} payload={payload} />
        ),
      }}
      withLegend
      xAxisLabel="Year"
      yAxisLabel="%"
      curveType="natural"
      tickLine="xy"
      tooltipAnimationDuration={200}
      unit="%"
      className={classes.root}
      legendProps={{ verticalAlign: "bottom" }}
      withGradient
    />
  ) : (
    <Paper
      p="lg"
      radius="xl"
      shadow="sm"
      style={{
        height: 400,
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text c="red.4" size="lg" fw={500}>
        No data available for the selected state(s) and/or year range.
      </Text>
    </Paper>
  );
}
