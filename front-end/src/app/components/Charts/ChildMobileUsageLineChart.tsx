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
}: Readonly<Props>) {
  const years = Array.from(new Set(data.map((d) => d.year))).sort((a, b) => (a - b));
  const activities = Array.from(new Set(data.map((d) => d.activity))).sort((a, b) => a.localeCompare(b));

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

  const getUsage = (year: number, activity: string): number => {
    const filters: { categoryType: string; categoryValue: string | null }[] = [
      { categoryType: "Gender", categoryValue: selectedGender },
      { categoryType: "Age", categoryValue: selectedAgeGroup },
      { categoryType: "State", categoryValue: normalizedState === "ALL" ? null : normalizedState },
    ];

    const usageValues = filters
      .filter((f) => f.categoryValue !== null)
      .map((f) => {
        const entry = data.find(
          (d) =>
            d.year === year &&
            d.activity === activity &&
            d.categoryType === f.categoryType &&
            d.categoryValue === f.categoryValue
        );
        return entry?.usagePercent;
      })
      .filter((v): v is number => v !== undefined);

    if (usageValues.length === 0) {
      const allEntries = data.filter((d) => d.year === year && d.activity === activity);
      const validValues = allEntries.map((d) => d.usagePercent).filter((v): v is number => v !== undefined);
      return validValues.length > 0 ? validValues.reduce((a, b) => a + b, 0) / validValues.length : 0;
    }

    return usageValues.reduce((a, b) => a + b, 0) / usageValues.length;
  };

  const chartData = years.map((year) => {
    const entry: Record<string, any> = { date: year.toString() };
    activities.forEach((activity) => {
      entry[activity] = getUsage(year, activity);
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

  const content = ({ label, payload }: any) => (
          <ChartTooltip label={`Year: ${label}`} payload={payload} />
        )

  return (
    <LineChart
      data={chartData}
      dataKey="date"
      series={series}
      curveType="linear"
      h={400}
      tooltipProps={{
        content: content,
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
