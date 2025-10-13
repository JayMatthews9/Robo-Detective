/**
 * @fileoverview Online safety concerns section (Section 5) of the Analytics flow.
 *
 * @remarks
 * Renders header copy, a region combobox, two pie charts (Inappropriate Content,
 * Cyberbullying), and short education/takeaway cards. Displays an empty-state
 * panel when no data exists for the selected region.
 *
 * Charts use Mantine {@link https://mantine.dev/charts/pie-chart/ | PieChart}.
 * Data and UI state (`chartData`, `selectedRegion`, setter) are provided via props.
 */

import {
  Container,
  Card,
  Text,
  Grid,
  Paper,
  Combobox,
  InputBase,
  Input,
  useCombobox,
  Stack,
  Group,
  ThemeIcon,
  Box,
  Badge,
} from "@mantine/core";
import { PieChart } from "@mantine/charts";
import { PieChartMockdata } from "../../mockData/data";
import { ChartData } from "../../analytics/types";

interface Props {
  chartData: ChartData;
  selectedRegion: string;
  setSelectedRegion: (value: string) => void;
}

/**
 * Section visualizing online safety incident distributions with region filtering.
 *
 * @remarks
 * - Region selector binds to `selectedRegion`; updates via `setSelectedRegion`.
 * - Two pies render from `chartData.inappropriateMaterial` and `chartData.cyberBullying`
 *   with graceful fallbacks when arrays are missing/empty.
 * - Layout: header → context banner → region filter → charts grid → education cards → action takeaway.
 *
 * @returns Rendered online-safety analytics section with region-aware pies.
 */
