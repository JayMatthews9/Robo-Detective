/**
 * @fileoverview Children's mobile activity usage section (Section 3) of the Analytics flow.
 *
 * @remarks
 * Renders header copy, three combobox filters (Gender, Age Group, State/Territory)
 * with a **Reset All Filters** action, a time-series line chart of activities, and
 * brief insight cards plus a parent takeaway.
 *
 * Charting is delegated to
 * {@link ../Charts/ChildMobileUsageLineChart.ChildMobileUsageLineChart | ChildMobileUsageLineChart}.
 * Data and UI state (selected filters + setters) are provided by the parent via props.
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
import { ChildMobileUsageLineChart } from "../Charts/ChildMobileUsageLineChart";
import { ChildrenMobileUsageEntry } from "../../analytics/types";
import { IconRestore } from "@tabler/icons-react";

interface Props {
  mobileUsageData: ChildrenMobileUsageEntry[];
  selectedGender: string | null;
  setSelectedGender: (value: string | null) => void;
  selectedMobileAgeGroup: string | null;
  setSelectedMobileAgeGroup: (value: string | null) => void;
  selectedMobileState: string | null;
  setSelectedMobileState: (value: string | null) => void;
}

const genderOptions = ["Boys", "Girls"];
const ageGroupOptions = ["6–9 y/o", "10–11 y/o", "12–13 y/o"];
const stateOptions = ["ALL", "NSW/ACT", "QLD", "SA/NT", "VIC/TAS", "WA"];

/**
 * Section showing mobile activity trends over time with filterable dimensions.
 *
 * @remarks
 * - Filters: `selectedGender`, `selectedMobileAgeGroup`, `selectedMobileState`.
 * - `Reset All Filters` clears all selections via the provided setter callbacks.
 * - Passes current filters to {@link ChildMobileUsageLineChart} to refine the series.
 * - Layout: header → filters panel → line chart → insights grid → parent takeaway.
 *
 * @returns Rendered analytics section for children’s mobile activity usage.
 */
