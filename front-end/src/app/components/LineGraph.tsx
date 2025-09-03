"use client";

import "@mantine/core/styles.css";
import "@mantine/charts/styles.css";
import { AreaChart } from "@mantine/charts";
import { Paper, Text } from "@mantine/core";
import classes from "../css/HouseHouldInterntChart.module.css";
import { HouseHoldMockData } from "../mockData/data";

interface YearRange {
  from: number;
  to: number;
}

interface HouseHouldInterntChartProps {
  states: string[] | "All";
  yearRange: YearRange;
}

export function HouseHouldInterntChart({
  states,
  yearRange,
}: HouseHouldInterntChartProps) {
  // Get all available states from data
  const allStates = Array.from(
    new Set(
      HouseHoldMockData.flatMap((yearEntry) =>
        yearEntry.data.map((stateEntry) => stateEntry.state)
      )
    )
  );

  // Determine which states to show
  const selectedStates =
    states === "All"
      ? allStates
      : // filter out any unknown states just in case
        states.filter((state) => allStates.includes(state));

  // Filter data by year range and map to chart-friendly flat structure
  const chartData = HouseHoldMockData.filter(({ year }) => {
    const yearNum = Number(year);
    return yearNum >= yearRange.from && yearNum <= yearRange.to;
  }).map(({ year, data }) => {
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

  // Setup series for each selected state
  const colors = [
    "indigo.6", // balanced purple-blue
    "blue.6", // medium blue
    "teal.6", // teal-green
    "orange.6", // warm orange
    "pink.6", // vibrant pink
    "red.6", // classic red
    "green.6", // medium green
    "cyan.6", // calm cyan
    "violet.6", // subtle violet
    "yellow.6", // golden yellow (not too bright)
  ];

  const series = selectedStates.map((state, i) => ({
    name: `${state} Internet Access (%)`,
    dataKey: `${state} Internet Access (%)`,
    color: colors[i % colors.length],
  }));

  // Tooltip component shows info for all selected states for that year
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
        <></>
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
