"use client";

import Image from "next/image";
import { SimpleGrid, Paper, Group, Stack, Text, Title, Box, Badge } from "@mantine/core";
import { Jua } from "next/font/google";
import classes from "../css/TeamSection.module.css";

const jua = Jua({ subsets: ["latin"], weight: "400", display: "swap" });

// Put team images in /public/team/*.jpg (or .png)
type Member = {
  name: string;
  role: string;
  bio: string;
  img: string; // e.g. "/team/jay.jpg"
};

const team: Member[] = [
  {
    name: "Pranav",
    role: "Back End Engineer",
    bio: "Coordinates the 'How' of the project, coming up with pragmatic solutions for complex problems, \
        and is busy making sure your data is safe. Fun fact: he is allergic to mushrooms.",
    img: "/person-icon.png",
  },
  {
    name: "Vaughan Bunt",
    role: "Software Engineer",
    bio: "The lead designer of our game modules. If your children are loving learning online safety, he's \
        the reason. It is rumoured that Vaughan once spent an entire day away from his PC.",
    img: "/person-icon.png",
  },
  {
    name: "Sejal Ahuja",
    role: "Data Specialist",
    bio: "Sejal makes the complex look simple with her elegant database designs. If your child enjoys chasing high scores, \
        she is to thank for that. She's a nightowl and always on the lookout for sensitive data to protect.",
    img: "/person-icon.png",
  },
  {
    name: "Alicia Zhao",
    role: "Data Specialist",
    bio: "Imagine that data is a bull. Alicia loves jumping on that bull's back and wrangling it into something you find practical.\
        Oh, she didn't tell you yet? She likes listening to Coldplay.",
    img: "/person-icon.png",
  },

  {
    name: "Jay Matthews",
    role: "Front End Developer",
    bio: "If you think aesthetics are important, Jay agrees with you. He oversees how all of our users interact with \
        our website and what makes their experience valuable. Jay has lost one known game of UNO... to Alicia.",
    img: "/person-icon.png",
  }
];

export default function TeamSection() {
  return (
    <section className={classes.section} id="team">
      <Box className={classes.headerWrap}>
        <Title order={2} className={`${jua.className} ${classes.title}`}>
          Meet the Team
        </Title>
        <Text className={classes.subtitle}>
          The humans behind Robo Detective.
        </Text>
      </Box>

      <SimpleGrid
        cols={{ base: 1, md: 2 }}      // 1 column on small screens, 2 on md+
        spacing={{ base: "md", md: "xl" }}
        className={classes.grid}
      >
        {team.map((m) => (
          <Paper key={m.name} shadow="md" radius="lg" p="md" className={classes.card}>
            <Group gap="md" align="center" wrap="nowrap">
              {/* Photo box */}
              <Box className={classes.photoBox} aria-hidden>
                <Image
                  src={m.img}
                  alt=""
                  width={96}
                  height={96}
                  className={classes.photo}
                  style={{ display: "block" }}
                />
              </Box>

              {/* Text content */}
              <Stack gap={4} className={classes.content}>
                <Group justify="space-between" wrap="nowrap">
                  <Text className={`${jua.className} ${classes.name}`}>{m.name}</Text>
                  <Badge variant="light" className={classes.role}>
                    {m.role}
                  </Badge>
                </Group>
                <Text className={classes.bio}>{m.bio}</Text>
              </Stack>
            </Group>
          </Paper>
        ))}
      </SimpleGrid>
    </section>
  );
}
