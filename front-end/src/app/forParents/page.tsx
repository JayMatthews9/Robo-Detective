/**
 * @fileoverview For Parents page for Robo-Detective.
 *
 * @remarks
 * This page is a hub for Parents to learn about technology, its rising
 * prevelance in Australia, and contextualises their children's environment.
 * It features statistics displayed on cards, headsup tips, and references,
 * sorted into collapsable sections:
 *
 * - Everything about AI
 * - Online Safety and Your Kids
 * - What Parents Can Do
 * - References
 *
 * Data is rendered from client-side, and is data is taken from the sources
 * listed to the user.
 */

"use client";

import {
  Container,
  Box,
  Title,
  Text,
  Button,
  Paper,
  Stack,
  Group,
  ThemeIcon,
  Badge,
  Accordion,
  SimpleGrid,
  Card,
  Divider,
} from "@mantine/core";
import { SideBar } from "../components/sideMenu";
import { Jua } from "next/font/google";
import Link from "next/link";
import {
  IconRobot,
  IconShieldCheck,
  IconBulb,
  IconChartBar,
  IconHome,
  IconExternalLink,
  IconAlertTriangle,
  IconSparkles,
  IconBook,
  IconDeviceMobile,
  IconCheckbox,
} from "@tabler/icons-react";
import { useMediaQuery } from "@mantine/hooks";

const jua = Jua({ subsets: ["latin"], weight: "400", display: "swap" });

/**
 * For Parents page component.
 *
 * @remarks
 * Mantine UI components are primarily used for styling, including:
 * - Card
 * - Text
 * - Stack
 * - Group
 * - Simplegrid
 * - Accordion
 *
 * @returns The rendered Parents page.
 */
