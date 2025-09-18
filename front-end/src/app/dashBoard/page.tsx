"use client";

import classes from "../css/HeroTitle.module.css";
import { SideBar } from "../components/sideMenu";
import {
  Stack,
  Container,
  Grid,
  Group,
  Text,
  SimpleGrid,
  Divider,
  Button,
} from "@mantine/core";
import { StatsCarousel } from "../components/statsCarousel";
import { LeaderBoard } from "../components/leaderBoard";
import ModuleCard from "../components/ModuleGameCard";
import { useEffect, useState } from "react";
import { useChild } from "../context/ChildContext";

type LatestChallenge = {
  challenge_id: number;
  module_code: string;
  title: string;
  description: string;
  difficulty: string;
  display_order: number;
};

export default function DashBoard() {
  const { childId, displayName, setChild, resetChild } = useChild();
  const [challenges, setChallenges] = useState<LatestChallenge[]>([]);

  // Fetch child session once per tab
  useEffect(() => {
    if (!childId) {
      fetch("http://localhost:8080/api/session-start")
        .then((res) => res.json())
        .then((data) => setChild(data.child_id, data.display_name))
        .catch((err) => console.error("Failed to start session:", err));
    }
  }, [childId, setChild]);

  // Fetch latest challenges
  useEffect(() => {
    fetch("http://localhost:8080/api/latestChallenges")
      .then((res) => res.json())
      .then((data) => setChallenges(data))
      .catch((err) => console.error("Failed to fetch challenges:", err));
  }, []);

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
      <main style={{ flex: 1 }}>
        <div className={classes.wrapper}>
          <Container size={1400} className={classes.inner}>
            <h1 className={classes.title}>
              Welcome to the{" "}
              <Text
                component="span"
                variant="gradient"
                gradient={{ from: "green", to: "blue" }}
                inherit
              >
                Dash Board
              </Text>
            </h1>
            <Divider />
            <Text ta="justify" className={classes.description} c="dimmed">
              Arcade dashboard, your central hub for exploring interactive games
              designed to sharpen your skills in detecting AI-generated content,
              misinformation, and digital manipulation. Here, you can track your
              progress, access the latest games, and stay informed about the
              latest trends in media literacy. Dive in to learn, challenge
              yourself, and become more confident in navigating today’s complex
              digital landscape.
            </Text>

            {/* Display child session info and reset button */}
            {childId && (
              <div style={{ marginTop: 16 }}>
                <Text c="blue" mb="xs">
                  Session: {displayName} (ID: {childId})
                </Text>
                <Button size="sm" onClick={handleResetChild}>
                  Reset Child Session
                </Button>
              </div>
            )}
          </Container>

          <Container size={1300} my="md">
            <Group className={classes.controls}>
              <SimpleGrid
                cols={{ base: 1, sm: 2 }}
                spacing="xl"
                style={{ gap: "4rem" }}
              >
                <Stack bg="var(--mantine-color-body)" align="stretch" gap="md">
                  <h1>Latest Challenges</h1>
                  {challenges.map((ch) => {
                    // Clean and format title
                    const cleanedTitle = ch.module_code
                      .replace(/^M-/, "") // Remove "M-" prefix
                      .replace(/[_-]/g, " ") // Replace _ or - with space
                      .replace(/\b\w/g, (c) => c.toUpperCase()); // Capitalize each word

                    // Clean and format description
                    const cleanedDescription = ch.description
                      .replace(/^M-/, "") // Remove "M-" prefix if it appears in description
                      .replace(/[_-]/g, " ") // Replace _ or - with space
                      .replace(/\b\w/g, (c) => c.toUpperCase()); // Capitalize each word

                    return (
                      <ModuleCard
                        key={ch.challenge_id}
                        title={cleanedTitle}
                        description={cleanedDescription}
                        badge={
                          ch.difficulty.charAt(0).toUpperCase() +
                          ch.difficulty.slice(1)
                        } // Capitalize difficulty
                        link={`/challenges/${ch.module_code}`}
                      />
                    );
                  })}
                </Stack>

                <Grid gutter="md">
                  <Grid.Col>
                    <h1>Leader board</h1>
                    <LeaderBoard />
                  </Grid.Col>
                  <Grid.Col>
                    <h1>Stats (WIP)</h1>
                    <StatsCarousel />
                  </Grid.Col>
                </Grid>
              </SimpleGrid>
            </Group>
          </Container>
        </div>
      </main>
    </div>
  );
}
