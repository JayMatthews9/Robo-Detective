/**
 * @fileoverview “Next Steps” / conclusion call-to-action section for the
 * Analytics pages in Robo-Detective.
 *
 * @remarks
 * Renders a concluding block with:
 * - Section header and supporting copy
 * - A primary call-to-action card that links users to the Dashboard
 * - Three supportive info cards encouraging parent/child co-learning
 *
 * Uses Mantine layout primitives and inline styles (gradients, shadows) for
 * a friendly, high-contrast visual finish at the end of the analytics flow.
 */

import {
  Button,
  Container,
  Paper,
  Stack,
  Group,
  ThemeIcon,
  Box,
  Text,
  Badge,
} from "@mantine/core";
import Link from "next/link";

/**
 * Concluding CTA section that invites users to proceed to the Dashboard
 * and provides supportive guidance cards.
 *
 * @returns The rendered “Next Steps” section.
 */
export function ConclusionSection() {
  return (
    <Container size={1400} style={{ marginTop: 80, marginBottom: 80 }}>
      {/* Section Header */}
      <Stack gap={24} mb={48}>
        <Group>
          <Badge
            size="lg"
            variant="light"
            color="cyan"
            style={{ fontSize: "14px", padding: "8px 16px" }}
          >
            Next Steps
          </Badge>
        </Group>
        <Text size="40px" fw={800} c="gray.9" style={{ lineHeight: 1.2 }}>
          Ready to Take Action?
        </Text>
        <Text
          size="lg"
          c="gray.6"
          style={{ lineHeight: 1.7, maxWidth: "900px" }}
        >
          Now that you understand the trends, it's time to help your children
          build essential online safety skills.
        </Text>
      </Stack>

      {/* Main Call to Action */}
      <Paper
        shadow="xl"
        p={48}
        radius="xl"
        mb={40}
        style={{
          background: "linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%)",
          border: "none",
        }}
      >
        <Stack gap={32} align="center">
          <ThemeIcon size={80} radius="xl" color="white" variant="light">
            <Text size="40px">🎯</Text>
          </ThemeIcon>

          <Box style={{ textAlign: "center", maxWidth: "700px" }}>
            <Text size="36px" fw={800} c="white" mb={16}>
              Start Building Digital Safety Skills Today
            </Text>
            <Text
              size="lg"
              c="white"
              opacity={0.95}
              style={{ lineHeight: 1.8 }}
            >
              Robo Detective offers interactive lessons designed specifically
              for children aged 7-11. Practice together with your child to build
              confidence in identifying online risks and responding safely.
            </Text>
          </Box>

          <Button
            size="xl"
            component={Link}
            href="/dashBoard"
            radius="xl"
            variant="white"
            color="cyan"
            style={{
              fontSize: "18px",
              padding: "16px 48px",
              fontWeight: 700,
              boxShadow: "0 8px 24px rgba(0, 0, 0, 0.15)",
              transition: "all 0.2s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-3px)";
              e.currentTarget.style.boxShadow =
                "0 12px 32px rgba(0, 0, 0, 0.2)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow =
                "0 8px 24px rgba(0, 0, 0, 0.15)";
            }}
          >
            Go to Dashboard
          </Button>
        </Stack>
      </Paper>

      {/* Supporting Information Cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: "24px",
        }}
      >
        <Paper
          shadow="md"
          p={32}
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
              <Text size="24px">👨‍👩‍👧‍👦</Text>
            </ThemeIcon>
            <Text size="lg" fw={700} c="green.9">
              Practice Together
            </Text>
          </Group>
          <Text size="sm" c="green.8" style={{ lineHeight: 1.7 }}>
            We encourage parents to try the lessons first. This helps you
            understand what your children will learn and gives you conversation
            starters for discussing online safety at home.
          </Text>
        </Paper>

        <Paper
          shadow="md"
          p={32}
          radius="xl"
          withBorder
          style={{
            background: "linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%)",
            borderColor: "#3b82f6",
            borderWidth: "2px",
          }}
        >
          <Group mb={16}>
            <ThemeIcon size={48} radius="xl" color="blue" variant="light">
              <Text size="24px">💡</Text>
            </ThemeIcon>
            <Text size="lg" fw={700} c="blue.9">
              Learn as You Go
            </Text>
          </Group>
          <Text size="sm" c="blue.8" style={{ lineHeight: 1.7 }}>
            Each module includes practical tips and explanations. You'll
            gradually build awareness and skill at identifying online risks,
            helping you guide your children more effectively.
          </Text>
        </Paper>

        <Paper
          shadow="md"
          p={32}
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
              Build Good Habits
            </Text>
          </Group>
          <Text size="sm" c="violet.8" style={{ lineHeight: 1.7 }}>
            Awareness is the first step to protection. By understanding these
            risks and practicing responses, you and your children develop habits
            that make online experiences safer for everyone.
          </Text>
        </Paper>
      </div>
    </Container>
  );
}
