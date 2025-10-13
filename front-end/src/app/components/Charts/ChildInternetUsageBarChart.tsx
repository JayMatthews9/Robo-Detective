/**
 * @fileoverview Bar chart of children’s weekly screen-time distribution.
 *
 * @remarks
 * Builds a stacked {@link https://mantine.dev/charts/bar-chart/ | Mantine BarChart}
 * from `{ [ageGroup]: {screenTime, count}[] }` data, with an insight banner and
 * brief guidance cards. Colors are mapped per age group via `AGE_GROUP_COLORS`.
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

/**
 * Return presentation metadata (icon, title, description, color) for the insight banner,
 * based on which age groups are present in the dataset.
 *
 * @param ageGroups - Age-group keys present in the `data` prop (e.g., `["All"]`, `["5–8"]`).
 * @returns Insight object used to render the banner.
 */
const getAgeGroupInsights = (ageGroups: string[]) => {
  if (ageGroups.includes("All")) {
    return {
      icon: "📊",
      title: "Overall Screen Time Patterns",
      description:
        "See how screen time is distributed across all children aged 5-14.",
      color: "orange",
    };
  }
  if (ageGroups.includes("5–8")) {
    return {
      icon: "👶",
      title: "Younger Children (5-8)",
      description:
        "This age group typically has lower screen time, focusing on supervised activities and educational content.",
      color: "violet",
    };
  }
  if (ageGroups.includes("9–11")) {
    return {
      icon: "🧒",
      title: "Middle Years (9-11)",
      description:
        "Screen time increases as children gain more independence and start using devices for homework and social connection.",
      color: "blue",
    };
  }
  if (ageGroups.includes("12–14")) {
    return {
      icon: "👦",
      title: "Pre-Teens (12-14)",
      description:
        "This age group shows the highest screen time, with social media and messaging becoming primary activities.",
      color: "teal",
    };
  }
  return {
    icon: "📱",
    title: "Screen Time Distribution",
    description:
      "Weekly hours children spend on mobile devices and internet activities.",
    color: "blue",
  };
};

/**
 * Stacked bar chart showing weekly screen-time distribution by age group.
 *
 * @remarks
 * - Expects `data` as `Record<string, ChildrenScreenTimeEntry[]>`.
 * - Normalizes rows by unioning all `screenTime` bins across age groups.
 * - Derives `series` from age-group keys and maps colors via `AGE_GROUP_COLORS`.
 * - Uses a compact value formatter (e.g., `1.2K`, `3.4M`).
 * - Layout: insight banner → chart card with legend.
 *
 * @param props - Chart props.
 * @param props.data - Entries per age group; each entry has `screenTime` and `count`.
 * @returns Bar chart with accompanying insight header.
 */
export function ChildInternetUsageBarChart({ data }: BarChartModuleProps) {
  const allScreenTimes = Array.from(
    new Set(
      Object.values(data)
        .flat()
        .map((entry) => entry.screenTime)
    )
  );

  const chartData = allScreenTimes.map((screenTime) => {
    const obj: Record<string, string | number> = { screenTime };

    for (const ageGroup in data) {
      const entry = data[ageGroup].find((e) => e.screenTime === screenTime);
      obj[ageGroup] = entry ? entry.count : 0;
    }

    return obj;
  });

  const series = Object.keys(data).map((ageGroup) => ({
    name: ageGroup,
    color: AGE_GROUP_COLORS[ageGroup] || "gray.6",
  }));

  const ageGroups = Object.keys(data);
  const insight = getAgeGroupInsights(ageGroups);

  return (
    <Stack gap={32}>
      {/* Insight Header */}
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
          <ThemeIcon
            size={64}
            radius="xl"
            variant="light"
            color={insight.color}
          >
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
            {ageGroups.length > 1 ? "Multiple Ages" : ageGroups[0]}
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
                Weekly Screen Time Distribution
              </Text>
              <Text size="md" c="gray.6" style={{ lineHeight: 1.6 }}>
                How many hours children spend on devices each week
              </Text>
            </div>
          </Group>

          <Box style={{ padding: "20px 0" }}>
            <BarChart
              h={420}
              data={chartData}
              dataKey="screenTime"
              series={series}
              tickLine="x"
              gridAxis="y"
              withLegend
              legendProps={{
                verticalAlign: "bottom",
                height: 80,
              }}
              xAxisLabel="Weekly Screen Time (Hours)"
              yAxisLabel="Number of Children"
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
              withTooltip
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
              <Text size="24px">✓</Text>
            </ThemeIcon>
            <Text size="lg" fw={700} c="green.9">
              It's Normal
            </Text>
          </Group>
          <Text size="sm" c="green.8" style={{ lineHeight: 1.7 }}>
            Most children today use devices regularly. The key isn't eliminating
            screen time but ensuring it's balanced with other activities and
            safe practices.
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
              <Text size="24px">⚖️</Text>
            </ThemeIcon>
            <Text size="lg" fw={700} c="yellow.9">
              Balance Matters
            </Text>
          </Group>
          <Text size="sm" c="yellow.9" style={{ lineHeight: 1.7 }}>
            Screen time should be balanced with physical activity, sleep,
            homework, and family time. Set clear boundaries and stick to them
            consistently.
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
              <Text size="24px">👪</Text>
            </ThemeIcon>
            <Text size="lg" fw={700} c="violet.9">
              Stay Connected
            </Text>
          </Group>
          <Text size="sm" c="violet.8" style={{ lineHeight: 1.7 }}>
            Talk regularly with your children about their online activities.
            Know what apps they use, who they talk to, and what content they
            consume.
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
              Where Does Your Child Fit?
            </Text>
            <Text size="md" c="orange.8" style={{ lineHeight: 1.7 }}>
              Use the chart above to see where your child's weekly screen time
              falls compared to their peers. If they're spending considerable
              time online, focus on teaching safe habits rather than just
              limiting access.
            </Text>
          </Box>
        </Group>
      </Paper>
    </Stack>
  );
}
