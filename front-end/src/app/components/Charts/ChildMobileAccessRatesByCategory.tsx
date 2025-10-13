/**
 * @fileoverview Stacked bar chart of children’s mobile access by category (All / Age / Gender / State/Territory).
 *
 * @remarks
 * Renders an insight banner, a stacked {@link https://mantine.dev/charts/bar-chart/ | Mantine BarChart},
 * and brief parent-friendly cards. Handles empty states when `data` or `categoryType` are missing.
 *
 * Data shape: `{ [categoryType]: { [year]: ChildrenMobileAccessEntry[] } }`.
 * Colors cycle via `COLORS`.
 */

import React from "react";
import { BarChart } from "@mantine/charts";
import {
  Text,
  Paper,
  Badge,
  Group,
  Stack,
  ThemeIcon,
  Box,
} from "@mantine/core";

export interface ChildrenMobileAccessEntry {
  categoryId: number;
  categoryType: string;
  categoryValue: string;
  year: number;
  accessPercentage: number;
}

export interface MobileAccessData {
  [categoryType: string]: {
    [year: number]: ChildrenMobileAccessEntry[];
  };
}

interface Props {
  data: MobileAccessData | null;
  categoryType: "All" | "State/Territory" | "Age" | "Gender" | null;
}

// Warm, approachable colors for parents
const COLORS = [
  "blue.6",
  "green.6",
  "orange.6",
  "grape.6",
  "teal.6",
  "pink.6",
  "indigo.6",
  "lime.6",
  "red.6",
  "cyan.6",
];

/**
 * Return insight metadata (icon, title, description, color) for the banner
 * based on the selected `categoryType`.
 *
 * @param categoryType - One of `"All" | "Age" | "Gender" | "State/Territory"`.
 * @returns Presentation details for the header banner.
 */
const getCategoryInsights = (categoryType: string) => {
  switch (categoryType) {
    case "Age":
      return {
        icon: "👶➡️🧒",
        title: "Age Matters",
        description:
          "Older children (12-13) have significantly higher mobile access than younger ones (6-7).",
        color: "blue",
      };
    case "Gender":
      return {
        icon: "👧👦",
        title: "Small Gender Differences",
        description:
          "Girls typically have slightly higher mobile access rates than boys (2-3% difference).",
        color: "pink",
      };
    case "State/Territory":
      return {
        icon: "🗺️",
        title: "Regional Consistency",
        description:
          "Mobile access rates are similar across all Australian states and territories.",
        color: "green",
      };
    default:
      return {
        icon: "📊",
        title: "Overall Trend",
        description:
          "Children's mobile access has grown steadily from 41% in 2015 to 46% in 2020.",
        color: "violet",
      };
  }
};

/**
 * Stacked bar chart of children’s mobile access over time for a chosen category.
 *
 * @remarks
 * - Requires `data` and `categoryType`; shows a friendly empty state otherwise.
 * - Builds `chartData` by year and stacks series per distinct `categoryValue`.
 * - Series colors rotate through `COLORS`; legend shown at the bottom.
 * - Layout: insight banner → chart card with legend → guidance cards → CTA.
 *
 * @param props - Component props.
 * @param props.data - Mobile access entries grouped by `categoryType` and `year`.
 * @param props.categoryType - Active category view (`"All" | "Age" | "Gender" | "State/Territory"`).
 * @returns Stacked bar chart with contextual messaging.
 */
