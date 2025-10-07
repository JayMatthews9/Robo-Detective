// ================================================================
// front-end/src/app/components/teamSection.tsx
// ================================================================

"use client";

import Image from "next/image";
import {
  Paper,
  Group,
  Stack,
  Text,
  Title,
  Box,
  Badge,
  Container,
} from "@mantine/core";
import { Jua } from "next/font/google";
import { useState } from "react";

const jua = Jua({ subsets: ["latin"], weight: "400", display: "swap" });

type Member = {
  name: string;
  role: string;
  bio: string;
  img: string;
};

const team: Member[] = [
  {
    name: "Pranav",
    role: "Back End Engineer",
    bio: "Coordinates the 'How' of the project, coming up with pragmatic solutions for complex problems, and is busy making sure your data is safe. Fun fact: he is allergic to mushrooms.",
    img: "/person-icon.png",
  },
  {
    name: "Vaughan Bunt",
    role: "Software Engineer",
    bio: "The lead designer of our game modules. If your children are loving learning online safety, he's the reason. It is rumoured that Vaughan once spent an entire day away from his PC.",
    img: "/person-icon.png",
  },
  {
    name: "Sejal Ahuja",
    role: "Data Specialist",
    bio: "Sejal makes the complex look simple with her elegant database designs. If your child enjoys chasing high scores, she is to thank for that. She's a nightowl and always on the lookout for sensitive data to protect.",
    img: "/person-icon.png",
  },
  {
    name: "Alicia Zhao",
    role: "Data Specialist",
    bio: "Imagine that data is a bull. Alicia loves jumping on that bull's back and wrangling it into something you find practical. Oh, she didn't tell you yet? She likes listening to Coldplay.",
    img: "/person-icon.png",
  },
  {
    name: "Jay Matthews",
    role: "Front End Developer",
    bio: "If you think aesthetics are important, Jay agrees with you. He oversees how all of our users interact with our website and what makes their experience valuable. Jay has lost one known game of UNO... to Alicia.",
    img: "/person-icon.png",
  },
];

export default function TeamSection() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  return (
    <section
      style={{
        backgroundColor: "white",
        padding: "100px 0",
      }}
    >
      <Container size="xl">
        <Box style={{ textAlign: "center", marginBottom: "60px" }}>
          <Title
            order={2}
            className={jua.className}
            style={{
              fontSize: "clamp(2rem, 4vw, 3rem)",
              color: "#1F2937",
              marginBottom: "16px",
            }}
          >
            Meet the Team
          </Title>
          <Text size="xl" c="#6B7280">
            The humans behind Robo Detective.
          </Text>
        </Box>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))",
            gap: "32px",
          }}
        >
          {team.map((member, idx) => (
            <Paper
              key={member.name}
              radius="xl"
              p="xl"
              onMouseEnter={() => setHoveredCard(idx)}
              onMouseLeave={() => setHoveredCard(null)}
              style={{
                backgroundColor: "white",
                border: "2px solid #F3F4F6",
                transition: "all 0.3s ease",
                transform:
                  hoveredCard === idx ? "translateY(-4px)" : "translateY(0)",
                boxShadow:
                  hoveredCard === idx
                    ? "0 12px 32px rgba(0, 0, 0, 0.1)"
                    : "0 4px 12px rgba(0, 0, 0, 0.05)",
                cursor: "pointer",
              }}
            >
              <Group gap="lg" align="flex-start" wrap="nowrap">
                {/* Photo */}
                <Box
                  style={{
                    width: "100px",
                    height: "100px",
                    borderRadius: "20px",
                    overflow: "hidden",
                    flexShrink: 0,
                    backgroundColor: "#F9FAFB",
                    border: "2px solid #E5E7EB",
                    transition: "transform 0.3s ease",
                    transform: hoveredCard === idx ? "scale(1.05)" : "scale(1)",
                  }}
                >
                  <Image
                    src={member.img}
                    alt={member.name}
                    width={100}
                    height={100}
                    style={{
                      display: "block",
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                </Box>

                {/* Text content */}
                <Stack gap="sm" style={{ flex: 1, minWidth: 0 }}>
                  <div>
                    <Text
                      className={jua.className}
                      style={{
                        fontSize: "22px",
                        color: "#1F2937",
                        marginBottom: "8px",
                      }}
                    >
                      {member.name}
                    </Text>
                    <Badge
                      variant="light"
                      size="lg"
                      style={{
                        backgroundColor: "#EEF2FF",
                        color: "#6366F1",
                        fontWeight: 500,
                      }}
                    >
                      {member.role}
                    </Badge>
                  </div>
                  <Text size="sm" c="#6B7280" style={{ lineHeight: 1.7 }}>
                    {member.bio}
                  </Text>
                </Stack>
              </Group>
            </Paper>
          ))}
        </div>
      </Container>
    </section>
  );
}
