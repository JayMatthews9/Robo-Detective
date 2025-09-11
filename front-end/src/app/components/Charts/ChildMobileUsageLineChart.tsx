import { ChartTooltip, LineChart } from "@mantine/charts";
import classes from "../../css/HouseHouldInterntChart.module.css";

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

  // Map UI state option to API state categoryValue
  const stateValueMap: Record<string, string> = {
    ALL: "ALL",
    "NSW/ACT": "NSW/ACT",
    QLD: "QLD",
    "SA/NT": "SA/NT",  // adjust here if API has spaces, e.g. "SA / NT"
    "VIC/TAS": "VIC/TAS",
    WA: "WA",
  };

  // Normalize selectedState to API value
  const normalizedState =
    selectedState && stateValueMap[selectedState]
      ? stateValueMap[selectedState]
      : null;

  // Debug print to verify available states in data and current filter
  // Uncomment for debugging:
  // console.log(
  //   "Available states:",
  //   Array.from(
  //     new Set(
  //       data
  //         .filter((d) => d.categoryType.toLowerCase() === "state")
  //         .map((d) => d.categoryValue)
  //     )
  //   )
  // );
  // console.log("Filtering State:", normalizedState);

  const chartData = years.map((year) => {
    const entry: Record<string, any> = { date: year.toString() };

    activities.forEach((activity) => {
      const usageValues: number[] = [];

      if (selectedGender !== null) {
        const genderEntry = data.find(
          (d) =>
            d.year === year &&
            d.activity === activity &&
            d.categoryType === "Gender" &&
            d.categoryValue === selectedGender
        );
        if (genderEntry?.usagePercent !== undefined)
          usageValues.push(genderEntry.usagePercent);
      }

      if (selectedAgeGroup !== null) {
        const ageEntry = data.find(
          (d) =>
            d.year === year &&
            d.activity === activity &&
            d.categoryType === "Age" &&
            d.categoryValue === selectedAgeGroup
        );
        if (ageEntry?.usagePercent !== undefined)
          usageValues.push(ageEntry.usagePercent);
      }

      if (normalizedState !== null && normalizedState !== "ALL") {
        const stateEntry = data.find(
          (d) =>
            d.year === year &&
            d.activity === activity &&
            d.categoryType === "State" &&
            d.categoryValue === normalizedState
        );
        if (stateEntry?.usagePercent !== undefined)
          usageValues.push(stateEntry.usagePercent);

        // For debugging:
        // console.log(`Year ${year}, Activity ${activity}, State Entry:`, stateEntry);
      }

      // If no filter selected, use average over all categories for this year+activity
      if (
        selectedGender === null &&
        selectedAgeGroup === null &&
        (normalizedState === null || normalizedState === "ALL")
      ) {
        // Average usagePercent over all categoryTypes for this year+activity
        const allEntries = data.filter(
          (d) => d.year === year && d.activity === activity
        );
        const validValues = allEntries
          .map((d) => d.usagePercent)
          .filter((v) => v !== undefined);

        entry[activity] =
          validValues.length > 0
            ? validValues.reduce((a, b) => a + b, 0) / validValues.length
            : 0;
      } else {
        // Average over selected filters only (usageValues array)
        entry[activity] =
          usageValues.length > 0
            ? usageValues.reduce((a, b) => a + b, 0) / usageValues.length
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
  ];

  const series = activities.map((activity, idx) => ({
    name: activity,
    color: colors[idx % colors.length],
  }));

  return (
    <LineChart
      data={chartData}
      dataKey="date"
      series={series}
      curveType="linear"
      h={400}
      tooltipProps={{
        content: ({ label, payload }) => (
          <ChartTooltip label={`Year: ${label}`} payload={payload} />
        ),
      }}
      withLegend
      xAxisLabel="Year"
      yAxisLabel="% Usage"
      tickLine="xy"
      tooltipAnimationDuration={200}
      unit="%"
      className={classes.root}
      legendProps={{ verticalAlign: "bottom" }}
    />
  );
}
