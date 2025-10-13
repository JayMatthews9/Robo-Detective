/**
 * @fileoverview Children's mobile device access section (Section 2) of the Analytics flow.
 *
 * @remarks
 * Shows header copy, a category toggle (All / Age / Gender / State/Territory),
 * and a stacked chart of mobile access rates. Includes a short context panel and
 * three guidance cards for age-appropriate safety insights.
 *
 * Charting is delegated to
 * {@link ../Charts/ChildMobileAccessRatesByCategory.ChildMobileAccessRatesByCategoryStackChart | ChildMobileAccessRatesByCategoryStackChart}.
 * Data and UI state are provided by the parent via props.
 */

import {
  Container,
  Card,
  Text,
  Radio,
  Group,
  Paper,
  Stack,
  ThemeIcon,
  Box,
  Badge,
} from "@mantine/core";
import {
  ChildMobileAccessRatesByCategoryStackChart,
  MobileAccessData,
} from "../Charts/ChildMobileAccessRatesByCategory";

interface Props {
  mobileAccessData: MobileAccessData | null;
  radioValue: string | null;
  setRadioValue: (value: string | null) => void;
}

/**
 * Section showing mobile access trends with a radio-controlled category filter.
 *
 * @remarks
 * - `Radio.Group` binds to `radioValue`; updates via `setRadioValue`.
 * - The selected category is passed to the chart as `categoryType`.
 * - Accepts `mobileAccessData` (may be `null`); the chart component should handle loading/empty states.
 * - Layout: header → filter panel → stacked chart → context panel → guidance cards.
 *
 * @returns Rendered analytics section for children’s mobile access.
 */
export function MobileAccessSection({
  mobileAccessData,
  radioValue,
  setRadioValue,
}: Props) {
  return (
    <Container size={1400} style={{ marginTop: 80, marginBottom: 80 }}>
      {/* Section Header */}
      <Stack gap={24} mb={48}>
        <Group>
          <Badge
            size="lg"
            variant="light"
            color="green"
            style={{ fontSize: "14px", padding: "8px 16px" }}
          >
            Section 2
          </Badge>
        </Group>
        <Text size="40px" fw={800} c="gray.9" style={{ lineHeight: 1.2 }}>
          Children's Mobile Device Access
        </Text>
        <Text
          size="lg"
          c="gray.6"
          style={{ lineHeight: 1.7, maxWidth: "900px" }}
        >
          Explore how mobile device access has changed across different age
          groups, genders, and regions in Australia.
        </Text>
      </Stack>

      {/* Main Chart Card */}
      <Card
        shadow="xl"
        padding={40}
        radius="xl"
        withBorder
        style={{
          borderWidth: "2px",
          borderColor: "#e5e7eb",
        }}
      >
        <Stack gap={32}>
          {/* Header Section */}
          <Group justify="space-between" align="flex-start" wrap="wrap">
            <Box style={{ flex: 1, minWidth: 300 }}>
              <Text size="28px" fw={700} c="gray.8" mb={8}>
                Mobile Access Trends
              </Text>
              <Text size="md" c="gray.6" style={{ lineHeight: 1.6 }}>
                See how access rates vary by different categories
              </Text>
            </Box>

            <Paper
              shadow="sm"
              p={20}
              radius="lg"
              style={{
                minWidth: 240,
                background: "#f8fafc",
                border: "1px solid #e2e8f0",
              }}
            >
              <Radio.Group
                name="categoryType"
                label={
                  <Text size="md" fw={600} mb={12} c="gray.8">
                    View by:
                  </Text>
                }
                value={radioValue}
                onChange={setRadioValue}
              >
                <Stack gap={10}>
                  <Radio
                    value="All"
                    label="Overall Trends"
                    styles={{
                      label: { fontSize: "14px", fontWeight: 500 },
                    }}
                  />
                  <Radio
                    value="Age"
                    label="Age Groups"
                    styles={{
                      label: { fontSize: "14px", fontWeight: 500 },
                    }}
                  />
                  <Radio
                    value="Gender"
                    label="Gender"
                    styles={{
                      label: { fontSize: "14px", fontWeight: 500 },
                    }}
                  />
                  <Radio
                    value="State/Territory"
                    label="State/Territory"
                    styles={{
                      label: { fontSize: "14px", fontWeight: 500 },
                    }}
                  />
                </Stack>
              </Radio.Group>
            </Paper>
          </Group>

          {/* Chart */}
          <ChildMobileAccessRatesByCategoryStackChart
            data={mobileAccessData}
            categoryType={
              radioValue as "All" | "State/Territory" | "Age" | "Gender"
            }
          />
        </Stack>
      </Card>

      {/* Context Section */}
      <Paper
        shadow="lg"
        p={40}
        radius="xl"
        mt={40}
        style={{
          background: "linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)",
          border: "3px solid #3b82f6",
        }}
      >
        <Group align="center" gap={24} mb={24}>
          <ThemeIcon size={64} radius="xl" color="blue" variant="light">
            <Text size="32px">📱</Text>
          </ThemeIcon>
          <Box style={{ flex: 1 }}>
            <Text size="28px" fw={700} c="blue.9" mb={8}>
              Understanding the Trends
            </Text>
            <Text size="md" c="blue.9" style={{ lineHeight: 1.8 }}>
              As home internet became part of everyday family life, children's
              access to mobiles grew alongside it. Overall, access climbed from
              about <strong>41% in 2015</strong> to roughly{" "}
              <strong>46.3% by 2020</strong> — a steady rise of about 1
              percentage point each year.
            </Text>
          </Box>
        </Group>
      </Paper>

      {/* Activity Breakdown Cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: "24px",
          marginTop: "32px",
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
              Younger Kids (6-9)
            </Text>
          </Group>
          <Stack gap={12}>
            <Group gap={12}>
              <Text size="28px" fw={700} c="green.7">
                67%
              </Text>
              <Text size="md" c="gray.7">
                Play games
              </Text>
            </Group>
            <Group gap={12}>
              <Text size="28px" fw={700} c="green.7">
                57%
              </Text>
              <Text size="md" c="gray.7">
                Take videos or photos
              </Text>
            </Group>
            <Group gap={12}>
              <Text size="28px" fw={700} c="green.7">
                42%
              </Text>
              <Text size="md" c="gray.7">
                Call friends and family
              </Text>
            </Group>
          </Stack>
          <Text size="sm" c="green.8" mt={16} style={{ lineHeight: 1.7 }}>
            These are mostly safe activities with low inherent risk when
            properly supervised.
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
              <Text size="24px">⚠️</Text>
            </ThemeIcon>
            <Text size="lg" fw={700} c="orange.9">
              Older Kids (12-13)
            </Text>
          </Group>
          <Text size="md" c="orange.9" style={{ lineHeight: 1.8 }}>
            For older children, usage shifts to apps, texting, and social
            messaging. These activities require{" "}
            <strong>stronger online safety education</strong>, as they're where
            scammers and malicious actors often target vulnerable users.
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
              Key Insight
            </Text>
          </Group>
          <Text size="md" c="violet.8" style={{ lineHeight: 1.8 }}>
            Understanding these trends helps you have age-appropriate
            conversations about online safety. What's safe for a 7-year-old
            differs greatly from what a 12-year-old needs to know.
          </Text>
        </Paper>
      </div>
    </Container>
  );
}
