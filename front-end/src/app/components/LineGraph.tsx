/**
 * @fileoverview Line chart visualising household internet access (actual vs predicted) by state.
 *
 * @remarks
 * Renders a Mantine {@link https://mantine.dev/charts/line-chart/ | LineChart} comparing
 * historical (solid) and predicted (dashed) percentages of households with internet access
 * for the first selected state. The chart merges series across years, provides a rich
 * custom tooltip with raw values (with‐internet count, total households, percentage),
 * and falls back to an informative empty state when no data matches the filters.
 * Styling hooks into a local CSS module for consistent theming.
 */

"use client";

import "@mantine/core/styles.css";
import "@mantine/charts/styles.css";
import { LineChart } from "@mantine/charts";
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
  states: string[];
  yearRange: YearRange;
  backendData: YearData[];
}

/**
 * Line chart for household internet access (actual vs predicted) for the selected state.
 *
 * @remarks
 * - Accepts a multi-year dataset and filters it to the requested `yearRange`.  
 * - Automatically extracts the first valid state from `states` present in `backendData`.  
 * - Splits series into **Actual** (≤ 2017, solid line) and **Predicted** (≥ 2017, dashed line), adding
 *   a bridge point at 2018 to visually connect lines.  
 * - Custom tooltip shows year, state, and detailed metrics (counts and percentage).  
 * - Displays a friendly error panel when no series can be rendered.
 *
 * @param props - Component props.
 * @param props.states - Candidate state names; the first present in the dataset is charted.
 * @param props.yearRange - Inclusive range `{ from, to }` used to filter the dataset.
 * @param props.backendData - Array of yearly entries where each year contains per-state metrics.
 *
 * @returns A responsive Mantine `LineChart` with actual and predicted series, or a fallback message if no data.
 *
 * @example
 * ```tsx
 * <HouseHouldInterntChart
 *   states={['Victoria', 'NSW']}
 *   yearRange={{ from: 2011, to: 2023 }}
 *   backendData={[
 *     { year: '2015', data: [{ state: 'Victoria', With_Internet: 1800000, Total_Households: 2200000, With_Internet_Percentage: 81.8 }]},
 *     { year: '2019', data: [{ state: 'Victoria', With_Internet: 2000000, Total_Households: 2300000, With_Internet_Percentage: 87.0 }]},
 *     // ...
 *   ]}
 * />
 * ```
 */
