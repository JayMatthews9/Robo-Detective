/**
 * @fileoverview Dashboard page for Robo-Detective.
 *
 * @remarks
 * This client-rendered page serves as the central hub for the parent to see
 * progress, challenges, leaderboard, and skill visualization. It displays the
 * active player (from {@link ../context/ChildContext.useChild | ChildContext}),
 * fetches available challenges and recent sessions, and renders several
 * interactive sections including:
 *
 * - “Available Adventures” — challenge cards fetched from the backend.
 * - “Leaderboard” — top player rankings via {@link ../components/leaderBoard.LeaderBoard}.
 * - “Your Progress” — radar chart visualization of skill performance.
 *
 * The dashboard initializes or resets the session using `session-start` API.
 *
 * @see {@link ../components/ModuleGameCard.ModuleCard | ModuleCard}
 * @see {@link ../components/leaderBoard.LeaderBoard | LeaderBoard}
 * @see {@link ../components/skillRadarPlot.SkillsRadarChart | SkillsRadarChart}
 */

"use client";

import { SideBar } from "../components/sideMenu";
import {
  Stack,
  Container,
  Group,
  Text,
  Button,
  Title,
  Paper,
  Badge,
  Box,
  ThemeIcon,
  SimpleGrid,
} from "@mantine/core";
import ModuleCard from "../components/ModuleGameCard";
import { LeaderBoard } from "../components/leaderBoard";
import { useEffect, useState } from "react";
import { useChild } from "../context/ChildContext";
import { Jua } from "next/font/google";
import styles from "../css/DashBoard.module.css";
import { SkillsRadarChart } from "../components/skillRadarPlot";

const jua = Jua({ subsets: ["latin"], weight: "400" });

type LatestChallenge = {
  challenge_id: number;
  module_code: string;
  title: string;
  description: string;
  difficulty: string;
  display_order: number;
};

/**
 * Dashboard page component.
 *
 * @remarks
 * - Loads the current child session from {@link useChild}.
 * - If no session exists, initializes one by calling `GET /api/session-start`.
 * - Fetches recent challenges from `GET /api/latestChallenges`.
 * - Displays player info, challenge cards, leaderboard, and progress chart.
 *
 * @returns The rendered Learning Dashboard page.
 */
