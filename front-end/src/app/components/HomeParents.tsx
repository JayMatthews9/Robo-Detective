"use client";

import Link from "next/link";
import { Jua } from "next/font/google";
import {
  Box,
  Paper,
  Title,
  Text,
  Group,
  Stack,
  Button,
  SimpleGrid,
} from "@mantine/core";
import classes from "../css/HomeParents.module.css";

import SvgIcon from "@mui/material/SvgIcon";
import LaptopIcon from "@mui/icons-material/Laptop";
import SpaceDashboardIcon from "@mui/icons-material/SpaceDashboard";
import SmartToyIcon from "@mui/icons-material/SmartToy";
import LockIcon from "@mui/icons-material/Lock";

const jua = Jua({ subsets: ["latin"], weight: "400", display: "swap" });
// Content to be displayed within the grid on cards
const slides = [
  {
    title: "Build Critical IT Skills",
    desc: "Kids learn fake content identification, best practices, and critical thinking skills.",
    icon: <SvgIcon component={LaptopIcon} sx={{ color: "#5ED9CD" }} />,
  },
  {
    title: "Parent Dashboard",
    desc: "Explore fundamental concepts and news to keep yourself informed.",
    icon: <SvgIcon component={SpaceDashboardIcon} sx={{ color: "#5ED9CD" }} />,
  },
  {
    title: "Spot AI vs Human Text",
    desc: "A safe space to practice AI-generated content spotting through gamified lessons.",
    icon: <SvgIcon component={SmartToyIcon} sx={{ color: "#5ED9CD" }} />,
  },
  {
    title: "Privacy-first",
    desc: "Minimal data and clear settings so you feel right at home.",
    icon: <SvgIcon component={LockIcon} sx={{ color: "#5ED9CD" }} />,
  },
];

export default function HomeParents() {
  return (
    <section className={classes.section} id="for-parents">
      {/* Header */}
      <Box className={classes.headerWrap}>
        <Title order={2} className={`${jua.className} ${classes.title}`}>
          For Parents
        </Title>
        <Text className={classes.subtitle}>
          Discover how you can safeguard your family online.
        </Text>
      </Box>

      {/* Grid */}
      <SimpleGrid
        cols={{ base: 1, sm: 2, md: 2 }}
        spacing="lg"
        className={classes.grid}
        mt="lg"
      >
        {slides.map((s) => (
          <Paper key={s.title} className={classes.card} radius="lg" p="lg">
            <Group justify="center" mb="sm">
              <Box className={classes.iconWrap}>{s.icon}</Box>
            </Group>

            <Stack gap={4} align="center">
              <Text className={`${jua.className} ${classes.cardTitle}`}>
                {s.title}
              </Text>
              <Text className={classes.cardDesc}>{s.desc}</Text>
            </Stack>
          </Paper>
        ))}
      </SimpleGrid>

      {/* CTA Button */}
      <Group justify="center" mt="xl">
        <Button
          size="md"
          component={Link}
          href="/dashBoard"
          radius="md"
          variant="filled"
          className={classes.cta}
        >
          Explore Parent Dashboard
        </Button>
      </Group>
    </section>
  );
}
