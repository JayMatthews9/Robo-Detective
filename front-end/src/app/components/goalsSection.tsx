/**
 * @fileoverview Section component highlighting the primary goals of the Robo Detective platform.
 *
 * @remarks
 * Presents three interactive cards describing the platform’s key objectives: **Fun Learning**, **Parental Support**, and **Raise Awareness**.
 * Each card includes an icon, title, and description, styled with Mantine {@link https://mantine.dev/core/paper/ | Paper}, `Stack`, and `Text` components.
 * A soft background image and gradient overlay provide visual depth, while hover effects create motion and engagement.
 */

"use client";

import Image from "next/image";
import { Box, Title, Text, Paper, Stack, Container } from "@mantine/core";
import { Jua } from "next/font/google";
import { IconTarget, IconUsers, IconBulb } from "@tabler/icons-react";
import { useState } from "react";

const jua = Jua({ subsets: ["latin"], weight: "400", display: "swap" });

const goals = [
  {
    title: "Fun Learning",
    desc: "To provide kids with safe, playful, interactive environments to understand online risks.",
    icon: IconTarget,
    color: "#6366F1",
    bgColor: "#EEF2FF",
  },
  {
    title: "Parental Support",
    desc: "Empower parents with data and guidance for address society's evolving technical environment.",
    icon: IconUsers,
    color: "#10B981",
    bgColor: "#ECFDF5",
  },
  {
    title: "Raise Awareness",
    desc: "Help parents and children develop critical thinking skills applicable in everyday life.",
    icon: IconBulb,
    color: "#F59E0B",
    bgColor: "#FFFBEB",
  },
];

/**
 * Goals section displaying the platform’s educational and awareness objectives.
 *
 * @remarks
 * - Uses Mantine layout components (`Box`, `Container`, `Stack`, `Paper`, `Text`, `Title`) for structure and spacing.  
 * - Background image (`/AboutImage.jpg`) is rendered via Next.js `Image` for optimization.  
 * - Each goal card reacts to hover events with elevation and scaling transitions.  
 * - The `goals` array defines the card content, including title, description, colors, and Tabler icons.  
 * - Employs the **Jua** Google Font to maintain brand consistency across headings.  
 * - Responsive grid layout automatically adjusts to available screen width.
 *
 * @returns A responsive section containing animated goal cards with titles, icons, and descriptions.
 *
 * @example
 * ```tsx
 * <GoalsSection />
 * ```
 */
export default function GoalsSection() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  return (
    <Box
      style={{
        position: "relative",
        padding: "100px 0",
        overflow: "hidden",
      }}
    >
      {/* Background Image */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
        }}
      >
        <Image
          src="/AboutImage.jpg"
          alt=""
          fill
          sizes="100vw"
          priority={false}
          style={{
            objectFit: "cover",
            opacity: 0.08,
          }}
        />
      </div>

      {/* Gradient Overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to bottom, rgba(250, 251, 252, 0.95), rgba(255, 255, 255, 0.98))",
          zIndex: 1,
        }}
      />

      <Container size="xl" style={{ position: "relative", zIndex: 2 }}>
        <Title
          order={2}
          className={jua.className}
          style={{
            fontSize: "clamp(2rem, 4vw, 3rem)",
            color: "#1F2937",
            textAlign: "center",
            marginBottom: "60px",
          }}
        >
          Our Goals
        </Title>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "32px",
            maxWidth: "1200px",
            margin: "0 auto",
          }}
        >
          {goals.map((goal, idx) => {
            const Icon = goal.icon;
            return (
              <Paper
                key={goal.title}
                radius="xl"
                p="xl"
                onMouseEnter={() => setHoveredCard(idx)}
                onMouseLeave={() => setHoveredCard(null)}
                style={{
                  backgroundColor: "white",
                  border: "2px solid #F3F4F6",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  transform:
                    hoveredCard === idx ? "translateY(-8px)" : "translateY(0)",
                  boxShadow:
                    hoveredCard === idx
                      ? "0 20px 40px rgba(0, 0, 0, 0.12)"
                      : "0 4px 12px rgba(0, 0, 0, 0.05)",
                  minHeight: "280px",
                }}
              >
                <Stack
                  gap="lg"
                  align="center"
                  style={{ height: "100%", textAlign: "center" }}
                >
                  {/* Icon */}
                  <div
                    style={{
                      width: "80px",
                      height: "80px",
                      borderRadius: "20px",
                      backgroundColor: goal.bgColor,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      transition: "transform 0.3s ease",
                      transform:
                        hoveredCard === idx ? "scale(1.1)" : "scale(1)",
                    }}
                  >
                    <Icon size={40} color={goal.color} stroke={2} />
                  </div>

                  {/* Content */}
                  <div>
                    <Text
                      className={jua.className}
                      style={{
                        fontSize: "24px",
                        color: "#1F2937",
                        marginBottom: "12px",
                      }}
                    >
                      {goal.title}
                    </Text>
                    <Text size="md" c="#6B7280" style={{ lineHeight: 1.7 }}>
                      {goal.desc}
                    </Text>
                  </div>
                </Stack>
              </Paper>
            );
          })}
        </div>
      </Container>
    </Box>
  );
}
