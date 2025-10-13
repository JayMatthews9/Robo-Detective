/**
 * @fileoverview Household internet access section (Section 1) of the Analytics flow.
 *
 * @remarks
 * Renders copy, interactive filters (year range + state), and a line chart
 * showing household internet adoption across Australian states. Users can
 * pick a start/end year (even numbers from 2009–2025) and a single state
 * to filter the visualization.
 *
 * Data & actions are supplied by the parent via props (typically from
 * {@link ../../analytics/hooks/useAnalyticsData.useAnalyticsData | useAnalyticsData}).
 */

import {
  Container,
  Card,
  Text,
  Flex,
  Button,
  Combobox,
  InputBase,
  Input,
  useCombobox,
  Paper,
  Stack,
  Group,
  ThemeIcon,
  Box,
  Badge,
} from "@mantine/core";
import { useState } from "react";
import { HouseHouldInterntChart } from "../LineGraph";
import { YearData } from "../../analytics/types";

const years = Array.from(
  { length: Math.floor((2025 - 2009) / 2) + 1 },
  (_, i) => (2009 + i * 2).toString()
);

/**
 * Props for {@link HouseholdInternetSection}.
 */
interface Props {
  householdData: YearData[];
  allStates: string[];
  selectedAreaStates: string[];
  setSelectedAreaStates: (states: string[]) => void;
  appliedYearRange: { from: number; to: number };
  setAppliedYearRange: (range: { from: number; to: number }) => void;
  fetchHouseholdData: (from: number, to: number) => void;
}

/**
 * Section showing household internet access trends, with filters and context.
 *
 * @remarks
 * - Users pick a start/end year via comboboxes; the range is normalized if reversed.
 * - After clicking **Update**, the parent’s `fetchHouseholdData` is called and
 *   the `appliedYearRange` is updated.
 * - A separate combobox filters the chart by a single state (or "All").
 *
 * @returns Rendered analytics section for household internet access.
 */