export function ChildMobileAccessRatesByCategoryStackChart({
  data,
  categoryType,
}: Props) {
  if (!data || !categoryType) {
    return (
      <Paper
        shadow="xl"
        p={48}
        radius="xl"
        withBorder
        style={{
          textAlign: "center",
          background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          border: "none",
        }}
      >
        <Text size="72px" style={{ marginBottom: 24 }}>
          📱
        </Text>
        <Text size="32px" fw={700} c="white" mb={16}>
          Choose a View
        </Text>
        <Text
          size="lg"
          c="white"
          opacity={0.95}
          style={{ lineHeight: 1.6, maxWidth: 500, margin: "0 auto" }}
        >
          Select a category above to explore how children's mobile access has
          changed over time
        </Text>
      </Paper>
    );
  }

  const categoryData = data[categoryType];

  if (!categoryData || Object.keys(categoryData).length === 0) {
    return (
      <Paper
        shadow="xl"
        p={48}
        radius="xl"
        withBorder
        bg="orange.0"
        style={{ borderWidth: "2px", borderColor: "#fb923c" }}
      >
        <Group justify="center" mb={20}>
          <Text size="56px">📭</Text>
        </Group>
        <Text size="24px" fw={700} ta="center" c="orange.9" mb={12}>
          No Data Available
        </Text>
        <Text size="md" ta="center" c="orange.7" style={{ lineHeight: 1.6 }}>
          We don't have information for {categoryType} at this time
        </Text>
      </Paper>
    );
  }

  const years = Object.keys(categoryData).sort((a, b) => Number(a) - Number(b));

  const categoryValues = new Set<string>();
  Object.values(categoryData).forEach((yearData) => {
    yearData.forEach((entry) => categoryValues.add(entry.categoryValue));
  });
  const sortedCategoryValues = Array.from(categoryValues).sort();

  const chartData = years.map((year) => {
    const yearNum = Number(year);
    const yearEntries = categoryData[yearNum];
    const dataPoint: any = { year: yearNum };

    yearEntries.forEach((entry) => {
      dataPoint[entry.categoryValue] = Number(
        entry.accessPercentage.toFixed(2)
      );
    });

    return dataPoint;
  });

  const series = sortedCategoryValues.map((categoryValue, index) => ({
    name: categoryValue,
    color: COLORS[index % COLORS.length],
  }));

  const insight = getCategoryInsights(categoryType);

  return (
    <Stack gap={32}>
      {/* Friendly Header Message */}
      <Paper
        shadow="lg"
        p={32}
        radius="xl"
        style={{
          background: "linear-gradient(120deg, #e0f2fe 0%, #dbeafe 100%)",
          border: "3px solid #3b82f6",
        }}
      >
        <Group align="center" gap={24}>
          <ThemeIcon size={64} radius="xl" variant="light" color="blue">
            <Text size="32px">{insight.icon}</Text>
          </ThemeIcon>
          <Box style={{ flex: 1 }}>
            <Text size="xl" fw={700} c="blue.9" mb={8}>
              {insight.title}
            </Text>
            <Text size="md" c="blue.8" style={{ lineHeight: 1.6 }}>
              {insight.description}
            </Text>
          </Box>
          <Badge
            size="xl"
            color="blue"
            variant="light"
            style={{ padding: "12px 20px", fontSize: "15px" }}
          >
            {categoryType}
          </Badge>
        </Group>
      </Paper>

      {/* Main Chart */}
      <Paper
        shadow="xl"
        p={40}
        radius="xl"
        withBorder
        bg="white"
        style={{
          borderWidth: "2px",
          borderColor: "#e5e7eb",
        }}
      >
        <Stack gap={24}>
          <Group justify="space-between" align="center" mb={16}>
            <div>
              <Text size="28px" fw={700} c="gray.8" mb={8}>
                Mobile Access Trends
              </Text>
              <Text size="md" c="gray.6" style={{ lineHeight: 1.6 }}>
                Percentage of children with mobile device access over time
              </Text>
            </div>
          </Group>

          <Box style={{ padding: "20px 0" }}>
            <BarChart
              h={480}
              data={chartData}
              dataKey="year"
              type="stacked"
              series={series}
              withLegend
              legendProps={{
                verticalAlign: "bottom",
                height: 80,
              }}
              xAxisLabel="Year"
              yAxisLabel="Access Rate (%)"
              tickLine="xy"
              gridAxis="xy"
              withTooltip
              tooltipAnimationDuration={200}
              unit="%"
              style={{
                fontSize: "15px",
              }}
            />
          </Box>
        </Stack>
      </Paper>

      {/* Parent-Friendly Insights */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "24px",
        }}
      >
        <Paper
          shadow="md"
          p={28}
          radius="xl"
          withBorder
          style={{
            background: "linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)",
            borderColor: "#10b981",
            borderWidth: "2px",
          }}
        >
          <Group mb={16}>
            <ThemeIcon size={48} radius="xl" color="green" variant="light">
              <Text size="24px">📈</Text>
            </ThemeIcon>
            <Text size="lg" fw={700} c="green.9">
              Steady Growth
            </Text>
          </Group>
          <Text size="sm" c="green.8" style={{ lineHeight: 1.7 }}>
            Mobile access among children has increased by about 1% each year,
            showing technology is becoming a normal part of childhood.
          </Text>
        </Paper>

        <Paper
          shadow="md"
          p={28}
          radius="xl"
          withBorder
          style={{
            background: "linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)",
            borderColor: "#f59e0b",
            borderWidth: "2px",
          }}
        >
          <Group mb={16}>
            <ThemeIcon size={48} radius="xl" color="yellow" variant="light">
              <Text size="24px">🎮</Text>
            </ThemeIcon>
            <Text size="lg" fw={700} c="yellow.9">
              What They Use It For
            </Text>
          </Group>
          <Text size="sm" c="yellow.9" style={{ lineHeight: 1.7 }}>
            Most children aged 6-9 use phones for games (67%), photos/videos
            (57%), and calling family (42%) - mostly safe activities!
          </Text>
        </Paper>

        <Paper
          shadow="md"
          p={28}
          radius="xl"
          withBorder
          style={{
            background: "linear-gradient(135deg, #ede9fe 0%, #ddd6fe 100%)",
            borderColor: "#8b5cf6",
            borderWidth: "2px",
          }}
        >
          <Group mb={16}>
            <ThemeIcon size={48} radius="xl" color="violet" variant="light">
              <Text size="24px">🛡️</Text>
            </ThemeIcon>
            <Text size="lg" fw={700} c="violet.9">
              Stay Informed
            </Text>
          </Group>
          <Text size="sm" c="violet.8" style={{ lineHeight: 1.7 }}>
            Understanding these trends helps you have age-appropriate
            conversations about online safety with your children.
          </Text>
        </Paper>
      </div>

      {/* Call to Action */}
      <Paper
        shadow="lg"
        p={32}
        radius="xl"
        style={{
          background: "linear-gradient(120deg, #fef3c7 0%, #fed7aa 100%)",
          border: "3px solid #f97316",
        }}
      >
        <Group align="center" gap={20}>
          <ThemeIcon size={64} radius="xl" color="orange" variant="light">
            <Text size="32px">💡</Text>
          </ThemeIcon>
          <Box style={{ flex: 1 }}>
            <Text size="xl" fw={700} c="orange.9" mb={8}>
              What This Means For You
            </Text>
            <Text size="md" c="orange.8" style={{ lineHeight: 1.7 }}>
              As more children gain access to mobile devices, it's important to
              set clear boundaries, teach digital literacy, and maintain open
              communication about their online experiences.
            </Text>
          </Box>
        </Group>
      </Paper>
    </Stack>
  );
}
