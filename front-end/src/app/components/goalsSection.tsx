import classes from '../css/GoalsSection.module.css';

import Image from 'next/image';
import { Box, Title, Text, Group, Paper, Stack } from "@mantine/core";
import { Jua } from "next/font/google";

const jua = Jua({ subsets: ["latin"], weight: "400", display: "swap" });

const goals = [
  {
    title: "Fun Learning",
    desc: "To provide kids with safe, gamified environments to understand online risks.",
  },
  {
    title: "Parental Support",
    desc: "Empower parents with data and guidance for address society's evolving technical environment.",
  },
  {
    title: "Raise Awareness",
    desc: "Help parents and children develop critical thinking skills applicable in everday life.",
  },
];

export default function GoalsSection() {
    return(
<Box className={classes.goalsSection}>
  <div className={classes.goalsBg} aria-hidden>
    <Image
      src="/AboutImage.jpg"
      alt=""
      fill
      sizes="100vw"
      priority={false}
      style={{ objectFit: "cover", opacity: 0.4 }}
    />
  </div>

  <div className={classes.goalsInner}>
    <Title order={2} className={`${jua.className} ${classes.goalsTitle}`}>
        Our Goals
    </Title>
    <Group justify="center" gap="lg" mt="lg" wrap="wrap">
            {goals.map((g) => (
              <Paper
                key={g.title}
                className={classes.goalCard}
                shadow="md"
                radius="lg"
                p="xl"
              >
                <Stack gap="xs" align="center">
                  <Text className={`${jua.className} ${classes.goalCardTitle}`}>
                    {g.title}
                  </Text>
                  <Text className={classes.goalCardDesc}>{g.desc}</Text>
                </Stack>
              </Paper>
            ))}
          </Group>
          </div>
        </Box>
)}