export function HouseHouldInterntChart({
  states,
  yearRange,
  backendData,
}: HouseHouldInterntChartProps) {
  const allStates = Array.from(
    new Set(
      backendData.flatMap((yearEntry) =>
        yearEntry.data.map((stateEntry) => stateEntry.state)
      )
    )
  );

  const selectedStates = states.filter((state) => allStates.includes(state));
  const selectedState = selectedStates[0]; // first selected state

  const filteredData = backendData.filter(({ year }) => {
    const y = Number(year);
    return y >= yearRange.from && y <= yearRange.to;
  });

  // Split actual and predicted data (<=2017 actual, >=2017 predicted)
  const actualData = filteredData.filter((entry) => Number(entry.year) <= 2017);
  const predictedData = filteredData.filter(
    (entry) => Number(entry.year) >= 2017
  );

  // Map actual data with extra raw fields
  const actualChartData = actualData.map(({ year, data }) => {
    const entry: Record<string, any> = { year };
    if (selectedState) {
      const stateData = data.find((d) => d.state === selectedState);
      if (stateData) {
        entry[`${selectedState} Actual`] = stateData.With_Internet_Percentage;
        entry[`${selectedState} Actual With_Internet`] =
          stateData.With_Internet;
        entry[`${selectedState} Actual Total_Households`] =
          stateData.Total_Households;
        entry[`${selectedState} Actual With_Internet_Percentage`] =
          stateData.With_Internet_Percentage;
      }
    }
    return entry;
  });

  // Add bridging 2018 point with null Actual to connect line properly
  actualChartData.push({ year: "2018", [`${selectedState} Actual`]: null });
  actualChartData.sort((a, b) => Number(a.year) - Number(b.year));

  // Map predicted data with extra raw fields
  const predictedChartData = predictedData.map(({ year, data }) => {
    const entry: Record<string, any> = { year };
    if (selectedState) {
      const stateData = data.find((d) => d.state === selectedState);
      if (stateData) {
        entry[`${selectedState} Predicted`] =
          stateData.With_Internet_Percentage;
        entry[`${selectedState} Predicted With_Internet`] =
          stateData.With_Internet;
        entry[`${selectedState} Predicted Total_Households`] =
          stateData.Total_Households;
        entry[`${selectedState} Predicted With_Internet_Percentage`] =
          stateData.With_Internet_Percentage;
      }
    }
    return entry;
  });

  // Add bridging 2018 point with predicted value from 2019 (or first predicted)
  const predicted2019 = predictedChartData.find((d) => d.year === "2019");
  if (predicted2019) {
    predictedChartData.push({
      year: "2018",
      [`${selectedState} Predicted`]:
        predicted2019[`${selectedState} Predicted`],
      [`${selectedState} Predicted With_Internet`]:
        predicted2019[`${selectedState} Predicted With_Internet`],
      [`${selectedState} Predicted Total_Households`]:
        predicted2019[`${selectedState} Predicted Total_Households`],
      [`${selectedState} Predicted With_Internet_Percentage`]:
        predicted2019[`${selectedState} Predicted With_Internet_Percentage`],
    });
  }

  predictedChartData.sort((a, b) => Number(a.year) - Number(b.year));

  // Combine actual and predicted into one dataset by year, merging by year key
  const yearSet = new Set([
    ...actualChartData.map((d) => d.year),
    ...predictedChartData.map((d) => d.year),
  ]);

  const combinedData = Array.from(yearSet)
    .sort((a, b) => Number(a) - Number(b))
    .map((year) => {
      return {
        year,
        ...actualChartData.find((d) => d.year === year),
        ...predictedChartData.find((d) => d.year === year),
      };
    });

  // Colors map
  const colorsMap: Record<string, string> = {
    Victoria: "blue.6",
    NSW: "green.6",
    Queensland: "red.6",
    SouthAustralia: "teal.6",
    Tasmania: "pink.6",
    WesternAustralia: "orange.6",
    NorthernTerritory: "cyan.6",
    ACT: "violet.6",
  };

  const defaultColor = "indigo.6";

  function formatLargeNumber(num: number): string {
    if (num >= 1_000_000_000) return (num / 1_000_000_000).toFixed(1) + " B";
    if (num >= 1_000_000) return (num / 1_000_000).toFixed(1) + " M";
    if (num >= 1_000) return (num / 1_000).toFixed(1) + " K";
    return num.toString();
  }

  const series = selectedState
    ? [
        {
          name: `${selectedState} Actual`,
          dataKey: `${selectedState} Actual`,
          color: colorsMap[selectedState] || defaultColor,
          // solid line
        },
        {
          name: `${selectedState} Predicted`,
          dataKey: `${selectedState} Predicted`,
          color: colorsMap[selectedState] || defaultColor,
          strokeDasharray: "5 5", // dashed line for predicted
        },
      ]
    : [];

  function ChartTooltip({
    label,
    payload,
  }: {
    label: React.ReactNode;
    payload: any[] | undefined;
  }) {
    if (!payload || payload.length === 0 || !selectedState) return null;

    const data = payload[0].payload;

    // Helper to render detail if exists
    function renderDetail(prefix: string) {
      const withInternet = data[`${selectedState} ${prefix} With_Internet`];
      const totalHH = data[`${selectedState} ${prefix} Total_Households`];
      const percentage =
        data[`${selectedState} ${prefix} With_Internet_Percentage`];

      if (
        withInternet === undefined ||
        totalHH === undefined ||
        percentage === undefined
      )
        return null;

      return (
        <>
          <Text fz="xs" c={prefix === "Actual" ? "blue" : "orange"}>
            With Internet: {formatLargeNumber(withInternet)}
          </Text>
          <Text fz="xs" c={prefix === "Actual" ? "blue" : "orange"}>
            Total Households: {formatLargeNumber(totalHH)}
          </Text>
          <Text fz="xs" c={prefix === "Actual" ? "blue" : "orange"}>
            Percentage: {percentage}%
          </Text>
        </>
      );
    }

    return (
      <Paper p="xl" shadow="lg" radius="lg" style={{ minWidth: 280 }}>
        <Text fw={600} mb={5} fz="xl">
          Year: {label}
        </Text>
        <Text fw={700} fz="lg" mb={4}>
          {selectedState}
        </Text>
        {data[`${selectedState} Actual`] !== undefined &&
          data[`${selectedState} Actual`] !== null && (
            <>
              {renderDetail("Actual")}
            </>
          )}

        {/* Show Predicted only if year is NOT 2017 */}
        {label !== "2017" &&
          data[`${selectedState} Predicted`] !== undefined &&
          data[`${selectedState} Predicted`] !== null && (
            <>
              {renderDetail("Predicted")}
            </>
          )}
      </Paper>
    );
  }

  return combinedData.length > 0 && series.length > 0 ? (
    <LineChart
      h={400}
      data={combinedData}
      withPointLabels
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
