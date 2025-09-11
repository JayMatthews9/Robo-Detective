"use client";

import classes from "../css/HeroTitle.module.css";
import { SideBar } from "../components/sideMenu";
import { Stack, Container, Grid, Group, Text, SimpleGrid, Divider } from "@mantine/core";

import { StatsCarousel } from "../components/statsCarousel";
import { LeaderBoard } from "../components/leaderBoard";
import ModuleCard from "../components/ModuleGameCard";
import { GameData } from "../mockData/data";

export default function DashBoard() {
  return (
    <>
      {/* Content area with sidebar and main side-by-side */}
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
              <Divider></Divider>
              <Text ta="justify" className={classes.description} c="dimmed">
                Arcade dashboard , your central hub for exploring interactive
                games designed to sharpen your skills in detecting AI-generated
                content, misinformation, and digital manipulation. Here, you can
                track your progress, access the latest games, and stay informed
                about the latest trends in media literacy. Dive in to learn,
                challenge yourself, and become more confident in navigating
                today’s complex digital landscape.
              </Text>
            </Container>
            <Container size={1300} my="md">
              <Group className={classes.controls}>
                <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="xl" style={{ gap: '4rem' }}>
                  <Stack
                    bg="var(--mantine-color-body)"
                    align="stretch"
                    gap="md"
                  ><h1>Latest Lessons</h1>
                    {GameData.map((mod, index) => (
                      <ModuleCard
                        key={index}
                        title={mod.title}
                        description={mod.description}
                        badge={mod.badge}
                        link={mod.link}
                        Icon={mod.Icon} // Pass the icon component
                      />
                    ))}
                  </Stack>
                  <Grid gutter="md">
                    <Grid.Col>
                      <h1>Leader board</h1>
                      <LeaderBoard />
                    </Grid.Col>
                    <Grid.Col>
                      <h1>Stats</h1>
                      <StatsCarousel />
                    </Grid.Col>
                  </Grid>
                </SimpleGrid>
              </Group>
            </Container>
          </div>
        </main>
      </div>
    </>
  );
}
