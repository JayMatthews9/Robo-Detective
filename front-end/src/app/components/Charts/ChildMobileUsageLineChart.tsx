/**
 * @fileoverview Line chart of children’s mobile activities over time.
 *
 * @remarks
 * Builds a multi-series {@link https://mantine.dev/charts/line-chart/ | Mantine LineChart}
 * from flat entries and applies optional filters (Gender / Age / State).
 * With no filters, the chart shows the average usage per activity per year.
 * Renders a friendly empty state when no data/series are available.
 */

import { LineChart } from "@mantine/charts";
import { Paper, Text, Stack } from "@mantine/core";

/**
 * A single observation of mobile activity usage.
 *
 * @remarks
 * Used as the input row shape for the chart’s `data` prop.
 */
type ChildrenMobileUsageEntry = {
  categoryType: string;
  categoryValue: string;
  year: number;
  activity: string;
  usagePercent: number;
};

type Props = {
  data?: ChildrenMobileUsageEntry[];
  selectedGender: string | null;
  selectedAgeGroup: string | null;
  selectedState: string | null;
};

/**
 * Multi-series line chart of children’s mobile activity usage (%), filterable by gender, age, or state.
 *
 * @remarks
 * - **No filters:** averages all matching rows per activity/year.
 * - **With filters:** includes rows matching any selected dimension (gender OR age OR state).
 * - Series are generated per distinct activity; colors cycle through a predefined palette.
 * - Custom tooltip sorts activities by value (desc) for quick comparison.
 * - Shows an empty-state card when `chartData` or `series` is empty.
 *
 * @param props - Component props.
 * @param props.data - Flat list of usage observations (default: `[]`).
 * @param props.selectedGender - Active gender filter (`"Boys"`/`"Girls"`), or `null`.
 * @param props.selectedAgeGroup - Active age-group filter (e.g., `"6–9 y/o"`), or `null`.
 * @param props.selectedState - Active state filter (`"ALL" | "NSW/ACT" | "QLD" | "SA/NT" | "VIC/TAS" | "WA"`), or `null`.
 * @returns A responsive line chart (with legend, grid, tooltips) of activity usage over time.
 */
