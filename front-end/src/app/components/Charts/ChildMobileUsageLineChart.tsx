import { LineChart } from "@mantine/charts";
import { Paper, Text, Stack } from "@mantine/core";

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
      // Check if ALL filters are null (show everything)
      const noFilters =
        !selectedGender &&
        !selectedAgeGroup &&
        (!normalizedState || normalizedState === "ALL");

      if (noFilters) {
        // No filters selected - average ALL entries for this year+activity
        const allEntries = data.filter(
          (d) => d.year === year && d.activity === activity
        );
        const validValues = allEntries
          .map((d) => d.usagePercent)
          .filter((v) => v !== undefined && v > 0);

        entry[activity] =
          validValues.length > 0
            ? validValues.reduce((a, b) => a + b, 0) / validValues.length
            : 0;
      } else {
        // At least one filter is selected - find matching entries
        const matchingEntries = data.filter((d) => {
          if (d.year !== year || d.activity !== activity) return false;

          // Check if this entry matches ANY of the selected filters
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

          // Return true if this entry matches at least one filter
          return matchesGender || matchesAge || matchesState;
        });

        // Average the matching values
        const validValues = matchingEntries
          .map((d) => d.usagePercent)
          .filter((v) => v !== undefined && v > 0);

        entry[activity] =
          validValues.length > 0
            ? validValues.reduce((a, b) => a + b, 0) / validValues.length
            : 0;
      }
    });

    return entry;
  });

  const colors = [
    "indigo.6",
    "blue.6",
    "teal.6",
    "green.6",
    "orange.6",
    "red.6",
    "violet.6",
    "pink.6",
    "cyan.6",
    "lime.6",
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
      style={{
        fontSize: "15px",
      }}
    />
  );
}
