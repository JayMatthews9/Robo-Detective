import React from "react";
import { BarChart } from "@mantine/charts";

interface ChildrenScreenTimeEntry {
  ageGroup: string;
  screenTime: string;
  count: number;
}

type ChildrenInternetUsageData = Record<string, ChildrenScreenTimeEntry[]>;

interface BarChartModuleProps {
  data: ChildrenInternetUsageData;
}

const AGE_GROUP_COLORS: Record<string, string> = {
  All: "orange.6",
  "5–8": "violet.6",
  "9–11": "blue.6",
  "12–14": "teal.6",
};

export function ChildInternetUsageBarChart({ data }: BarChartModuleProps) {
  // 1. Extract all unique screenTimes
  const allScreenTimes = Array.from(
    new Set(
      Object.values(data)
        .flat()
        .map((entry) => entry.screenTime)
    )
  );

  // 2. Transform data into chart friendly format
  const chartData = allScreenTimes.map((screenTime) => {
    const obj: Record<string, string | number> = { screenTime };

    // For each age group, find count for this screenTime
    for (const ageGroup in data) {
      const entry = data[ageGroup].find((e) => e.screenTime === screenTime);
      obj[ageGroup] = entry ? entry.count : 0;
    }

    return obj;
  });

  // 3. Create series - one bar per ageGroup with fixed color
  const series = Object.keys(data).map((ageGroup) => ({
    name: ageGroup,
    color: AGE_GROUP_COLORS[ageGroup] || "gray.6",
  }));

  return (
    <BarChart
      h={300}
      data={chartData}
      dataKey="screenTime"
      series={series}
      tickLine="x"
      xAxisLabel="Screen Time"
      yAxisLabel="Count"
      unit=""
      valueFormatter={(value) => {
        if (typeof value === "number") {
          if (value >= 1e6) return `${(value / 1e6).toFixed(1)}M`;
          if (value >= 1e3) return `${(value / 1e3).toFixed(1)}K`;
          return value.toString();
        }
        return String(value);
      }}
      barProps={{ radius: 5 }}
      tooltipAnimationDuration={200}
      withBarValueLabel
      p={10}
    />
  );
}