export function MobileUsageSection({
  mobileUsageData,
  selectedGender,
  setSelectedGender,
  selectedMobileAgeGroup,
  setSelectedMobileAgeGroup,
  selectedMobileState,
  setSelectedMobileState,
}: Props) {
  const genderCombobox = useCombobox({
    onDropdownClose: () => genderCombobox.resetSelectedOption(),
  });
  const ageGroupCombobox = useCombobox({
    onDropdownClose: () => ageGroupCombobox.resetSelectedOption(),
  });
  const stateCombobox = useCombobox({
    onDropdownClose: () => stateCombobox.resetSelectedOption(),
  });

  const handleResetFilters = () => {
    setSelectedGender(null);
    setSelectedMobileAgeGroup(null);
    setSelectedMobileState(null);
  };

  const hasFilters =
    selectedGender || selectedMobileAgeGroup || selectedMobileState;

  return (
    <Container size={1400} style={{ marginTop: 80, marginBottom: 80 }}>
      {/* Section Header */}
      <Stack gap={24} mb={48}>
        <Group>
          <Badge
            size="lg"
            variant="light"
            color="teal"
            style={{ fontSize: "14px", padding: "8px 16px" }}
          >
            Section 3
          </Badge>
        </Group>
        <Text size="40px" fw={800} c="gray.9" style={{ lineHeight: 1.2 }}>
          What Children Do on Their Devices
        </Text>
        <Text
          size="lg"
          c="gray.6"
          style={{ lineHeight: 1.7, maxWidth: "900px" }}
        >
          Understanding how children use mobile devices helps you have informed
          conversations about screen time and online activities.
        </Text>
      </Stack>

      {/* Filters Section */}
      <Paper
        shadow="md"
        p={32}
        radius="xl"
        mb={32}
        withBorder
        style={{
          background: "linear-gradient(to bottom, white 0%, #f8fafc 100%)",
          borderWidth: "2px",
          borderColor: "#e2e8f0",
        }}
      >
        <Stack gap={24}>
          <Flex justify="space-between" align="center">
            <Text size="lg" fw={700} c="gray.8">
              Filter by Category
            </Text>
            <Button
              variant={hasFilters ? "light" : "default"}
              size="md"
              onClick={handleResetFilters}
              leftSection={<IconRestore size={18} />}
              color={hasFilters ? "red" : "gray"}
              disabled={!hasFilters}
            >
              Reset All Filters
            </Button>
          </Flex>

          <Flex gap={16} wrap="wrap">
            <Box>
              <Text size="sm" fw={600} c="gray.7" mb={8}>
                Gender
              </Text>
              <Combobox
                store={genderCombobox}
                onOptionSubmit={(val) => {
                  setSelectedGender(val);
                  genderCombobox.closeDropdown();
                }}
                withinPortal={false}
              >
                <Combobox.Target>
                  <InputBase
                    component="button"
                    type="button"
                    pointer
                    rightSection={<Combobox.Chevron />}
                    onClick={() => genderCombobox.toggleDropdown()}
                    rightSectionPointerEvents="none"
                    style={{
                      width: 180,
                      fontSize: "15px",
                      padding: "10px 16px",
                      background: selectedGender ? "#eff6ff" : "white",
                      borderColor: selectedGender ? "#3b82f6" : "#e5e7eb",
                      borderWidth: "2px",
                    }}
                  >
                    {selectedGender || (
                      <Input.Placeholder>Select gender</Input.Placeholder>
                    )}
                  </InputBase>
                </Combobox.Target>
                <Combobox.Dropdown>
                  <Combobox.Options>
                    {genderOptions.map((gender) => (
                      <Combobox.Option key={gender} value={gender}>
                        {gender}
                      </Combobox.Option>
                    ))}
                  </Combobox.Options>
                </Combobox.Dropdown>
              </Combobox>
            </Box>

            <Box>
              <Text size="sm" fw={600} c="gray.7" mb={8}>
                Age Group
              </Text>
              <Combobox
                store={ageGroupCombobox}
                onOptionSubmit={(val) => {
                  setSelectedMobileAgeGroup(val);
                  ageGroupCombobox.closeDropdown();
                }}
                withinPortal={false}
              >
                <Combobox.Target>
                  <InputBase
                    component="button"
                    type="button"
                    pointer
                    rightSection={<Combobox.Chevron />}
                    onClick={() => ageGroupCombobox.toggleDropdown()}
                    rightSectionPointerEvents="none"
                    style={{
                      width: 200,
                      fontSize: "15px",
                      padding: "10px 16px",
                      background: selectedMobileAgeGroup ? "#eff6ff" : "white",
                      borderColor: selectedMobileAgeGroup
                        ? "#3b82f6"
                        : "#e5e7eb",
                      borderWidth: "2px",
                    }}
                  >
                    {selectedMobileAgeGroup || (
                      <Input.Placeholder>Select age - group</Input.Placeholder>
                    )}
                  </InputBase>
                </Combobox.Target>
                <Combobox.Dropdown>
                  <Combobox.Options>
                    {ageGroupOptions.map((ageGroup) => (
                      <Combobox.Option key={ageGroup} value={ageGroup}>
                        {ageGroup}
                      </Combobox.Option>
                    ))}
                  </Combobox.Options>
                </Combobox.Dropdown>
              </Combobox>
            </Box>

            <Box>
              <Text size="sm" fw={600} c="gray.7" mb={8}>
                State/Territory
              </Text>
              <Combobox
                store={stateCombobox}
                onOptionSubmit={(val) => {
                  setSelectedMobileState(val);
                  stateCombobox.closeDropdown();
                }}
                withinPortal={false}
              >
                <Combobox.Target>
                  <InputBase
                    component="button"
                    type="button"
                    pointer
                    rightSection={<Combobox.Chevron />}
                    onClick={() => stateCombobox.toggleDropdown()}
                    rightSectionPointerEvents="none"
                    style={{
                      width: 180,
                      fontSize: "15px",
                      padding: "10px 16px",
                      background: selectedMobileState ? "#eff6ff" : "white",
                      borderColor: selectedMobileState ? "#3b82f6" : "#e5e7eb",
                      borderWidth: "2px",
                    }}
                  >
                    {selectedMobileState || (
                      <Input.Placeholder>Select state</Input.Placeholder>
                    )}
                  </InputBase>
                </Combobox.Target>
                <Combobox.Dropdown>
                  <Combobox.Options>
                    {stateOptions.map((state) => (
                      <Combobox.Option key={state} value={state}>
                        {state}
                      </Combobox.Option>
                    ))}
                  </Combobox.Options>
                </Combobox.Dropdown>
              </Combobox>
            </Box>
          </Flex>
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
        <Stack gap={24}>
          <Box>
            <Text size="28px" fw={700} c="gray.8" mb={8}>
              Mobile Activity Trends Over Time
            </Text>
            <Text size="md" c="gray.6" style={{ lineHeight: 1.6 }}>
              How different activities have changed from year to year
            </Text>
          </Box>

          <Box style={{ padding: "20px 0" }}>
            <ChildMobileUsageLineChart
              data={mobileUsageData}
              selectedGender={selectedGender}
              selectedAgeGroup={selectedMobileAgeGroup}
              selectedState={selectedMobileState}
            />
          </Box>
        </Stack>
      </Paper>

      {/* Insights Grid */}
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
            background: "linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)",
            borderColor: "#10b981",
            borderWidth: "2px",
          }}
        >
          <Group mb={16}>
            <ThemeIcon size={48} radius="xl" color="green" variant="light">
              <Text size="24px">🎮</Text>
            </ThemeIcon>
            <Text size="lg" fw={700} c="green.9">
              Younger Kids (6-9)
            </Text>
          </Group>
          <Text size="sm" c="green.8" style={{ lineHeight: 1.7 }}>
            Games, photos, and calling family dominate. These are generally safe
            activities that help children learn technology basics in controlled
            ways.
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
            <ThemeIcon size={48} radius="xl" color="orange" variant="light">
              <Text size="24px">💬</Text>
            </ThemeIcon>
            <Text size="lg" fw={700} c="orange.9">
              Older Kids (12-13)
            </Text>
          </Group>
          <Text size="sm" c="orange.9" style={{ lineHeight: 1.7 }}>
            Messaging apps, social media, and texting become primary. This is
            where online safety education becomes critical to protect against
            scams and inappropriate content.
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
              <Text size="24px">📊</Text>
            </ThemeIcon>
            <Text size="lg" fw={700} c="violet.9">
              The Patterns
            </Text>
          </Group>
          <Text size="sm" c="violet.8" style={{ lineHeight: 1.7 }}>
            As children age, their device usage shifts from entertainment to
            communication. Understanding this helps you set age-appropriate
            boundaries and safety rules.
          </Text>
        </Paper>
      </div>

      {/* Parent Takeaway */}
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
              What Parents Should Know
            </Text>
            <Text size="md" c="blue.8" style={{ lineHeight: 1.7 }}>
              Different activities carry different risks. Games and photos are
              relatively safe for younger children, but as they move to
              messaging and social media, they need strong online safety skills
              to navigate potential dangers like scams, cyberbullying, and
              inappropriate content.
            </Text>
          </Box>
        </Group>
      </Paper>
    </Container>
  );
}