export default function ForParents() {
  const mobile = useMediaQuery("(max-width: 768px)");

  return (
    <div style={{ display: "flex", flex: 1, backgroundColor: "#F8FAFC" }}>
      <SideBar />
      <Container
        size="lg"
        py={mobile ? "xl" : 60}
        px={mobile ? "md" : "xl"}
        style={{ flex: 1 }}
      >
        {/* Hero Section */}
        <Paper
          p={mobile ? "xl" : 40}
          radius="xl"
          style={{
            background: "linear-gradient(135deg, #3B82F6 0%, #8B5CF6 100%)",
            marginBottom: mobile ? "2rem" : "3rem",
            border: "none",
            boxShadow: "0 8px 32px rgba(59, 130, 246, 0.3)",
          }}
        >
          <Stack gap="lg" align="center">
            <Group gap="md">
              <IconShieldCheck
                size={mobile ? 48 : 64}
                color="white"
                stroke={2}
              />
              <Title
                order={1}
                className={jua.className}
                c="white"
                style={{ fontSize: mobile ? "2rem" : "2.8rem" }}
              >
                Information for Parents
              </Title>
            </Group>

            <Text
              size={mobile ? "lg" : "xl"}
              c="white"
              ta="center"
              maw={800}
              style={{ lineHeight: 1.6, opacity: 0.95 }}
            >
              Understanding AI and keeping your children safe online doesn't
              have to be complicated. Here's everything you need to know in
              under 5 minutes. 🛡️
            </Text>

            {/* Quick Stats Cards */}
            <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="lg" mt="md" w="100%">
              <Card
                p="lg"
                radius="lg"
                style={{
                  backgroundColor: "rgba(255, 255, 255, 0.15)",
                  backdropFilter: "blur(10px)",
                  border: "1px solid rgba(255, 255, 255, 0.2)",
                }}
              >
                <Stack gap="xs" align="center">
                  <Text size="3xl" fw={700} c="white">
                    78%
                  </Text>
                  <Text size="sm" c="white" ta="center">
                    of Australians worry about AI's negative impacts
                  </Text>
                </Stack>
              </Card>

              <Card
                p="lg"
                radius="lg"
                style={{
                  backgroundColor: "rgba(255, 255, 255, 0.15)",
                  backdropFilter: "blur(10px)",
                  border: "1px solid rgba(255, 255, 255, 0.2)",
                }}
              >
                <Stack gap="xs" align="center">
                  <Text size="3xl" fw={700} c="white">
                    3 in 4
                  </Text>
                  <Text size="sm" c="white" ta="center">
                    kids aged 10-15 have seen harmful content online
                  </Text>
                </Stack>
              </Card>

              <Card
                p="lg"
                radius="lg"
                style={{
                  backgroundColor: "rgba(255, 255, 255, 0.15)",
                  backdropFilter: "blur(10px)",
                  border: "1px solid rgba(255, 255, 255, 0.2)",
                }}
              >
                <Stack gap="xs" align="center">
                  <Text size="3xl" fw={700} c="white">
                    46%
                  </Text>
                  <Text size="sm" c="white" ta="center">
                    of children aged 6-13 use mobile phones
                  </Text>
                </Stack>
              </Card>
            </SimpleGrid>
          </Stack>
        </Paper>

        {/* Main Content Accordion */}
        <Accordion
          variant="separated"
          radius="xl"
          defaultValue="ai-basics"
          styles={{
            item: {
              backgroundColor: "white",
              border: "2px solid #E0F2FE",
              marginBottom: "1rem",
              boxShadow: "0 2px 8px rgba(0, 0, 0, 0.05)",
              transition: "all 0.2s ease",
            },
            control: {
              padding: mobile ? "1.5rem" : "2rem",
              fontSize: mobile ? "1.2rem" : "1.5rem",
              fontWeight: 600,
            },
            content: {
              padding: mobile ? "1.5rem" : "2rem",
              paddingTop: "1rem",
            },
            label: {
              color: "#1E293B",
            },
          }}
        >
          {/* Section 1: AI Basics */}
          <Accordion.Item value="ai-basics">
            <Accordion.Control
              icon={
                <ThemeIcon
                  size={mobile ? 40 : 48}
                  radius="md"
                  variant="light"
                  color="blue"
                >
                  <IconRobot size={mobile ? 24 : 28} />
                </ThemeIcon>
              }
            >
              <span className={jua.className}>🤖 Everything About AI</span>
            </Accordion.Control>
            <Accordion.Panel>
              <Stack gap="lg">
                <Text
                  size={mobile ? "md" : "lg"}
                  c="#475569"
                  style={{ lineHeight: 1.7 }}
                >
                  You've most likely heard of <strong>ChatGPT</strong> and{" "}
                  <strong>Copilot</strong> examples of what's known as{" "}
                  <Badge
                    size="lg"
                    variant="light"
                    color="blue"
                    component="span"
                  >
                    Generative AI
                  </Badge>
                  . These are applications that predict the next word to
                  display, making them seem like intelligent chatbots. 💬
                </Text>

                <Paper
                  p="lg"
                  radius="lg"
                  style={{
                    backgroundColor: "#F0F9FF",
                    border: "1px solid #BAE6FD",
                  }}
                >
                  <Text size="md" fw={600} c="#0369A1" mb="xs">
                    How AI is Trained:
                  </Text>
                  <Text size="md" c="#475569" style={{ lineHeight: 1.6 }}>
                    AI learns by consuming massive amounts of content: online
                    conversations, essays, books, images, videos... you name it!
                    Algorithms help it improve based on feedback, making it
                    adaptable to almost any task.
                  </Text>
                </Paper>

                <Box>
                  <Text size="lg" fw={600} c="#1E293B" mb="md">
                    What AI Can Create:
                  </Text>
                  <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md">
                    <Paper
                      p="md"
                      radius="lg"
                      style={{
                        backgroundColor: "#FFF",
                        border: "1px solid #E0F2FE",
                      }}
                    >
                      <Group gap="sm">
                        <IconCheckbox size={20} color="#10B981" />
                        <Text size="md" c="#475569">
                          Convincing conversations
                        </Text>
                      </Group>
                    </Paper>
                    <Paper
                      p="md"
                      radius="lg"
                      style={{
                        backgroundColor: "#FFF",
                        border: "1px solid #E0F2FE",
                      }}
                    >
                      <Group gap="sm">
                        <IconCheckbox size={20} color="#10B981" />
                        <Text size="md" c="#475569">
                          Natural language messages
                        </Text>
                      </Group>
                    </Paper>
                    <Paper
                      p="md"
                      radius="lg"
                      style={{
                        backgroundColor: "#FFF",
                        border: "1px solid #E0F2FE",
                      }}
                    >
                      <Group gap="sm">
                        <IconCheckbox size={20} color="#10B981" />
                        <Text size="md" c="#475569">
                          Realistic fake images
                        </Text>
                      </Group>
                    </Paper>
                    <Paper
                      p="md"
                      radius="lg"
                      style={{
                        backgroundColor: "#FFF",
                        border: "1px solid #E0F2FE",
                      }}
                    >
                      <Group gap="sm">
                        <IconCheckbox size={20} color="#10B981" />
                        <Text size="md" c="#475569">
                          Deepfake videos
                        </Text>
                      </Group>
                    </Paper>
                    <Paper
                      p="md"
                      radius="lg"
                      style={{
                        backgroundColor: "#FFF",
                        border: "1px solid #E0F2FE",
                      }}
                    >
                      <Group gap="sm">
                        <IconCheckbox size={20} color="#10B981" />
                        <Text size="md" c="#475569">
                          Scripts for online spam
                        </Text>
                      </Group>
                    </Paper>
                    <Paper
                      p="md"
                      radius="lg"
                      style={{
                        backgroundColor: "#FFF",
                        border: "1px solid #E0F2FE",
                      }}
                    >
                      <Group gap="sm">
                        <IconCheckbox size={20} color="#10B981" />
                        <Text size="md" c="#475569">
                          Advice for everyday tasks
                        </Text>
                      </Group>
                    </Paper>
                  </SimpleGrid>
                </Box>

                <Paper
                  p="lg"
                  radius="lg"
                  style={{
                    backgroundColor: "#FEF3C7",
                    border: "2px solid #FCD34D",
                    boxShadow: "0 2px 8px rgba(252, 211, 77, 0.2)",
                  }}
                >
                  <Group gap="sm" mb="xs">
                    <IconAlertTriangle size={24} color="#D97706" />
                    <Text size="lg" fw={700} c="#92400E">
                      The Challenge:
                    </Text>
                  </Group>
                  <Text size="md" c="#78350F" style={{ lineHeight: 1.6 }}>
                    Unfortunately, AI can be used as both a positive and
                    negative force. A 2025 study found that 78% of Australians
                    who use AI regularly are concerned about its negative
                    impacts. If you're in this group, you're not alone! 🤝
                  </Text>
                </Paper>
              </Stack>
            </Accordion.Panel>
          </Accordion.Item>

          {/* Section 2: Online Safety */}
          <Accordion.Item value="online-safety">
            <Accordion.Control
              icon={
                <ThemeIcon
                  size={mobile ? 40 : 48}
                  radius="md"
                  variant="light"
                  color="red"
                >
                  <IconAlertTriangle size={mobile ? 24 : 28} />
                </ThemeIcon>
              }
            >
              <span className={jua.className}>
                🛡️ Online Safety and Your Kids
              </span>
            </Accordion.Control>
            <Accordion.Panel>
              <Stack gap="lg">
                <Paper
                  p="xl"
                  radius="lg"
                  style={{
                    background:
                      "linear-gradient(135deg, #FEE2E2 0%, #FECACA 100%)",
                    border: "2px solid #FCA5A5",
                  }}
                >
                  <Stack gap="md" align="center">
                    <IconDeviceMobile size={48} color="#DC2626" />
                    <Title
                      order={3}
                      c="#991B1B"
                      ta="center"
                      className={jua.className}
                    >
                      The Reality Today
                    </Title>
                    <Text
                      size="lg"
                      c="#7F1D1D"
                      ta="center"
                      maw={600}
                      style={{ lineHeight: 1.6 }}
                    >
                      Children are more exposed to internet threats the moment
                      they start exploring online. One of the primary forms of
                      this is <strong>misinformation</strong>, often spread by
                      AI.
                    </Text>
                  </Stack>
                </Paper>

                <Box>
                  <Text size="lg" fw={600} c="#1E293B" mb="md">
                    📊 Key Statistics:
                  </Text>
                  <Stack gap="md">
                    <Paper
                      p="lg"
                      radius="lg"
                      style={{
                        backgroundColor: "#DBEAFE",
                        border: "1px solid #93C5FD",
                      }}
                    >
                      <Text size="md" fw={600} c="#1E40AF" mb="xs">
                        Mobile Phone Usage (2020)
                      </Text>
                      <Text size="md" c="#1E3A8A">
                        • 46% of children aged 6-13 had used a mobile phone
                        <br />• 33% of children owned their own device
                      </Text>
                    </Paper>

                    <Paper
                      p="lg"
                      radius="lg"
                      style={{
                        backgroundColor: "#FEE2E2",
                        border: "1px solid #FCA5A5",
                      }}
                    >
                      <Text size="md" fw={600} c="#991B1B" mb="xs">
                        Harmful Content Exposure
                      </Text>
                      <Text size="md" c="#7F1D1D">
                        • About 3 in 4 kids (10-15 years) have seen harmful
                        content online
                        <br />• Based on survey of 3,454 Australian children
                      </Text>
                    </Paper>
                  </Stack>
                </Box>

                <Paper
                  p="xl"
                  radius="lg"
                  style={{
                    backgroundColor: "#ECFDF5",
                    border: "2px solid #6EE7B7",
                    boxShadow: "0 4px 12px rgba(16, 185, 129, 0.1)",
                  }}
                >
                  <Stack gap="md">
                    <Group gap="sm">
                      <IconBook size={28} color="#059669" />
                      <Text size="lg" fw={700} c="#065F46">
                        What Schools Are Doing:
                      </Text>
                    </Group>
                    <Text size="md" c="#064E3B" style={{ lineHeight: 1.7 }}>
                      The Australian Department of Education has published a
                      framework to manage privacy, security, and ethical
                      problems that come with AI. Robo Detective aims to support
                      these initiatives by giving kids practical tools to spot
                      AI-generated content online. ✨
                    </Text>
                    <Paper
                      p="lg"
                      radius="md"
                      style={{
                        backgroundColor: "white",
                        border: "1px solid #A7F3D0",
                        fontStyle: "italic",
                      }}
                    >
                      <Text size="lg" fw={600} c="#059669" ta="center">
                        "Responding to the risks arising from generative AI
                        technologies is a national education priority."
                      </Text>
                      <Text size="sm" c="#047857" ta="right" mt="xs">
                        — Australian Department of Education, 2023
                      </Text>
                    </Paper>
                  </Stack>
                </Paper>

                <Group justify="center" mt="md">
                  <Button
                    component={Link}
                    href="/analytics"
                    size={mobile ? "md" : "lg"}
                    radius="xl"
                    leftSection={<IconChartBar size={20} />}
                    style={{
                      background:
                        "linear-gradient(135deg, #3B82F6 0%, #2563EB 100%)",
                      boxShadow: "0 4px 12px rgba(59, 130, 246, 0.3)",
                    }}
                  >
                    Explore More Statistics
                  </Button>
                </Group>
              </Stack>
            </Accordion.Panel>
          </Accordion.Item>

          {/* Section 3: What Parents Can Do */}
          <Accordion.Item value="parent-action">
            <Accordion.Control
              icon={
                <ThemeIcon
                  size={mobile ? 40 : 48}
                  radius="md"
                  variant="light"
                  color="green"
                >
                  <IconBulb size={mobile ? 24 : 28} />
                </ThemeIcon>
              }
            >
              <span className={jua.className}>💡 What Parents Can Do</span>
            </Accordion.Control>
            <Accordion.Panel>
              <Stack gap="lg">
                <Paper
                  p="xl"
                  radius="lg"
                  style={{
                    background:
                      "linear-gradient(135deg, #D1FAE5 0%, #A7F3D0 100%)",
                    border: "2px solid #6EE7B7",
                  }}
                >
                  <Stack gap="md" align="center">
                    <IconSparkles size={48} color="#059669" />
                    <Title
                      order={3}
                      c="#065F46"
                      ta="center"
                      className={jua.className}
                    >
                      The Good News! 🎉
                    </Title>
                    <Text
                      size="lg"
                      c="#064E3B"
                      ta="center"
                      maw={700}
                      style={{ lineHeight: 1.6 }}
                    >
                      With basic literacy and awareness, kids can learn to
                      safeguard themselves from being fooled by misleading
                      content online. It's all about practice and caution!
                    </Text>
                  </Stack>
                </Paper>

                <Box>
                  <Text size="lg" fw={600} c="#1E293B" mb="md">
                    🎮 How Robo Detective Helps:
                  </Text>
                  <Stack gap="sm">
                    <Paper
                      p="md"
                      radius="lg"
                      style={{
                        backgroundColor: "#F0F9FF",
                        border: "1px solid #BAE6FD",
                      }}
                    >
                      <Text size="md" c="#0369A1">
                        ✓ Interactive lessons that teach AI detection through
                        gameplay
                      </Text>
                    </Paper>
                    <Paper
                      p="md"
                      radius="lg"
                      style={{
                        backgroundColor: "#F0F9FF",
                        border: "1px solid #BAE6FD",
                      }}
                    >
                      <Text size="md" c="#0369A1">
                        ✓ Practice-based learning that improves with repetition
                      </Text>
                    </Paper>
                    <Paper
                      p="md"
                      radius="lg"
                      style={{
                        backgroundColor: "#F0F9FF",
                        border: "1px solid #BAE6FD",
                      }}
                    >
                      <Text size="md" c="#0369A1">
                        ✓ Tips and guidance on spotting AI-generated text and
                        images
                      </Text>
                    </Paper>
                    <Paper
                      p="md"
                      radius="lg"
                      style={{
                        backgroundColor: "#F0F9FF",
                        border: "1px solid #BAE6FD",
                      }}
                    >
                      <Text size="md" c="#0369A1">
                        ✓ Building critical thinking skills for online safety
                      </Text>
                    </Paper>
                  </Stack>
                </Box>

                <Group justify="center" mt="md">
                  <Button
                    component={Link}
                    href="/dashBoard"
                    size={mobile ? "lg" : "xl"}
                    radius="xl"
                    leftSection={<IconHome size={24} />}
                    style={{
                      background:
                        "linear-gradient(135deg, #10B981 0%, #059669 100%)",
                      boxShadow: "0 4px 12px rgba(16, 185, 129, 0.3)",
                      fontSize: mobile ? "1rem" : "1.2rem",
                      height: mobile ? 56 : 64,
                      paddingLeft: mobile ? 24 : 32,
                      paddingRight: mobile ? 24 : 32,
                    }}
                  >
                    Start Learning Now
                  </Button>
                </Group>

                <Divider
                  my="xl"
                  label="Additional Resources"
                  labelPosition="center"
                />

                <Box>
                  <Text size="lg" fw={600} c="#1E293B" mb="md">
                    📚 Helpful External Resources:
                  </Text>
                  <Stack gap="md">
                    <Paper
                      p="lg"
                      radius="lg"
                      style={{
                        backgroundColor: "white",
                        border: "2px solid #E0F2FE",
                        transition: "all 0.2s ease",
                        cursor: "pointer",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = "#3B82F6";
                        e.currentTarget.style.boxShadow =
                          "0 4px 12px rgba(59, 130, 246, 0.15)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = "#E0F2FE";
                        e.currentTarget.style.boxShadow = "none";
                      }}
                      component="a"
                      href="https://www.childsafe.org.au/help-for-families/e-safety-online/"
                      target="_blank"
                    >
                      <Stack gap="sm">
                        <Group justify="space-between">
                          <Text size="lg" fw={700} c="#1E293B">
                            ChildSafe.org
                          </Text>
                          <IconExternalLink size={20} color="#3B82F6" />
                        </Group>
                        <Text
                          size="sm"
                          c="#64748B"
                          style={{ textDecoration: "none" }}
                        >
                          childsafe.org.au/help-for-families/e-safety-online
                        </Text>
                        <Group gap="xs" mt="xs">
                          <Badge variant="light" color="blue">
                            Report online harm
                          </Badge>
                          <Badge variant="light" color="blue">
                            Training resources
                          </Badge>
                          <Badge variant="light" color="blue">
                            Family support
                          </Badge>
                        </Group>
                      </Stack>
                    </Paper>

                    <Paper
                      p="lg"
                      radius="lg"
                      style={{
                        backgroundColor: "white",
                        border: "2px solid #E0F2FE",
                        transition: "all 0.2s ease",
                        cursor: "pointer",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = "#3B82F6";
                        e.currentTarget.style.boxShadow =
                          "0 4px 12px rgba(59, 130, 246, 0.15)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = "#E0F2FE";
                        e.currentTarget.style.boxShadow = "none";
                      }}
                      component="a"
                      href="https://www.esafety.gov.au/"
                      target="_blank"
                    >
                      <Stack gap="sm">
                        <Group justify="space-between">
                          <Text size="lg" fw={700} c="#1E293B">
                            eSafety Commissioner
                          </Text>
                          <IconExternalLink size={20} color="#3B82F6" />
                        </Group>
                        <Text
                          size="sm"
                          c="#64748B"
                          style={{ textDecoration: "none" }}
                        >
                          esafety.gov.au
                        </Text>
                        <Group gap="xs" mt="xs">
                          <Badge variant="light" color="green">
                            Official AU Government
                          </Badge>
                          <Badge variant="light" color="green">
                            Latest apps info
                          </Badge>
                        </Group>
                      </Stack>
                    </Paper>
                  </Stack>
                </Box>
              </Stack>
            </Accordion.Panel>
          </Accordion.Item>

          {/* Section 4: References */}
          <Accordion.Item value="references">
            <Accordion.Control
              icon={
                <ThemeIcon
                  size={mobile ? 40 : 48}
                  radius="md"
                  variant="light"
                  color="gray"
                >
                  <IconBook size={mobile ? 24 : 28} />
                </ThemeIcon>
              }
            >
              <span className={jua.className}>📖 References</span>
            </Accordion.Control>
            <Accordion.Panel>
              <Stack gap="md">
                <Paper
                  p="md"
                  radius="md"
                  component="a"
                  href="https://www.acma.gov.au/publications/2020-12/report/kids-and-mobiles-how-australian-children-are-using-mobile-phones"
                  target="_blank"
                  style={{
                    backgroundColor: "white",
                    border: "2px solid #E0F2FE",
                    transition: "all 0.2s ease",
                    cursor: "pointer",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "#3B82F6";
                    e.currentTarget.style.boxShadow =
                      "0 4px 12px rgba(59, 130, 246, 0.15)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "#E0F2FE";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  <Text size="sm" c="#475569" style={{ lineHeight: 1.8 }}>
                    <strong>ACMA.</strong> (2020). Kids and mobiles: how
                    Australian children are using mobile phones. ACMA.gov.au.
                  </Text>
                </Paper>

                <Paper
                  p="md"
                  radius="md"
                  style={{
                    backgroundColor: "white",
                    border: "2px solid #E0F2FE",
                    transition: "all 0.2s ease",
                    cursor: "pointer",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "#3B82F6";
                    e.currentTarget.style.boxShadow =
                      "0 4px 12px rgba(59, 130, 246, 0.15)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "#E0F2FE";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                  component="a"
                  href="https://www.education.gov.au/schooling/resources/australian-framework-generative-artificial-intelligence-ai-schools"
                  target="_blank"
                >
                  <Text size="sm" c="#475569" style={{ lineHeight: 1.8 }}>
                    <strong>Department of Education.</strong> (2023). Australian
                    Framework for Generative Artificial Intelligence in Schools.
                  </Text>
                </Paper>

                <Paper
                  p="md"
                  radius="md"
                  style={{
                    backgroundColor: "white",
                    border: "2px solid #E0F2FE",
                    transition: "all 0.2s ease",
                    cursor: "pointer",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "#3B82F6";
                    e.currentTarget.style.boxShadow =
                      "0 4px 12px rgba(59, 130, 246, 0.15)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "#E0F2FE";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                  component="a"
                  href="https://www.esafety.gov.au/research/the-online-experiences-of-children-in-australia"
                  target="_blank"
                >
                  <Text size="sm" c="#475569" style={{ lineHeight: 1.8 }}>
                    <strong>eSafety Commissioner.</strong> (2025). The online
                    experiences of children in Australia.
                  </Text>
                </Paper>

                <Paper
                  p="md"
                  radius="md"
                  style={{
                    backgroundColor: "white",
                    border: "2px solid #E0F2FE",
                    transition: "all 0.2s ease",
                    cursor: "pointer",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "#3B82F6";
                    e.currentTarget.style.boxShadow =
                      "0 4px 12px rgba(59, 130, 246, 0.15)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "#E0F2FE";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                  component="a"
                  href="https://kpmg.com/au/en/media/media-releases/2025/04/global-study-reveals-australia-lags-in-trust-of-ai-despite-growing-use.html"
                  target="_blank"
                >
                  <Text size="sm" c="#475569" style={{ lineHeight: 1.8 }}>
                    <strong>KPMG.</strong> (2025, April 29). Global study
                    reveals Australia lags in trust of AI despite growing use.
                  </Text>
                </Paper>
              </Stack>
            </Accordion.Panel>
          </Accordion.Item>
        </Accordion>
      </Container>
    </div>
  );
}
