"use client";

import Image from "next/image";
import Link from "next/link";
import { Box, Button, Group, List, ListItem, Text, Title } from "@mantine/core";
import { Jua } from "next/font/google";
import classes from "../css/MainHero.module.css";

const jua = Jua({ subsets: ["latin"], weight: "400", display: "swap" });

export default function Hero() {
  return (
    <section className={classes.hero}>
      {/* Background image */}
      <Image
        src="/HeroImage.jpg"
        alt="Parent and child interacting with a laptop"
        fill
        priority
        sizes="100vw"
        className={classes.bgImage}
      />

      <Box className={classes.blurb}>
        <Title order={1} className={`${jua.className} ${classes.title}`}>
          Kids online safety, made fun.
        </Title>
        <List spacing="xs" className={classes.featureList} mt="sm">
          <ListItem>
            <b>Interactive challenges</b> that teach spotting AI-generated content
          </ListItem>
          <ListItem>
            <b>Parent learning hubs</b> to get up to speed with current tech
          </ListItem>
          <ListItem>
            <b>Parent dashboard</b> to compare your child’s results sitewide
          </ListItem>
        </List>
        <Group mt="md" gap="md" wrap="wrap" justify="center">
          <Button
            size="lg"
            component={Link}
            href="/dashBoard"
            radius="md"
            variant="filled"
            color="roboBlue.5"
            className={jua.className}
          >
            Start learning
          </Button>
        </Group>
      </Box>
    </section>
  );
}
