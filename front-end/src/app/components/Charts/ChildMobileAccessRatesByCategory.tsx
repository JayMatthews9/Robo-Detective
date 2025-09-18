import React, { useMemo } from "react";
import { BarChart, BarChartSeries } from "@mantine/charts";

interface Entry {
  Year: number;
  StateID?: number;
  StateName?: string;
  WithInternet?: number;
  TotalHouseholds?: number;
  WithInternetPercentage: number;
  AgeGroup?: string;
  Gender?: string;
}

export type MobileAccessData = {
  [year: string]: Entry[];
};

interface ChartProps {
  data: MobileAccessData | null;
  categoryType: "all" | "state/territory" | "age" | "gender";
}

export function ChildMobileAccessRatesByCategoryStackChart({
  data,
  categoryType,
}: ChartProps) {
  // Extract unique categories depending on categoryType
  const categories = useMemo<string[]>(() => {
    if (!data) return [];

    const catSet = new Set<string>();

    Object.values(data).forEach((yearData) => {
      yearData.forEach((entry) => {
        if (categoryType === "all") {
          catSet.add("All");
        } else if (categoryType === "state/territory") {
          if (entry.StateName) catSet.add(entry.StateName);
        } else if (categoryType === "age") {
          if (entry.AgeGroup) catSet.add(entry.AgeGroup);
        } else if (categoryType === "gender") {
          if (entry.Gender) catSet.add(entry.Gender);
        }
      });
    });

    return Array.from(catSet).filter(Boolean);
  }, [data, categoryType]);

  // Prepare data for the BarChart
  const chartData = useMemo(() => {
    if (!data) return [];

    return Object.entries(data).map(([year, entries]) => {
      const entryObj: Record<string, any> = { year: +year };

      categories.forEach((cat) => {
        let matchedEntry: Entry | undefined;

        if (categoryType === "all") {
          matchedEntry = entries.find((e) => e.StateName === "All");
        } else if (categoryType === "state/territory") {
          matchedEntry = entries.find((e) => e.StateName === cat);
        } else if (categoryType === "age") {
          matchedEntry = entries.find((e) => e.AgeGroup === cat);
        } else if (categoryType === "gender") {
          matchedEntry = entries.find((e) => e.Gender === cat);
        }

        entryObj[cat] = matchedEntry ? matchedEntry.WithInternetPercentage : 0;
      });

      return entryObj;
    });
  }, [data, categories, categoryType]);

  // Colors for the series
  const colors = [
    "violet.6",
    "blue.6",
    "teal.6",
    "green.6",
    "yellow.6",
    "red.6",
    "orange.6",
    "cyan.6",
    "pink.6",
  ];

  // Create series for BarChart
  const series: BarChartSeries[] = categories.map((cat, i) => ({
    name: cat,
    color: colors[i % colors.length],
  }));

  return (
    <BarChart
      h={350}
      data={chartData}
      dataKey="year"
      type="stacked"
      series={series}
      // yAxis={{
      //   label: {
      //     value: "Access Percentage (%)",
      //     angle: -90,
      //     position: "insideLeft",
      //   },
      // }}
      // xAxis={{
      //   label: { value: "Year", position: "insideBottomRight", offset: -10 },
      // }}
      // tooltip={{
      //   formatter: (value: number | string, name: string) => [
      //     `${value}%`,
      //     name,
      //   ],
      // }}
    />
  );
}
