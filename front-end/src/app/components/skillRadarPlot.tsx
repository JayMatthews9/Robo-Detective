/**
 * @fileoverview Child-specific skills radar with API-backed data, rich tooltip, and module breakdown cards.
 *
 * @remarks
 * - Fetches per-module stats for a child (`/radar-plot?child_id=…`) and renders:
 *   - A Recharts radar chart (mastery % per module).
 *   - An overall average ring and counters.
 *   - A per-module accuracy list with progress bars and icons.
 * - Includes explicit empty/loading/error states and a “no data yet” CTA.
 * - Client component (`"use client"`) due to hooks, fetch, and responsive rendering.
 *
 * @dependencies
 * - Mantine UI primitives ({@link https://mantine.dev/core/paper/ | Paper}, {@link https://mantine.dev/core/progress/ | Progress},
 *   {@link https://mantine.dev/core/ring-progress/ | RingProgress}, etc.)
 * - Recharts ({@link https://recharts.org/en-US/api/RadarChart | RadarChart}, {@link https://recharts.org/en-US/api/Radar | Radar},
 *   {@link https://recharts.org/en-US/api/ResponsiveContainer | ResponsiveContainer}, axes, grid, legend, tooltip).
 */

"use client";

import { useEffect, useState } from "react";
import {
  Paper,
  Text,
  Stack,
  Group,
  Badge,
  Box,
  ThemeIcon,
  Loader,
  Center,
  RingProgress,
  SimpleGrid,
  Progress,
} from "@mantine/core";
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from "recharts";
import {
  IconShield,
  IconPhoto,
  IconLock,
  IconTrophy,
  IconTarget,
  IconSparkles,
} from "@tabler/icons-react";

interface ModuleData {
  ModuleCode: string;
  TotalPoints: number;
  TotalQuestions: number;
  AvgPointsPerQuestion: number;
}

interface RadarChartProps {
  childId: number | null;
}

/**
 * Skills radar and module breakdown for a specific child.
 *
 * @remarks
 * **Data flow**
 * - If `childId` is falsy: show a selection prompt.
 * - Otherwise, GET `{API_URL}/radar-plot?child_id={childId}`; on success, map API rows to chart series and stats.
 * - Robust UI states: loading spinner, error panel, “no activity yet” panel.
 *
 * **Visualization**
 * - Radar: one series (“Your Score”) across 3 modules (Text, Images, Passwords), 0–100 domain with polygon grid.
 * - Tooltip: custom Mantine card showing module icon/color, mastery %, and mini stats (questions/points).
 * - Right column: module cards with large badge %, animated progress bar, and hover elevation.
 * - Header: overall average shown as {@link https://mantine.dev/core/ring-progress/ | RingProgress}, plus counters.
 *
 * **Theming & UX**
 * - Uses module-specific iconography and color mapping.
 * - Responsive layout via Mantine `SimpleGrid` and Recharts `ResponsiveContainer`.
 *
 * **Environment**
 * - Relies on `process.env.NEXT_PUBLIC_API_BASE_URL` for the API root.
 *
 * @param props - {@link RadarChartProps}
 * @returns A responsive analytics panel summarizing child progress across learning modules.
 */
