/**
 * @fileoverview Weekly screen-time patterns section (Section 4) of the Analytics flow.
 *
 * @remarks
 * Renders header copy, an age-group combobox, a bar chart of weekly screen-time
 * distribution, and two short context banners. When "All" is selected, data is
 * aggregated across age groups.
 *
 * Charting is delegated to
 * {@link ../Charts/ChildInternetUsageBarChart.ChildInternetUsageBarChart | ChildInternetUsageBarChart}.
 * Data and UI state (`childrenInternetUsageData`, `selectedAgeGroup`, setter) are provided via props.
 */

import {
  Container,
  Card,
  Text,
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
import { ChildInternetUsageBarChart } from "../Charts/ChildInternetUsageBarChart";
import { ChildrenInternetUsageData } from "../../analytics/types";

interface Props {
  childrenInternetUsageData: ChildrenInternetUsageData | null;
  selectedAgeGroup: string;
  setSelectedAgeGroup: (value: string) => void;
}

const AGE_GROUP_ORDER = ["All", "5–8", "9–11", "12–14"];


/**
 * Aggregate entries from all age groups into a single "All" series.
 *
 * @param data - Per-age-group screen-time entries to combine.
 * @returns A `ChildrenInternetUsageData` object containing `{ All: [...] }`
 * where counts are summed by `screenTime` across all age groups.
 */
function aggregateAllAgeGroups(
  data: ChildrenInternetUsageData
): ChildrenInternetUsageData {
  const allScreenTimes = Array.from(
    new Set(
      Object.values(data)
        .flat()
        .map((entry) => entry.screenTime)
    )
  );

  const aggregatedEntries = allScreenTimes.map((screenTime) => {
    const totalCount = Object.values(data)
      .flat()
      .filter((entry) => entry.screenTime === screenTime)
      .reduce((sum, entry) => sum + entry.count, 0);

    return {
      ageGroup: "All",
      screenTime,
      count: totalCount,
    };
  });

  return { All: aggregatedEntries };
}

/**
 * Section showing weekly screen-time distribution with an age-group filter.
 *
 * @remarks
 * - Age selector binds to `selectedAgeGroup`; updates via `setSelectedAgeGroup`.
 * - When "All" is chosen, uses {@link aggregateAllAgeGroups} before rendering the chart.
 * - Layout: header → context banner → age filter → bar chart → transition message.
 *
 * @returns Rendered analytics section for children’s weekly screen-time patterns.
 */
export function WeeklyUsageSection({
  childrenInternetUsageData,
  selectedAgeGroup,
  setSelectedAgeGroup,
}: Props) {
  const childInternetCombobox = useCombobox({
    onDropdownClose: () => childInternetCombobox.resetSelectedOption(),
    onDropdownOpen: () =>
      childInternetCombobox.updateSelectedOptionIndex("active"),
  });

  return (
    <Container size={1400} style={{ marginTop: 80, marginBottom: 80 }}>
      {/* Section Header */}
      <Stack gap={24} mb={48}>
        <Group>
          <Badge
            size="lg"
            variant="light"
            color="orange"
            style={{ fontSize: "14px", padding: "8px 16px" }}
          >
            Section 4
          </Badge>
        </Group>
        <Text size="40px" fw={800} c="gray.9" style={{ lineHeight: 1.2 }}>
          Weekly Screen Time Patterns
        </Text>
        <Text
          size="lg"
          c="gray.6"
          style={{ lineHeight: 1.7, maxWidth: "900px" }}
        >
          See how your child's device usage compares to other Australian
          children in their age group.
        </Text>
      </Stack>

      {/* Context Banner */}
      <Paper
        shadow="lg"
        p={40}
        radius="xl"
        mb={40}
        style={{
          background: "linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)",
          border: "3px solid #f59e0b",
        }}
      >
        <Group align="center" gap={24}>
          <ThemeIcon size={64} radius="xl" color="orange" variant="light">
            <Text size="32px">⏱️</Text>
          </ThemeIcon>
          <Box style={{ flex: 1 }}>
            <Text size="28px" fw={700} c="orange.9" mb={12}>
              How Does Your Child Compare?
            </Text>
            <Text size="md" c="orange.9" style={{ lineHeight: 1.8 }}>
              If your child spends considerable time on devices, that's normal
              in today's world. The key is helping them understand that each
              hour online is another opportunity to practice safe digital
              habits. Use the filter below to see where your child fits compared
              to their peers.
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
            Select your child's age group:
          </Text>
          <Combobox
            store={childInternetCombobox}
            onOptionSubmit={(val) => {
              setSelectedAgeGroup(val);
              childInternetCombobox.closeDropdown();
            }}
            withinPortal={false}
            disabled={!childrenInternetUsageData}
          >
            <Combobox.Target>
              <InputBase
                component="button"
                type="button"
                pointer
                rightSection={<Combobox.Chevron />}
                onClick={() => childInternetCombobox.toggleDropdown()}
                rightSectionPointerEvents="none"
                style={{ width: 160, fontSize: "14px" }}
              >
                {selectedAgeGroup || (
                  <Input.Placeholder>Age group</Input.Placeholder>
                )}
              </InputBase>
            </Combobox.Target>

            <Combobox.Dropdown>
              <Combobox.Options>
                {AGE_GROUP_ORDER.map((ageGroup) => (
                  <Combobox.Option key={ageGroup} value={ageGroup}>
                    {ageGroup}
                  </Combobox.Option>
                ))}
              </Combobox.Options>
            </Combobox.Dropdown>
          </Combobox>
        </Group>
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
        mb={40}
      >
        <Stack gap={24}>
          <Box>
            <Text size="28px" fw={700} c="gray.8" mb={8}>
              Weekly Screen Time Distribution
            </Text>
            <Text size="md" c="gray.6" style={{ lineHeight: 1.6 }}>
              Number of hours children spend on devices each week
            </Text>
          </Box>

          {childrenInternetUsageData && selectedAgeGroup && (
            <ChildInternetUsageBarChart
              data={
                selectedAgeGroup === "All"
                  ? aggregateAllAgeGroups(childrenInternetUsageData)
                  : {
                      [selectedAgeGroup]:
                        childrenInternetUsageData[selectedAgeGroup],
                    }
              }
            />
          )}
        </Stack>
      </Paper>

      {/* Transition Message */}
      <Paper
        shadow="lg"
        p={40}
        radius="xl"
        style={{
          background: "linear-gradient(135deg, #fef2f2 0%, #fee2e2 100%)",
          border: "3px solid #ef4444",
        }}
      >
        <Group align="center" gap={24}>
          <ThemeIcon size={64} radius="xl" color="red" variant="light">
            <Text size="32px">🛡️</Text>
          </ThemeIcon>
          <Box style={{ flex: 1 }}>
            <Text size="28px" fw={700} c="red.9" mb={12}>
              Why Online Safety Education Matters
            </Text>
            <Text size="md" c="red.9" style={{ lineHeight: 1.8 }}>
              The biggest threats children face online are inappropriate content
              and cyberbullying. Without proper education on online safety,
              these risks increase with every hour spent online. However, most
              children don't experience serious incidents when they're equipped
              with the right knowledge and skills.
            </Text>
          </Box>
        </Group>
      </Paper>
    </Container>
  );
}