export function ChildMobileUsageLineChart({
  data = [],
  selectedGender,
  selectedAgeGroup,
  selectedState,
}: Props) {
  const years = Array.from(new Set(data.map((d) => d.year))).sort();
  const activities = Array.from(new Set(data.map((d) => d.activity))).sort();

  const stateValueMap: Record<string, string> = {
    ALL: "ALL",
    "NSW/ACT": "NSW/ACT",
    QLD: "QLD",
    "SA/NT": "SA/NT",
    "VIC/TAS": "VIC/TAS",
    WA: "WA",
  };

  const normalizedState =
    selectedState && stateValueMap[selectedState]
      ? stateValueMap[selectedState]
      : null;

  const chartData = years.map((year) => {
    const entry: Record<string, any> = { date: year.toString() };

    activities.forEach((activity) => {
      const noFilters =
        !selectedGender &&
        !selectedAgeGroup &&
        (!normalizedState || normalizedState === "ALL");

      if (noFilters) {
        const allEntries = data.filter(
          (d) => d.year === year && d.activity === activity
        );
        const validValues = allEntries
          .map((d) => d.usagePercent)
          .filter((v) => v !== undefined && v > 0);

        const avgValue =
          validValues.length > 0
            ? validValues.reduce((a, b) => a + b, 0) / validValues.length
            : 0;

        entry[activity] = Math.round(avgValue * 10) / 10;
      } else {
        const matchingEntries = data.filter((d) => {
          if (d.year !== year || d.activity !== activity) return false;

          const matchesGender = selectedGender
            ? d.categoryType === "Gender" && d.categoryValue === selectedGender
            : false;

          const matchesAge = selectedAgeGroup
            ? d.categoryType === "Age" && d.categoryValue === selectedAgeGroup
            : false;

          const matchesState =
            normalizedState && normalizedState !== "ALL"
              ? d.categoryType === "State/Territory" &&
                d.categoryValue === normalizedState
              : false;

          return matchesGender || matchesAge || matchesState;
        });

        const validValues = matchingEntries
          .map((d) => d.usagePercent)
          .filter((v) => v !== undefined && v > 0);

        const avgValue =
          validValues.length > 0
            ? validValues.reduce((a, b) => a + b, 0) / validValues.length
            : 0;

        entry[activity] = Math.round(avgValue * 10) / 10;
      }
    });

    return entry;
  });

  // 25 distinct, vibrant colors that are easy to distinguish
  // Child-friendly and parent-appropriate palette
  const colors = [
    "#2563eb", // Bright Blue
    "#dc2626", // Bright Red
    "#16a34a", // Forest Green
    "#ea580c", // Orange
    "#9333ea", // Purple
    "#0891b2", // Cyan
    "#ca8a04", // Gold
    "#e11d48", // Rose
    "#059669", // Emerald
    "#7c3aed", // Violet
    "#0284c7", // Sky Blue
    "#d97706", // Amber
    "#db2777", // Pink
    "#065f46", // Dark Green
    "#4f46e5", // Indigo
    "#be123c", // Dark Rose
    "#0d9488", // Teal
    "#b45309", // Dark Orange
    "#7e22ce", // Dark Purple
    "#0369a1", // Dark Sky
    "#15803d", // Green
    "#be185d", // Dark Pink
    "#1d4ed8", // Dark Blue
    "#c2410c", // Dark Orange-Red
    "#6366f1", // Light Indigo
  ];

  const series = activities.map((activity, idx) => ({
    name: activity,
    color: colors[idx % colors.length],
  }));

  if (chartData.length === 0 || series.length === 0) {
    return (
      <Paper
        p={48}
        radius="xl"
        shadow="sm"
        style={{
          textAlign: "center",
          background: "#f8fafc",
          height: 400,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Stack align="center" gap={16}>
          <Text size="56px">📊</Text>
          <Text size="xl" fw={700} c="gray.7">
            No Data Available
          </Text>
          <Text size="md" c="gray.5">
            Try adjusting your filters to see activity trends
          </Text>
        </Stack>
      </Paper>
    );
  }

  return (
    <LineChart
      data={chartData}
      dataKey="date"
      series={series}
      curveType="linear"
      h={450}
      withLegend
      legendProps={{
        verticalAlign: "bottom",
        height: 90,
      }}
      xAxisLabel="Year"
      yAxisLabel="Usage Percentage (%)"
      tickLine="xy"
      gridAxis="xy"
      tooltipAnimationDuration={200}
      unit="%"
      withTooltip
      valueFormatter={(value) => `${value.toFixed(1)}%`}
      tooltipProps={{
        content: ({ label, payload }) => {
          if (!payload || payload.length === 0) return null;

          const sortedPayload = [...payload].sort(
            (a, b) => (b.value as number) - (a.value as number)
          );

          return (
            <Paper
              p="md"
              shadow="lg"
              radius="lg"
              style={{
                background: "white",
                minWidth: 240,
                fontFamily:
                  "'Inter', 'Segoe UI', 'Roboto', 'Helvetica Neue', sans-serif",
              }}
            >
              <Text
                size="lg"
                fw={700}
                mb={10}
                style={{
                  fontFamily:
                    "'Inter', 'Segoe UI', 'Roboto', 'Helvetica Neue', sans-serif",
                  color: "#1e293b",
                }}
              >
                Year: {label}
              </Text>
              <Stack gap={8}>
                {sortedPayload.map((item: any) => (
                  <Text
                    key={item.name}
                    size="md"
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      fontFamily:
                        "'Inter', 'Segoe UI', 'Roboto', 'Helvetica Neue', sans-serif",
                      color: "#334155",
                      lineHeight: 1.6,
                    }}
                  >
                    <span
                      style={{
                        width: 16,
                        height: 16,
                        backgroundColor: item.color,
                        display: "inline-block",
                        borderRadius: 3,
                        flexShrink: 0,
                      }}
                    />
                    <span style={{ flex: 1 }}>{item.name}:</span>
                    <span style={{ fontWeight: 600, color: "#0f172a" }}>
                      {item.value.toFixed(1)}%
                    </span>
                  </Text>
                ))}
              </Stack>
            </Paper>
          );
        },
      }}
      style={{
        fontSize: "15px",
      }}
    />
  );
}
