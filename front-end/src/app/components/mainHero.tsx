"use client";

import Image from "next/image";
import Link from "next/link";
import { Box, Button, Group, Text, Title } from "@mantine/core";
import classes from "../css/MainHero.module.css";
import HeroImage from '/HeroImage.jpg'

import { Jua } from "next/font/google";

const jua = Jua({ subsets: ["latin"], weight: "400" });

// If your image is in /public, reference it as "/hero.jpg"
// If it's in src/app/assets/, import it:
// import hero from "../assets/hero.jpg";

export default function Hero() {
  return (
    <section className={classes.hero}>
      {/* Background image */}
      <Image
        src="/HeroImage.jpg"
        alt="Parent and Child interacting with a laptop"
        fill
        priority
        style={{ objectFit: "cover"}}
      />

      {/* Optional gradient/colour wash */}
      <Box className={classes.overlay} />

      {/* Foreground content */}
      <Box className={`${jua.className} ${classes.content}`}>
        <Title order={1} className={`${jua.className} ${classes.title}`}>
          Your kid's online safety, <br/>made fun.
        </Title>
        <Text className={classes.sub}>
          Gamified lessons to practice online safety.
        </Text>

        <Group mt="100" gap="md" justify="left">
          <Button
            size="lg"
            component={Link}
            href="/dashBoard"
            radius="md"
            variant="filled"
            color="#29B9A7"
          >
            Start learning
          </Button>

          <Button
            size="lg"
            component={Link}
            href="/aboutUs"
            radius="md"
            variant="white"
          >
            About us
          </Button>
        </Group>
      </Box>
    </section>
  );
}