export default function DashBoard() {
  const { childId, displayName, setChild, resetChild } = useChild();
  const [challenges, setChallenges] = useState<LatestChallenge[]>([]);

  useEffect(() => {
    if (!childId) {
      fetch("http://localhost:8080/api/session-start")
        .then((res) => res.json())
        .then((data) => setChild(data.child_id, data.display_name))
        .catch((err) => console.error("Failed to start session:", err));
    }
  }, [childId, setChild]);

  useEffect(() => {
    fetch("http://localhost:8080/api/latestChallenges")
      .then((res) => res.json())
      .then((data) => setChallenges(data))
      .catch((err) => console.error("Failed to fetch challenges:", err));
  }, []);

  /**
   * Resets the active child session and re-initializes it with a new child.
   */
  const handleResetChild = () => {
    resetChild();
    fetch("http://localhost:8080/api/session-start")
      .then((res) => res.json())
      .then((data) => setChild(data.child_id, data.display_name))
      .catch((err) => console.error("Failed to reset session:", err));
  };

  return (
    <div style={{ display: "flex", flex: 1 }}>
      <SideBar />
      <main style={{ flex: 1, minWidth: 0 }}>
        <Container size={1400} py={30}>
          <Paper
            shadow="xl"
            p={48}
            radius="xl"
            style={{
              background: "linear-gradient(120deg, #8b5cf6 0%, #6366f1 100%)",
              border: "3px solid #7c3aed",
            }}
          >
            <Stack gap={20} align="center">
              <Badge
                size="xl"
                variant="white"
                style={{
                  padding: "12px 24px",
                  fontSize: "16px",
                  fontWeight: 600,
                  color: "#7c3aed",
                }}
              >
                Learning Dashboard
              </Badge>

              <Title
                className={jua.className}
                style={{
                  fontSize: "clamp(42px, 6vw, 56px)",
                  fontWeight: 800,
                  color: "white",
                  textAlign: "center",
                  lineHeight: 1.2,
                  maxWidth: "900px",
                }}
              >
                Your Safety Adventure
              </Title>

              <Text
                size="xl"
                c="white"
                ta="center"
                fw={500}
                style={{
                  maxWidth: 800,
                  lineHeight: 1.7,
                  fontSize: "20px",
                  opacity: 0.95,
                }}
              >
                Practice online safety skills through fun challenges and track
                your progress
              </Text>
            </Stack>
          </Paper>
        </Container>

        {childId && (
          <Container size={1400} mb={40}>
            <Paper
              shadow="sm"
              p={24}
              radius="lg"
              style={{
                background: "#f8fafc",
                border: "1px solid #e2e8f0",
              }}
            >
              <Group justify="space-between" align="center">
                <Group gap={16}>
                  <ThemeIcon
                    size={48}
                    radius="xl"
                    color="violet"
                    variant="light"
                  >
                    <Text size="24px">👤</Text>
                  </ThemeIcon>
                  <Box>
                    <Text size="sm" c="gray.6" fw={500}>
                      Currently Playing
                    </Text>
                    <Text size="lg" fw={700} c="gray.9">
                      {displayName} (Player #{childId})
                    </Text>
                  </Box>
                </Group>
                <Button
                  variant="outline"
                  color="violet"
                  size="sm"
                  onClick={handleResetChild}
                  styles={{
                    root: {
                      "&:hover": {
                        backgroundColor: "var(--mantine-color-violet-6)",
                        color: "white",
                        borderColor: "var(--mantine-color-violet-6)",
                      },
                    },
                  }}
                >
                  Switch Player
                </Button>
              </Group>
            </Paper>
          </Container>
        )}

        <Container size={1400} mb={80}>
          <Paper
            shadow="xl"
            p={48}
            radius="xl"
            style={{
              background: "linear-gradient(135deg, #fefce8 0%, #fef3c7 20000%)",
              border: "3px solid #eab308",
            }}
          >
            <SimpleGrid cols={{ base: 1, lg: 2 }} spacing={40}>
              <Stack gap={24}>
                <Group gap={16} mb={8}>
                  <Badge
                    size="lg"
                    variant="light"
                    color="green"
                    style={{ fontSize: "14px", padding: "8px 16px" }}
                  >
                    Challenges
                  </Badge>
                </Group>
                <Text
                  size="32px"
                  fw={800}
                  c="gray.9"
                  style={{ lineHeight: 1.2 }}
                >
                  Available Adventures
                </Text>
                <Text size="md" c="gray.6" mb={16}>
                  Pick a challenge to start learning about online safety
                </Text>

                <Stack gap={20}>
                  {challenges.length === 0 ? (
                    <Paper
                      shadow="md"
                      p={60}
                      radius="xl"
                      style={{
                        background:
                          "linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%)",
                        textAlign: "center",
                        border: "2px dashed #cbd5e1",
                      }}
                    >
                      <Stack align="center" gap={20}>
                        <Box
                          className={styles.pulseAnimation}
                          style={{
                            width: 80,
                            height: 80,
                            borderRadius: "50%",
                            background:
                              "linear-gradient(135deg, #8b5cf6 0%, #6366f1 100%)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <Text size="40px">🎮</Text>
                        </Box>
                        <Stack gap={8} align="center">
                          <Text size="xl" fw={700} c="gray.8">
                            Loading Adventures...
                          </Text>
                          <Text size="sm" c="gray.6">
                            Getting the latest challenges ready for you
                          </Text>
                        </Stack>
                      </Stack>
                    </Paper>
                  ) : (
                    challenges.map((ch, index) => {
                      const cleanedTitle = ch.module_code
                        .replace(/^M-/, "")
                        .replace(/[_-]/g, " ")
                        .replace(/\b\w/g, (c) => c.toUpperCase());

                      const cleanedDescription = ch.description
                        .replace(/^M-/, "")
                        .replace(/[_-]/g, " ")
                        .replace(/\b\w/g, (c) => c.toUpperCase());

                      return (
                        <Box
                          key={ch.challenge_id}
                          className={styles.slideInAnimation}
                          style={{
                            animationDelay: `${index * 0.1}s`,
                          }}
                        >
                          <ModuleCard
                            title={cleanedTitle}
                            description={cleanedDescription}
                            badge={
                              ch.difficulty.charAt(0).toUpperCase() +
                              ch.difficulty.slice(1)
                            }
                            link={`/challenges/${ch.module_code}`}
                          />
                        </Box>
                      );
                    })
                  )}
                </Stack>
              </Stack>

              <Stack gap={24}>
                <Group gap={16} mb={8}>
                  <Badge
                    size="lg"
                    variant="light"
                    color="orange"
                    style={{ fontSize: "14px", padding: "8px 16px" }}
                  >
                    Leaderboard
                  </Badge>
                </Group>
                <Text
                  size="32px"
                  fw={800}
                  c="gray.9"
                  style={{ lineHeight: 1.2 }}
                >
                  Top Players
                </Text>
                <Text size="md" c="gray.6" mb={16}>
                  See how you compare to other learners
                </Text>

                <LeaderBoard />

                {childId && (
                  <Paper
                    shadow="md"
                    p={28}
                    radius="xl"
                    style={{
                      background: "#F0FDF4",
                      border: "3px solid #10B981",
                    }}
                  >
                    <Group gap={16}>
                      <ThemeIcon
                        size={48}
                        radius="xl"
                        color="orange"
                        variant="light"
                      >
                        <Text size="24px">⭐</Text>
                      </ThemeIcon>
                      <Box style={{ flex: 1 }}>
                        <Text size="lg" fw={700} c="orange.9" mb={4}>
                          Keep Learning!
                        </Text>
                        <Text
                          size="sm"
                          c="orange.9"
                          style={{ lineHeight: 1.6 }}
                        >
                          Complete more challenges to improve your rank and
                          online safety skills
                        </Text>
                      </Box>
                    </Group>
                  </Paper>
                )}
              </Stack>
            </SimpleGrid>
          </Paper>

          {/* Skills Radar Chart - Full Width Below */}
          <Box mt={40}>
            <Group gap={16} mb={24}>
              <Badge
                size="lg"
                variant="light"
                color="blue"
                style={{ fontSize: "14px", padding: "8px 16px" }}
              >
                Your Progress
              </Badge>
            </Group>
            <SkillsRadarChart childId={childId} />
          </Box>
        </Container>
      </main>
    </div>
  );
}