export function SkillsRadarChart({ childId }: RadarChartProps) {
  const [data, setData] = useState<ModuleData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const API_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

  useEffect(() => {
    if (!childId) {
      setLoading(false);
      return;
    }

    setLoading(true);
    fetch(`${API_URL}/radar-plot?child_id=${childId}`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch radar data");
        return res.json();
      })
      .then((apiData: ModuleData[]) => {
        console.log("✅ Radar data received:", apiData); // Debug log
        setData(apiData);
        setError(false);
      })
      .catch((err) => {
        console.error("❌ Error fetching radar chart data:", err);
        setError(true);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [childId, API_URL]);

  /**
  * Resolve a human-readable module name from its code.
  *
  * @param code - Module code (e.g., "M-PASS", "M-TEXT").
  * @returns Display name (e.g., "Passwords", "Text").
  */
  const getModuleName = (code: string) => {
    switch (code) {
      case "M-PASS":
        return "Passwords";
      case "M-TEXT":
        return "Text";
      case "M-IMAGES":
        return "Images";
      default:
        return code;
    }
  };

  /**
  * Resolve a Tabler icon component associated with a module.
  *
  * @param code - Module code (e.g., "M-IMAGES").
  * @returns Icon component for use in badges, tooltips, and headers.
  */
  const getModuleIcon = (code: string) => {
    switch (code) {
      case "M-PASS":
        return IconLock;
      case "M-TEXT":
        return IconShield;
      case "M-IMAGES":
        return IconPhoto;
      default:
        return IconTarget;
    }
  };

  /**
  * Resolve a hex color used for the module’s accent styling.
  *
  * @param code - Module code (e.g., "M-TEXT").
  * @returns Hex color string.
  */
  const getModuleColor = (code: string) => {
    switch (code) {
      case "M-PASS":
        return "#F59E0B";
      case "M-TEXT":
        return "#3B82F6";
      case "M-IMAGES":
        return "#10B981";
      default:
        return "#8B5CF6";
    }
  };

  const allModules = ["M-TEXT", "M-IMAGES", "M-PASS"]; // Reordered for better visual flow
  const chartData = allModules.map((moduleCode) => {
    const moduleData = Array.isArray(data)
      ? data.find((d) => d.ModuleCode === moduleCode)
      : null;

    return {
      subject: getModuleName(moduleCode),
      score: moduleData ? Math.round(moduleData.AvgPointsPerQuestion) : 0,
      fullMark: 100,
      moduleCode: moduleCode,
      totalQuestions: moduleData ? moduleData.TotalQuestions : 0,
      totalPoints: moduleData ? moduleData.TotalPoints : 0,
    };
  });

  // Count modules with activity
  const activeModules = data.filter((d) => d.TotalQuestions > 0).length;

  const totalScore = (data ?? []).reduce(
    (sum, item) => sum + item.TotalPoints,
    0
  );
  const totalQuestions = (data ?? []).reduce(
    (sum, item) => sum + item.TotalQuestions,
    0
  );

  const overallAverage =
    totalQuestions > 0
      ? Math.round((totalScore / totalQuestions) * 10) / 10
      : 0; // One decimal place

  /**
  * Custom tooltip content for the Recharts radar.
  *
  * @remarks
  * - Reads the active payload and formats a Mantine `Paper` with icon, module title,
  *   large mastery %, and quick stats (questions/points)—or a gentle “not started yet” note.
  * - Colors and icons are derived from {@link getModuleColor} and {@link getModuleIcon}.
  *
  * @param props.active - Tooltip active flag from Recharts.
  * @param props.payload - Recharts payload array; first element contains the datum.
  * @returns A styled tooltip card or `null` when inactive.
  */
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      const color = getModuleColor(data.moduleCode);
      const Icon = getModuleIcon(data.moduleCode);

      return (
        <Paper
          p="lg"
          radius="xl"
          shadow="xl"
          style={{
            backgroundColor: "white",
            border: `3px solid ${color}`,
            minWidth: 240,
          }}
        >
          <Stack gap="md">
            <Group gap="sm">
              <ThemeIcon
                size={36}
                radius="lg"
                style={{ backgroundColor: `${color}20` }}
              >
                <Icon size={20} color={color} />
              </ThemeIcon>
              <Text size="md" fw={700} c="gray.9">
                {data.subject}
              </Text>
            </Group>

            <Box
              style={{
                backgroundColor: `${color}15`,
                padding: "16px",
                borderRadius: "12px",
                border: `2px solid ${color}30`,
              }}
            >
              <Text size="32px" fw={800} c={color} mb={4}>
                {data.score}%
              </Text>
              <Text size="sm" c="gray.7" fw={600}>
                Mastery Level
              </Text>
            </Box>

            {data.totalQuestions > 0 ? (
              <SimpleGrid cols={2} spacing="md">
                <Box>
                  <Text size="xs" c="gray.6" mb={4} fw={500}>
                    Questions
                  </Text>
                  <Text size="lg" fw={700} c="gray.9">
                    {data.totalQuestions}
                  </Text>
                </Box>
                <Box>
                  <Text size="xs" c="gray.6" mb={4} fw={500}>
                    Points
                  </Text>
                  <Text size="lg" fw={700} c="gray.9">
                    {data.totalPoints}
                  </Text>
                </Box>
              </SimpleGrid>
            ) : (
              <Paper
                p="sm"
                radius="md"
                style={{
                  backgroundColor: "#f8fafc",
                  border: "1px dashed #cbd5e1",
                }}
              >
                <Text size="xs" c="gray.6" ta="center" fw={500}>
                  🎯 Start this module to track progress
                </Text>
              </Paper>
            )}
          </Stack>
        </Paper>
      );
    }
    return null;
  };

  if (!childId) {
    return (
      <Paper
        shadow="xl"
        p={60}
        radius="xl"
        style={{
          background: "linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)",
          border: "2px dashed #cbd5e1",
        }}
      >
        <Stack align="center" gap={24}>
          <ThemeIcon size={80} radius="xl" color="violet" variant="light">
            <IconTarget size={40} />
          </ThemeIcon>
          <Text size="xl" fw={700} c="gray.7" ta="center">
            Select a child profile
          </Text>
          <Text size="md" c="gray.5" ta="center" maw={400}>
            Choose a child to view their skills radar
          </Text>
        </Stack>
      </Paper>
    );
  }

  if (loading) {
    return (
      <Paper
        shadow="xl"
        p={80}
        radius="xl"
        style={{
          background: "linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)",
          border: "2px solid #f59e0b",
        }}
      >
        <Center>
          <Stack align="center" gap={24}>
            <Loader size="xl" color="orange" />
            <Text size="lg" fw={700} c="orange.9">
              Loading your skills map...
            </Text>
          </Stack>
        </Center>
      </Paper>
    );
  }

  if (error) {
    return (
      <Paper
        shadow="xl"
        p={60}
        radius="xl"
        style={{
          background: "linear-gradient(135deg, #fef2f2 0%, #fee2e2 100%)",
          border: "2px solid #ef4444",
        }}
      >
        <Stack align="center" gap={24}>
          <ThemeIcon size={80} radius="xl" color="red" variant="light">
            <IconTarget size={40} />
          </ThemeIcon>
          <Text size="xl" fw={700} c="red.7" ta="center">
            Unable to load skills data
          </Text>
          <Text size="md" c="red.6" ta="center" maw={400}>
            Please try refreshing the page or check your connection
          </Text>
        </Stack>
      </Paper>
    );
  }

  // Show empty state only if child exists but has no data at all
  if (!Array.isArray(data) || activeModules === 0) {
    return (
      <Paper
        shadow="xl"
        p={60}
        radius="xl"
        style={{
          background: "linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)",
          border: "3px solid #3b82f6",
        }}
      >
        <Stack align="center" gap={24}>
          <ThemeIcon size={80} radius="xl" color="blue" variant="light">
            <Text size="48px">🎯</Text>
          </ThemeIcon>
          <Text size="xl" fw={700} c="blue.9" ta="center">
            Ready to start learning?
          </Text>
          <Text size="md" c="blue.7" ta="center" maw={400}>
            Complete your first challenge to unlock your skills radar!
          </Text>
        </Stack>
      </Paper>
    );
  }

  return (
    <Paper
      shadow="xl"
      p={48}
      radius="xl"
      style={{
        background: "linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)",
        border: "3px solid #3b82f6",
      }}
    >
      <Stack gap={40}>
        {/* Header with Overall Score */}
        <Group justify="space-between" align="center" wrap="nowrap">
          <Group gap={16}>
            <ThemeIcon
              size={64}
              radius="xl"
              variant="gradient"
              gradient={{ from: "blue.6", to: "violet.6", deg: 135 }}
            >
              <IconSparkles size={32} />
            </ThemeIcon>
            <Box>
              <Text size="xl" fw={800} c="blue.9" mb={4}>
                Your Skills Map
              </Text>
              <Text size="md" c="blue.7" fw={500}>
                {activeModules} of 3 modules • {totalQuestions} questions
                answered
              </Text>
            </Box>
          </Group>

          <RingProgress
            size={140}
            thickness={14}
            roundCaps
            sections={[{ value: overallAverage, color: "#3b82f6" }]}
            label={
              <Stack align="center" gap={2}>
                <Text size="32px" fw={800} c="blue.9">
                  {Math.round(overallAverage)}%
                </Text>
                <Text size="xs" c="blue.7" fw={700} tt="uppercase">
                  Overall
                </Text>
              </Stack>
            }
          />
        </Group>

        <SimpleGrid cols={{ base: 1, lg: 2 }} spacing={40}>
          {/* Radar Chart */}
          <Paper
            p={32}
            radius="xl"
            shadow="md"
            style={{
              backgroundColor: "white",
              border: "2px solid #e0f2fe",
            }}
          >
            <Stack gap="lg">
              <Group justify="space-between" align="center">
                <Text size="lg" fw={700} c="blue.9">
                  Skills Overview
                </Text>
                <Badge
                  size="md"
                  radius="md"
                  variant="light"
                  color="blue"
                  leftSection={
                    <Box
                      style={{
                        width: 8,
                        height: 8,
                        borderRadius: "50%",
                        backgroundColor: "#3b82f6",
                      }}
                    />
                  }
                >
                  Mastery Level
                </Badge>
              </Group>

              <Box style={{ width: "100%", height: 400 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={chartData}>
                    <PolarGrid
                      stroke="#cbd5e1"
                      strokeWidth={2}
                      gridType="polygon"
                    />
                    <PolarAngleAxis
                      dataKey="subject"
                      tick={{
                        fill: "#1e293b",
                        fontSize: 15,
                        fontWeight: 700,
                      }}
                      tickLine={false}
                    />
                    <PolarRadiusAxis
                      angle={90}
                      domain={[0, 100]}
                      tick={{ fill: "#64748b", fontSize: 13, fontWeight: 600 }}
                      tickCount={6}
                    />
                    <Radar
                      name="Your Score"
                      dataKey="score"
                      stroke="#8b5cf6"
                      fill="#8b5cf6"
                      fillOpacity={0.4}
                      strokeWidth={4}
                      dot={{
                        r: 8,
                        fill: "#8b5cf6",
                        strokeWidth: 3,
                        stroke: "#fff",
                      }}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend
                      wrapperStyle={{
                        paddingTop: "20px",
                        fontSize: "14px",
                        fontWeight: 600,
                      }}
                      iconType="circle"
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </Box>

              <Paper
                p="md"
                radius="lg"
                style={{
                  backgroundColor: "#f8fafc",
                  border: "1px solid #e2e8f0",
                }}
              >
                <Text size="xs" c="gray.6" ta="center" fw={500}>
                  💡 Hover over each point to see detailed statistics
                </Text>
              </Paper>
            </Stack>
          </Paper>

          {/* Module Stats */}
          <Stack gap={20}>
            <Text size="lg" fw={700} c="blue.9" mb={8}>
              Module Accuracy Breakdown
            </Text>

            {chartData.map((module) => {
              const color = getModuleColor(module.moduleCode);
              const moduleData = data.find(
                (d) => d.ModuleCode === module.moduleCode
              );
              const Icon = getModuleIcon(module.moduleCode);

              return (
                <Paper
                  key={module.moduleCode}
                  p="xl"
                  radius="xl"
                  shadow="sm"
                  style={{
                    backgroundColor: "white",
                    border: `2px solid ${color}30`,
                    transition: "all 0.3s ease",
                    cursor: "pointer",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-4px)";
                    e.currentTarget.style.boxShadow = `0 12px 24px ${color}30`;
                    e.currentTarget.style.borderColor = color;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow =
                      "0 1px 3px rgba(0,0,0,0.1)";
                    e.currentTarget.style.borderColor = `${color}30`;
                  }}
                >
                  <Stack gap="md">
                    <Group justify="space-between" wrap="nowrap">
                      <Group gap={12}>
                        <ThemeIcon
                          size={52}
                          radius="xl"
                          style={{ backgroundColor: `${color}20` }}
                        >
                          <Icon size={26} color={color} />
                        </ThemeIcon>
                        <Box>
                          <Text size="lg" fw={700} c="gray.9" mb={2}>
                            {module.subject}
                          </Text>
                          <Text size="xs" c="gray.6" fw={500}>
                            {moduleData && moduleData.TotalQuestions > 0
                              ? `${moduleData.TotalQuestions} questions • ${moduleData.TotalPoints} points`
                              : "Not started yet"}
                          </Text>
                        </Box>
                      </Group>

                      <Badge
                        size="xl"
                        radius="lg"
                        style={{
                          backgroundColor: `${color}20`,
                          color: color,
                          fontWeight: 800,
                          fontSize: "18px",
                          padding: "12px 20px",
                        }}
                      >
                        {module.score}%
                      </Badge>
                    </Group>

                    <Progress
                      value={module.score}
                      size="lg"
                      radius="xl"
                      color={color}
                      style={{
                        backgroundColor: "#f1f5f9",
                      }}
                      styles={{
                        section: {
                          transition: "width 1s ease",
                        },
                      }}
                    />
                  </Stack>
                </Paper>
              );
            })}

            {/* Encouragement Message */}
            <Paper
              p="xl"
              radius="xl"
              shadow="md"
              style={{
                background: "linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)",
                border: "2px solid #f59e0b",
              }}
            >
              <Group gap={16}>
                <ThemeIcon size={56} radius="xl" color="orange" variant="light">
                  <Text size="32px">
                    {overallAverage >= 80
                      ? "⭐"
                      : overallAverage >= 60
                      ? "🎯"
                      : "🚀"}
                  </Text>
                </ThemeIcon>
                <Box style={{ flex: 1 }}>
                  <Text size="md" fw={700} c="orange.9" mb={6}>
                    {overallAverage >= 80
                      ? "Amazing work! You're a safety superstar!"
                      : overallAverage >= 60
                      ? "Great progress! Keep practicing!"
                      : overallAverage > 0
                      ? "You're doing great! Keep learning!"
                      : "Start your safety journey today!"}
                  </Text>
                  <Text size="sm" c="orange.8" style={{ lineHeight: 1.5 }}>
                    {activeModules === 3
                      ? "You've mastered all modules! Incredible achievement! 🎉"
                      : `Try ${3 - activeModules} more ${
                          activeModules === 2 ? "module" : "modules"
                        } to complete your training`}
                  </Text>
                </Box>
              </Group>
            </Paper>
          </Stack>
        </SimpleGrid>
      </Stack>
    </Paper>
  );
}