export function OnlineSafetySection({
  chartData,
  selectedRegion,
  setSelectedRegion,
}: Props) {
  const pieChartCombobox = useCombobox({
    onDropdownClose: () => pieChartCombobox.resetSelectedOption(),
  });

  const options = Object.keys(PieChartMockdata).map((state) => (
    <Combobox.Option value={state} key={state}>
      {state}
    </Combobox.Option>
  ));

  return (
    <Container size={1400} style={{ marginTop: 80, marginBottom: 80 }}>
      {/* Section Header */}
      <Stack gap={24} mb={48}>
        <Group>
          <Badge
            size="lg"
            variant="light"
            color="red"
            style={{ fontSize: "14px", padding: "8px 16px" }}
          >
            Section 5
          </Badge>
        </Group>
        <Text size="40px" fw={800} c="gray.9" style={{ lineHeight: 1.2 }}>
          Online Safety Concerns
        </Text>
        <Text
          size="lg"
          c="gray.6"
          style={{ lineHeight: 1.7, maxWidth: "900px" }}
        >
          Understanding the risks children face online helps you prepare them
          with the right safety skills and conversations.
        </Text>
      </Stack>

      {/* Key Context Banner */}
      <Paper
        shadow="lg"
        p={40}
        radius="xl"
        mb={40}
        style={{
          background: "linear-gradient(135deg, #fef2f2 0%, #fee2e2 100%)",
          border: "3px solid #ef4444",
        }}
      >
        <Group align="center" gap={24}>
          <ThemeIcon size={64} radius="xl" color="red" variant="light">
            <Text size="32px">⚠️</Text>
          </ThemeIcon>
          <Box style={{ flex: 1 }}>
            <Text size="28px" fw={700} c="red.9" mb={12}>
              Good News: Most Children Stay Safe
            </Text>
            <Text size="md" c="red.9" style={{ lineHeight: 1.8 }}>
              While these risks exist, most children don't report serious
              incidents with inappropriate content or cyberbullying. However,
              understanding the potential dangers helps you have proactive
              conversations about online safety before problems arise.
            </Text>
          </Box>
        </Group>
      </Paper>

      {/* Filter Section */}
      <Paper
        shadow="sm"
        p={28}
        radius="lg"
        mb={32}
        style={{
          background: "#f8fafc",
          border: "1px solid #e2e8f0",
        }}
      >
        <Group justify="space-between" align="center">
          <Text size="md" fw={600} c="gray.7">
            View data for:
          </Text>
          <Combobox
            store={pieChartCombobox}
            withinPortal={false}
            onOptionSubmit={(val) => {
              setSelectedRegion(val);
              pieChartCombobox.closeDropdown();
            }}
          >
            <Combobox.Target>
              <InputBase
                component="button"
                type="button"
                pointer
                rightSection={<Combobox.Chevron />}
                onClick={() => pieChartCombobox.toggleDropdown()}
                rightSectionPointerEvents="none"
                style={{ width: 180, fontSize: "14px" }}
              >
                {selectedRegion || (
                  <Input.Placeholder>Select state</Input.Placeholder>
                )}
              </InputBase>
            </Combobox.Target>
            <Combobox.Dropdown>
              <Combobox.Options>{options}</Combobox.Options>
            </Combobox.Dropdown>
          </Combobox>
        </Group>
      </Paper>

      {/* Charts Grid */}
      <Grid gutter="xl" mb={32}>
        <Grid.Col span={{ base: 12, md: 6 }}>
          <Paper
            shadow="xl"
            p={32}
            radius="xl"
            withBorder
            style={{
              borderWidth: "2px",
              borderColor: "#e5e7eb",
              background: "white",
              height: "100%",
            }}
          >
            <Stack gap={24}>
              <Box>
                <Text size="24px" fw={700} c="gray.8" mb={8} ta="center">
                  Inappropriate Content Exposure
                </Text>
                <Text
                  size="sm"
                  c="gray.6"
                  ta="center"
                  style={{ lineHeight: 1.6 }}
                >
                  Reported incidents by severity level
                </Text>
              </Box>

              {chartData.inappropriateMaterial &&
              chartData.inappropriateMaterial[selectedRegion] &&
              chartData.inappropriateMaterial[selectedRegion].length > 0 ? (
                <PieChart
                  size={320}
                  withTooltip
                  tooltipDataSource="segment"
                  mx="auto"
                  withLabelsLine={false}
                  labelsPosition="inside"
                  labelsType="percent"
                  withLabels
                  valueFormatter={(value) => `${value.toFixed(1)} %`} // Shows 1 decimal place
                  data={chartData.inappropriateMaterial[selectedRegion]}
                />
              ) : (
                <Paper
                  p="xl"
                  radius="xl"
                  style={{
                    height: 320,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "center",
                    background: "#f8fafc",
                  }}
                >
                  <Text size="48px" mb={12}>
                    📊
                  </Text>
                  <Text c="gray.6" size="md" fw={500} ta="center">
                    No data available for {selectedRegion}
                  </Text>
                </Paper>
              )}
            </Stack>
          </Paper>
        </Grid.Col>

        <Grid.Col span={{ base: 12, md: 6 }}>
          <Paper
            shadow="xl"
            p={32}
            radius="xl"
            withBorder
            style={{
              borderWidth: "2px",
              borderColor: "#e5e7eb",
              background: "white",
              height: "100%",
            }}
          >
            <Stack gap={24}>
              <Box>
                <Text size="24px" fw={700} c="gray.8" mb={8} ta="center">
                  Cyberbullying Incidents
                </Text>
                <Text
                  size="sm"
                  c="gray.6"
                  ta="center"
                  style={{ lineHeight: 1.6 }}
                >
                  Reported incidents by severity level
                </Text>
              </Box>

              {chartData.cyberBullying &&
              chartData.cyberBullying[selectedRegion] &&
              chartData.cyberBullying[selectedRegion].length > 0 ? (
                <PieChart
                  size={320}
                  withTooltip
                  tooltipDataSource="segment"
                  mx="auto"
                  withLabelsLine={false}
                  labelsPosition="inside"
                  labelsType="percent"
                  withLabels
                  valueFormatter={(value) => `${value.toFixed(1)} %`} // Shows 1 decimal place
                  data={chartData.cyberBullying[selectedRegion]}
                />
              ) : (
                <Paper
                  p="xl"
                  radius="xl"
                  style={{
                    height: 320,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "center",
                    background: "#f8fafc",
                  }}
                >
                  <Text size="48px" mb={12}>
                    📊
                  </Text>
                  <Text c="gray.6" size="md" fw={500} ta="center">
                    No data available for {selectedRegion}
                  </Text>
                </Paper>
              )}
            </Stack>
          </Paper>
        </Grid.Col>
      </Grid>

      {/* Educational Context Cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: "24px",
          marginBottom: "32px",
        }}
      >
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
            <ThemeIcon size={48} radius="xl" color="orange" variant="light">
              <Text size="24px">🖼️</Text>
            </ThemeIcon>
            <Text size="lg" fw={700} c="orange.9">
              Inappropriate Content
            </Text>
          </Group>
          <Text size="sm" c="orange.9" style={{ lineHeight: 1.7 }}>
            Children may accidentally encounter violent, sexual, or disturbing
            material online. Teaching them to immediately close such content and
            tell a trusted adult is crucial.
          </Text>
        </Paper>

        <Paper
          shadow="md"
          p={28}
          radius="xl"
          withBorder
          style={{
            background: "linear-gradient(135deg, #fee2e2 0%, #fecaca 100%)",
            borderColor: "#ef4444",
            borderWidth: "2px",
          }}
        >
          <Group mb={16}>
            <ThemeIcon size={48} radius="xl" color="red" variant="light">
              <Text size="24px">💬</Text>
            </ThemeIcon>
            <Text size="lg" fw={700} c="red.9">
              Cyberbullying
            </Text>
          </Group>
          <Text size="sm" c="red.9" style={{ lineHeight: 1.7 }}>
            Online harassment can happen through messages, comments, or posts.
            Children need to know they should never respond to bullies and
            should immediately report incidents to parents or teachers.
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
              <Text size="24px">🎯</Text>
            </ThemeIcon>
            <Text size="lg" fw={700} c="violet.9">
              Prevention Works
            </Text>
          </Group>
          <Text size="sm" c="violet.8" style={{ lineHeight: 1.7 }}>
            Regular conversations about online safety, setting clear rules, and
            maintaining open communication make children much less likely to
            encounter or be affected by these risks.
          </Text>
        </Paper>
      </div>

      {/* Action-Oriented Takeaway */}
      <Paper
        shadow="lg"
        p={32}
        radius="xl"
        style={{
          background: "linear-gradient(120deg, #dbeafe 0%, #bfdbfe 100%)",
          border: "3px solid #3b82f6",
        }}
      >
        <Group align="center" gap={20}>
          <ThemeIcon size={64} radius="xl" color="blue" variant="light">
            <Text size="32px">💡</Text>
          </ThemeIcon>
          <Box style={{ flex: 1 }}>
            <Text size="xl" fw={700} c="blue.9" mb={8}>
              What You Can Do Right Now
            </Text>
            <Text size="md" c="blue.8" style={{ lineHeight: 1.7 }}>
              Start conversations with your children about what to do if they
              see something inappropriate or receive mean messages online.
              Practice scenarios together using Robo Detective's interactive
              lessons to build their confidence in handling these situations
              safely.
            </Text>
          </Box>
        </Group>
      </Paper>
    </Container>
  );
}
