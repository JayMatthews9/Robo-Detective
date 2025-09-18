"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Box,
  Button,
  Card,
  Group,
  List,
  ListItem,
  Text,
  Title,
} from "@mantine/core";
import classes from "../css/MainHero.module.css";
import { Jua } from "next/font/google";

const jua = Jua({ subsets: ["latin"], weight: "400" });

export default function Hero() {
  return (
    <section className={classes.hero}>
      <div className={classes.grid}>
        {/* Left column */}
        <Box className={classes.left}>
          {/* Title */}
          <Title order={1} className={`${jua.className} ${classes.title}`}>
            Your kid’s online safety, <br /> made fun.
          </Title>
          {/* Subheading */}
          <Text className={classes.sub}>
            You've probably noticed an increase in AI-generation content online.<br />
            Robo Detective provides interactive lessons that teach kids the basics of how to 
            tell between real and fake content online, as well as other critical safety practices
             — all while parents stay in the loop.
          </Text>

          {/* Information card */}
          <Card withBorder shadow="sm" className={classes.infoCard} mt="xl">
            <Text fw={500} className={`${jua.className} ${classes.cardHeading}`}>
              <u>What’s inside the website</u>
            </Text>
            <List spacing="xs" className={classes.featureList} mt="sm">
              <ListItem>
                <b>Interactive challenges</b> for primary school kids focused on spotting AI-generated content
              </ListItem>
              <ListItem>
                <b>Parent learning hubs</b> for you to get up to speed with current technology
              </ListItem>
              <ListItem>
                <b>Parent dashboard</b> to compare your child's results against sitewide statistics
              </ListItem>
              <ListItem><b>Kid-friendly design</b> for ages 7–11</ListItem>
            </List>
            {/* Buttons */}
            <Group mt="lg" gap="md">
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
              variant="default"
            >
              About us
            </Button>
          </Group>
          </Card>
        </Box>

        {/* Right column */}
        {/* Image */}
        <Box className={classes.right}>
          <Image
            src="/HeroImage.jpg"
            alt="Parent and child interacting with a laptop"
            fill
            priority
            style={{ objectFit: "cover", objectPosition: "right center" }}
            sizes="(max-width: 62rem) 100vw, 50vw"
          />
        </Box>
      </div>
    </section>
  );
}