export function HouseholdInternetSection({
  householdData,
  allStates,
  selectedAreaStates,
  setSelectedAreaStates,
  appliedYearRange,
  setAppliedYearRange,
  fetchHouseholdData,
}: Props) {
  const StartYearDropDown = useCombobox({
    onDropdownClose: () => StartYearDropDown.resetSelectedOption(),
  });
  const EndYearDropDown = useCombobox({
    onDropdownClose: () => EndYearDropDown.resetSelectedOption(),
  });
  const stateAreaCombobox = useCombobox({
    onDropdownClose: () => stateAreaCombobox.resetSelectedOption(),
    onDropdownOpen: () => stateAreaCombobox.updateSelectedOptionIndex("active"),
  });

  const [StartYearDropDownValue, setStartYearDropDownValue] = useState<
    string | null
  >("2009");
  const [EndYearDropDownValue, setEndYearDropDownValue] = useState<
    string | null
  >("2025");

  const handleSubmit = async () => {
    if (StartYearDropDownValue && EndYearDropDownValue) {
      let from = Number(StartYearDropDownValue);
      let to = Number(EndYearDropDownValue);

      if (from > to) {
        [from, to] = [to, from];
      }

      setAppliedYearRange({ from, to });
      await fetchHouseholdData(from, to);
    }
  };

  return (
    <Container size={1400} style={{ marginTop: 80, marginBottom: 80 }}>
      {/* Section Header */}
      <Stack gap={24} mb={48}>
        <Group>
          <Badge
            size="lg"
            variant="light"
            color="violet"
            style={{ fontSize: "14px", padding: "8px 16px" }}
          >
            Section 1
          </Badge>
        </Group>
        <Text size="40px" fw={800} c="gray.9" style={{ lineHeight: 1.2 }}>
          Internet Access in Australian Homes
        </Text>
        <Text
          size="lg"
          c="gray.6"
          style={{ lineHeight: 1.7, maxWidth: "900px" }}
        >
          The internet transformed from a luxury to a necessity in less than two
          decades. See how this digital revolution unfolded across Australia.
        </Text>
      </Stack>

      {/* Key Insight Banner */}
      <Paper
        shadow="lg"
        p={40}
        radius="xl"
        mb={40}
        style={{
          background: "linear-gradient(135deg, #ede9fe 0%, #ddd6fe 100%)",
          border: "3px solid #8b5cf6",
        }}
      >
        <Group align="center" gap={24} mb={20}>
          <ThemeIcon size={64} radius="xl" color="violet" variant="light">
            <Text size="32px">🌐</Text>
          </ThemeIcon>
          <Box style={{ flex: 1 }}>
            <Text size="28px" fw={700} c="violet.9" mb={12}>
              The Internet Revolution
            </Text>
            <Text size="md" c="violet.9" style={{ lineHeight: 1.8 }}>
              Between <strong>2009 and 2017</strong>, households with internet
              access jumped from <strong>72% to 87%</strong> — a remarkable 15%
              increase in just 8 years. By 2025, we're approaching{" "}
              <strong>89%</strong> penetration. In today's world, it's almost
              guaranteed that when raising a child, they will have access to the
              internet.
            </Text>
          </Box>
        </Group>
      </Paper>

      {/* Interactive Filters - Simplified */}
      <Paper
        shadow="sm"
        p={32}
        radius="lg"
        mb={32}
        style={{
          background: "#f8fafc",
          border: "1px solid #e2e8f0",
        }}
      >
        <Stack gap={20}>
          <Text size="lg" fw={600} c="gray.8" ta="center">
            Choose a time period to explore
          </Text>

          <Group justify="center" gap={12}>
            <Combobox
              store={StartYearDropDown}
              withinPortal={false}
              onOptionSubmit={(val) => {
                setStartYearDropDownValue(val);
                StartYearDropDown.closeDropdown();
              }}
            >
              <Combobox.Target>
                <InputBase
                  component="button"
                  type="button"
                  pointer
                  rightSection={<Combobox.Chevron />}
                  onClick={() => StartYearDropDown.toggleDropdown()}
                  rightSectionPointerEvents="none"
                  style={{
                    width: 140,
                    fontSize: "15px",
                  }}
                >
                  {StartYearDropDownValue || (
                    <Input.Placeholder>Start year</Input.Placeholder>
                  )}
                </InputBase>
              </Combobox.Target>
              <Combobox.Dropdown>
                <Combobox.Options>
                  {years.map((year, index) => (
                    <Combobox.Option
                      onMouseOver={() => StartYearDropDown.selectOption(index)}
                      value={year}
                      key={year}
                    >
                      {year}
                    </Combobox.Option>
                  ))}
                </Combobox.Options>
              </Combobox.Dropdown>
            </Combobox>

            <Text size="md" c="gray.6" fw={500}>
              to
            </Text>

            <Combobox
              store={EndYearDropDown}
              withinPortal={false}
              onOptionSubmit={(val) => {
                setEndYearDropDownValue(val);
                EndYearDropDown.closeDropdown();
              }}
            >
              <Combobox.Target>
                <InputBase
                  component="button"
                  type="button"
                  pointer
                  rightSection={<Combobox.Chevron />}
                  onClick={() => EndYearDropDown.toggleDropdown()}
                  rightSectionPointerEvents="none"
                  style={{
                    width: 140,
                    fontSize: "15px",
                  }}
                >
                  {EndYearDropDownValue || (
                    <Input.Placeholder>End year</Input.Placeholder>
                  )}
                </InputBase>
              </Combobox.Target>
              <Combobox.Dropdown>
                <Combobox.Options>
                  {years.map((year, index) => (
                    <Combobox.Option
                      onMouseOver={() => EndYearDropDown.selectOption(index)}
                      value={year}
                      key={year}
                    >
                      {year}
                    </Combobox.Option>
                  ))}
                </Combobox.Options>
              </Combobox.Dropdown>
            </Combobox>

            <Button
              size="md"
              radius="md"
              onClick={handleSubmit}
              color="blue"
              style={{
                minWidth: 100,
                fontSize: "15px",
              }}
            >
              Update
            </Button>
          </Group>
        </Stack>
      </Paper>

      {/* Chart Section */}
      <Paper
        shadow="xl"
        p={40}
        radius="xl"
        withBorder
        style={{
          borderWidth: "2px",
          borderColor: "#e5e7eb",
          background: "white",
        }}
        mb={32}
      >
        <Stack gap={32}>
          <Group justify="space-between" align="flex-start" wrap="wrap">
            <Box style={{ flex: 1, minWidth: 300 }}>
              <Text size="32px" fw={700} c="gray.8" mb={8}>
                Household Internet Access Trends
              </Text>
              <Text size="md" c="gray.6" style={{ lineHeight: 1.6 }}>
                Track how internet connectivity has evolved across Australian
                states
              </Text>
            </Box>

            <Paper
              p={20}
              radius="lg"
              withBorder
              style={{
                minWidth: 250,
                borderWidth: "2px",
                borderColor: "#dbeafe",
              }}
            >
              <Text size="sm" fw={600} c="gray.7" mb={12}>
                Filter by State
              </Text>
              <Combobox
                store={stateAreaCombobox}
                onOptionSubmit={(val) => {
                  setSelectedAreaStates([val]);
                  stateAreaCombobox.closeDropdown();
                }}
                withinPortal={false}
                disabled={allStates.length === 0}
              >
                <Combobox.Target>
                  <InputBase
                    component="button"
                    type="button"
                    pointer
                    rightSection={<Combobox.Chevron />}
                    onClick={() => stateAreaCombobox.toggleDropdown()}
                    rightSectionPointerEvents="none"
                    style={{
                      width: "100%",
                      fontSize: "15px",
                      borderRadius: "10px",
                    }}
                  >
                    {selectedAreaStates[0] || (
                      <Input.Placeholder>
                        {allStates.length === 0
                          ? "Select years first"
                          : "Choose state"}
                      </Input.Placeholder>
                    )}
                  </InputBase>
                </Combobox.Target>
                <Combobox.Dropdown>
                  <Combobox.Options>
                    {allStates.map((state) => (
                      <Combobox.Option key={state} value={state}>
                        {state}
                      </Combobox.Option>
                    ))}
                  </Combobox.Options>
                </Combobox.Dropdown>
              </Combobox>
            </Paper>
          </Group>

          <Box style={{ padding: "20px 0" }}>
            <HouseHouldInterntChart
              states={
                selectedAreaStates.includes("All")
                  ? ["All"]
                  : selectedAreaStates
              }
              yearRange={appliedYearRange}
              backendData={householdData}
            />
          </Box>
        </Stack>
      </Paper>

      {/* Context Cards */}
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
              <Text size="24px">💭</Text>
            </ThemeIcon>
            <Text size="lg" fw={700} c="orange.9">
              Remember When?
            </Text>
          </Group>
          <Text size="sm" c="orange.9" style={{ lineHeight: 1.7 }}>
            When many of us were children, internet access meant the family
            desktop computer — a single point of entry to the digital world.
            Phones were landlines on the wall.
          </Text>
        </Paper>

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
              Today's Reality
            </Text>
          </Group>
          <Text size="sm" c="green.8" style={{ lineHeight: 1.7 }}>
            Accessing the internet is easier than ever. Many primary school
            children have mobile devices, whether their own or their parents'.
            This trend has grown nationwide.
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
              What This Means
            </Text>
          </Group>
          <Text size="sm" c="violet.8" style={{ lineHeight: 1.7 }}>
            Internet usage among children is here to stay. Rather than fighting
            this reality, focus on teaching your children how to navigate the
            digital world safely.
          </Text>
        </Paper>
      </div>

      {/* Call to Action */}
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
              The Bottom Line for Parents
            </Text>
            <Text size="md" c="blue.8" style={{ lineHeight: 1.7 }}>
              With near-universal internet access, your children will grow up
              online. The question isn't whether they'll use the internet, but
              how well prepared they'll be to use it safely. That's where online
              safety education becomes essential.
            </Text>
          </Box>
        </Group>
      </Paper>
    </Container>
  );
}
