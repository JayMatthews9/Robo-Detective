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
}: Readonly<ChartProps>) {
  const keyMap: Record<string, keyof Entry> = {
    all: "StateName",
    "state/territory": "StateName",
    age: "AgeGroup",
    gender: "Gender",
  };

  // Extract unique categories depending on categoryType
  const categories = useMemo(() => {
    if (!data) return [];
    const key = keyMap[categoryType];
    if (!key) return [];

    const catSet = new Set<string>();

    Object.values(data).flat().forEach((entry) => {
      const value = categoryType === "all" ? "All" : entry[key];
      if (value) catSet.add(value);
    });

    return Array.from(catSet);
  }, [data, categoryType]);

  // Helper to get value for a category
  const getEntryValue = (entries: Entry[], cat: string): number => {
    if (!entries) return 0;
    const key = keyMap[categoryType];
    if (!key) return 0;

    const matched = entries.find((e) =>
      categoryType === "all" ? e[key] === "All" : e[key] === cat
    );

    return matched?.WithInternetPercentage ?? 0;
  };

  // Prepare chart data
  const chartData = useMemo(() => {
    if (!data) return [];
    return Object.entries(data).map(([year, entries]) => {
      const entryObj: Record<string, any> = { year: +year };
      categories.forEach((cat) => {
        entryObj[cat] = getEntryValue(entries, cat);
      });
      return entryObj;
    });
  }, [data, categories, categoryType]);

  const colors = [
    "violet.6", "blue.6", "teal.6", "green.6",
    "yellow.6", "red.6", "orange.6", "cyan.6", "pink.6",
  ];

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
