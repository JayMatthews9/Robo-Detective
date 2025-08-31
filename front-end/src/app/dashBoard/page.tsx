"use client";

import classes from "../css/HeroTitle.module.css";
import { SideBar } from "../components/sideMenu";
import {
  Stack,
  Button,
  Container,
  Grid,
  Group,
  Text,
  SimpleGrid,
} from "@mantine/core";

import { IconPhoto } from "@tabler/icons-react";
import { StatsSegments } from "../components/statsSegments";

import { Carousel } from "@mantine/carousel";
import { StatsCarousel } from "../components/statsCarousel";
import { LeaderBoard } from "../components/leaderBoard";

export default function dashBoard() {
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
                  AI Literacy Arcade
                </Text>{" "}
                — where learning meets play! Challenge yourself with fun games
                that teach you how to detect AI-generated content, fake news,
                and digital manipulation.
              </h1>
            </Container>
            <Container size={1400} my="md">
              <Group className={classes.controls}>
                <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md">
                  <Stack
                    bg="var(--mantine-color-body)"
                    align="stretch"
                    justify="center"
                    gap="md"
                  >
                    <Text>Latest Games</Text>
                    <Button
                      justify="center"
                      fullWidth
                      leftSection={<IconPhoto size={14} />}
                      variant="default"
                      mt="md"
                    >
                      Game 1
                    </Button>
                    <Button
                      justify="center"
                      fullWidth
                      leftSection={<IconPhoto size={14} />}
                      variant="default"
                      mt="md"
                    >
                      Game 2
                    </Button>
                    <Button
                      justify="center"
                      fullWidth
                      leftSection={<IconPhoto size={14} />}
                      variant="default"
                      mt="md"
                    >
                      Game 3
                    </Button>
                  </Stack>
                  <Grid gutter="md">
                    <Grid.Col>
                      <LeaderBoard />
                    </Grid.Col>
                    <Grid.Col>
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
