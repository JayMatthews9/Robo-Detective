/**
 * @fileoverview Introductory section (Section 0) of the Parents landing page.
 *
 * @remarks
 * Displays a hero header, key digital access statistics, and contextual
 * information explaining why online safety education matters for families.
 * Uses Mantine layout components for responsive presentation only—no props
 * or state are managed here.
 */

import {
  Container,
  Title,
  Paper,
  Text,
  Stack,
  Group,
  ThemeIcon,
  Box,
  Badge,
  SimpleGrid,
} from "@mantine/core";

/**
 * Hero-style introductory section for the Parents page.
 *
 * @remarks
 * - Shows title, short description, and four quick-stat cards on digital access.
 * - Ends with a contextual message highlighting the importance of online safety.
 * - Fully static and styled with Mantine components and inline gradients.
 *
 * @returns Rendered introductory layout for the Parents section.
 */
export function IntroSection() {
  return (
    <Container size={1400} py={60}>
      <Stack gap={40}>
        {/* Hero Header */}
        <Box>
          <Badge
            size="xl"
            variant="light"
            color="blue"
            style={{
              padding: "12px 24px",
              fontSize: "16px",
              marginBottom: "24px",
            }}
          >
            For Parents of Children Aged 7-11
          </Badge>

          <Title
            order={1}
            style={{
              fontSize: "clamp(36px, 5vw, 52px)",
              fontWeight: 800,
              color: "#1e293b",
              lineHeight: 1.2,
              maxWidth: "900px",
              marginBottom: "24px",
            }}
          >
            Understanding Your Child's Digital World
          </Title>

          <Text
            size="xl"
            style={{
              color: "#64748b",
              lineHeight: 1.7,
              maxWidth: "800px",
              fontSize: "20px",
            }}
          >
            See how your family's technology use compares to national Australian
            trends and discover why online safety education matters for your
            children.
          </Text>
        </Box>

        {/* Quick Stats Overview */}
        <SimpleGrid cols={{ base: 1, sm: 2, lg: 4 }} spacing="xl">
          <Paper
            shadow="lg"
            p={32}
            radius="xl"
            style={{
              background: "linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%)",
              border: "2px solid #3b82f6",
              textAlign: "center",
            }}
          >
            <ThemeIcon
              size={56}
              radius="xl"
              color="blue"
              variant="light"
              mb={16}
              mx="auto"
            >
              <Text size="28px">🌐</Text>
            </ThemeIcon>
            <Text size="48px" fw={900} c="blue.9" mb={4}>
              87%
            </Text>
            <Text size="md" c="blue.8" fw={600} style={{ lineHeight: 1.5 }}>
              Australian homes with internet (2017)
            </Text>
          </Paper>

          <Paper
            shadow="lg"
            p={32}
            radius="xl"
            style={{
              background: "linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)",
              border: "2px solid #10b981",
              textAlign: "center",
            }}
          >
            <ThemeIcon
              size={56}
              radius="xl"
              color="green"
              variant="light"
              mb={16}
              mx="auto"
            >
              <Text size="28px">📱</Text>
            </ThemeIcon>
            <Text size="48px" fw={900} c="green.9" mb={4}>
              46%
            </Text>
            <Text size="md" c="green.8" fw={600} style={{ lineHeight: 1.5 }}>
              Children with mobile access (2020)
            </Text>
          </Paper>

          <Paper
            shadow="lg"
            p={32}
            radius="xl"
            style={{
              background: "linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)",
              border: "2px solid #f59e0b",
              textAlign: "center",
            }}
          >
            <ThemeIcon
              size={56}
              radius="xl"
              color="orange"
              variant="light"
              mb={16}
              mx="auto"
            >
              <Text size="28px">🎮</Text>
            </ThemeIcon>
            <Text size="48px" fw={900} c="orange.9" mb={4}>
              67%
            </Text>
            <Text size="md" c="orange.8" fw={600} style={{ lineHeight: 1.5 }}>
              Use phones for games (ages 6-9)
            </Text>
          </Paper>

          <Paper
            shadow="lg"
            p={32}
            radius="xl"
            style={{
              background: "linear-gradient(135deg, #ede9fe 0%, #ddd6fe 100%)",
              border: "2px solid #8b5cf6",
              textAlign: "center",
            }}
          >
            <ThemeIcon
              size={56}
              radius="xl"
              color="violet"
              variant="light"
              mb={16}
              mx="auto"
            >
              <Text size="28px">📈</Text>
            </ThemeIcon>
            <Text size="48px" fw={900} c="violet.9" mb={4}>
              +1%
            </Text>
            <Text size="md" c="violet.8" fw={600} style={{ lineHeight: 1.5 }}>
              Growth in access yearly
            </Text>
          </Paper>
        </SimpleGrid>

        {/* Context Message */}
        <Paper
          shadow="xl"
          p={40}
          radius="xl"
          style={{
            background: "linear-gradient(120deg, #f0f9ff 0%, #e0f2fe 100%)",
            border: "3px solid #0ea5e9",
          }}
        >
          <Group align="flex-start" gap={24}>
            <ThemeIcon size={64} radius="xl" color="cyan" variant="light">
              <Text size="32px">💡</Text>
            </ThemeIcon>
            <Box style={{ flex: 1 }}>
              <Text size="28px" fw={700} c="cyan.9" mb={16}>
                Why This Matters For Your Family
              </Text>
              <Text size="lg" c="cyan.9" style={{ lineHeight: 1.8 }}>
                Technology is now a fundamental part of childhood. Understanding
                these trends helps you have informed conversations about screen
                time, online safety, and digital literacy with your children.
                The data below shows how your family compares to national
                averages and highlights why teaching online safety skills is
                essential.
              </Text>
            </Box>
          </Group>
        </Paper>
      </Stack>
    </Container>
  );
}
