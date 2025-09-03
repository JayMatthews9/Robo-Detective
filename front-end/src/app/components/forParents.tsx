"use client";

import Image from "next/image";
import Link from "next/link";
import { Jua } from "next/font/google";
import { Carousel } from "@mantine/carousel";
import {
  Box,
  Paper,
  Title,
  Text,
  Group,
  Stack,
  Button,
  useMantineTheme,
} from "@mantine/core";
import classes from "../css/ForParents.module.css";

import SvgIcon from '@mui/material/SvgIcon';
import LaptopIcon from '@mui/icons-material/Laptop';
import SpaceDashboardIcon from '@mui/icons-material/SpaceDashboard';
import SmartToyIcon from '@mui/icons-material/SmartToy';
import LockIcon from '@mui/icons-material/Lock';

const jua = Jua({ subsets: ["latin"], weight: "400", display: "swap" });

const slides = [
  {
    title: "Build Critical IT Skills",
    desc: "Kids learn fake content identification, best practices, and critical thinking skills.",
    icon: <SvgIcon component={LaptopIcon} sx={{ color: "#5ED9CD" }} />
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

export default function ForParents() {
  const theme = useMantineTheme();

  return (
    <section className={classes.section} id="for-parents">
      {/* Header */}
      <Box className={classes.headerWrap}>
        <Title 
            order={2} 
            className={`${jua.className} ${classes.title}`}>
          For Parents
        </Title>
        <Text className={classes.subtitle}>
          Discover how you can safeguard your family online.
        </Text>
      </Box>

      {/* Carousel */}
      <Carousel
        className={classes.carousel}
        classNames={{ control: classes.carouselControl}}
        slideSize={{ base: "90%", sm: "50%", md: "33.333%" }}
        slideGap={{ base: "md", sm: "lg", md: "xl" }}
        withIndicators
        controlsOffset="xs"
        nextControlProps={{ "aria-label": "Next" }}
        previousControlProps={{ "aria-label": "Previous" }}
        emblaOptions={{
        loop: true,
        dragFree: false,
        align: 'center'}}
        styles={{
          indicator: { backgroundColor: "lightgrey" },}}
      >
        {/* Mapping each slide template into a carousel slide element */}
        {slides.map((s) => (
          <Carousel.Slide key={s.title}>
            <Paper className={classes.card} radius="lg" p="lg">
              <Group justify="center" mb="sm">
                <Box className={classes.iconWrap}>
                  {s.icon}
                </Box>
              </Group>

              <Stack gap={4} align="center">
                <Text className={`${jua.className} ${classes.cardTitle}`}>
                  {s.title}
                </Text>
                <Text className={classes.cardDesc}>{s.desc}</Text>
              </Stack>
            </Paper>
          </Carousel.Slide>
        ))}
      </Carousel>

        {/* CTA Button */}
      <Group justify="center" mt="lg">
        <Button
          size="md"
          component={Link}
          href="/dashBoard"
          radius="md"
          variant="white"
          className={classes.cta}
        >
          Explore Parent Dashboard
        </Button>
      </Group>
    </section>
  );
}
