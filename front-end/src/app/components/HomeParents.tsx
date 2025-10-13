/**
 * @fileoverview Homepage section for parents introducing Robo Detective’s core features and call-to-action.
 *
 * @remarks
 * Presents an overview of Robo Detective’s key benefits for families through four interactive feature cards and a closing call-to-action banner.
 * Each feature card highlights a distinct aspect of the platform — building IT skills, dashboard insights, AI content spotting, and privacy-first design.
 * Built with Mantine layout primitives and Tabler icons for visual clarity and brand consistency.
 */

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
  Container,
} from "@mantine/core";
import {
  IconChartBar,
  IconRobot,
  IconLock,
  IconDeviceLaptop,
  IconPhoto,
  IconBulb,
  IconTrendingUp,
  IconKey,
} from "@tabler/icons-react";
import { useState } from "react";

const jua = Jua({ subsets: ["latin"], weight: "400", display: "swap" });

const features = [
  {
    title: "Spot AI vs Human Text",
    desc: "Your child learns to identify AI-generated text through fun, age-appropriate challenges that build critical thinking skills for their digital future.",
    icon: IconRobot,
    color: "#10B981",
    bgColor: "#ECFDF5",
  },
  {
    title: "Spot AI vs Real Images",
    desc: "Interactive visual lessons help your child spot the difference between real photos and AI-generated images, developing essential online safety awareness.",
    icon: IconPhoto,
    color: "#EC4899",
    bgColor: "#FDF2F8",
  },
  {
    title: "Password Hygiene Module",
    desc: "Teaches kids how to create strong passwords and avoid common mistakes, showing them why good password habits matter for staying safe online.",
    icon: IconKey,
    color: "#EF4444",
    bgColor: "#FEF2F2",
  },
  {
    title: "Parent Dashboard",
    desc: "Stay informed with easy-to-understand insights about AI, online safety trends, and your child's learning progress—all in one place.",
    icon: IconChartBar,
    color: "#8B5CF6",
    bgColor: "#F5F3FF",
  },
  {
    title: "Tips & Explanations",
    desc: "Every challenge includes kid-friendly tips and clear explanations that help your child understand what they're learning and why it matters.",
    icon: IconBulb,
    color: "#14B8A6",
    bgColor: "#F0FDFA",
  },
  {
    title: "Progress Analytics",
    desc: "Track your child's achievements and watch them improve over time with detailed reports that highlight their strengths and learning opportunities.",
    icon: IconTrendingUp,
    color: "#3B82F6",
    bgColor: "#EFF6FF",
  },
];

/**
 * Parent-focused homepage section combining feature highlights and a call-to-action.
 *
 * @remarks
 * - Uses Mantine components (`Container`, `Paper`, `Title`, `Text`, `Stack`, `Button`) to structure feature cards and the final CTA panel.  
 * - Each feature card displays a Tabler icon, title, and description, styled with hover elevation and color transitions for interactivity.  
 * - Responsive grid layout automatically adjusts card columns to fit screen width.  
 * - CTA section features a diagonal purple gradient and a prominent button that links to `/dashBoard` via Next.js `Link`.  
 * - The **Jua** Google Font reinforces a friendly and educational tone.  
 * - Designed to maintain accessibility, contrast, and responsiveness across devices.
 *
 * @returns A parent-oriented homepage section with feature cards and a centered call-to-action banner.
 *
 * @example
 * ```tsx
 * <HomeParents />
 * ```
 */
export default function HomeParents() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  return (
    <section
      style={{
        backgroundColor: "white",
        padding: "100px 0",
      }}
    >
      <Container size="xl">
        {/* Header */}
        <Stack gap="md" align="center" mb={60}>
          <Title
            order={2}
            className={jua.className}
            style={{
              fontSize: "clamp(2rem, 4vw, 3rem)",
              color: "#1F2937",
              textAlign: "center",
            }}
          >
            Everything You Need
          </Title>
          <Text
            size="xl"
            c="#6B7280"
            style={{
              textAlign: "center",
              maxWidth: "700px",
              lineHeight: 1.6,
            }}
          >
            Discover how Robo Detective helps safeguard your family online with
            engaging, interactive tools designed for young learners.
          </Text>
        </Stack>

        {/* Feature Cards Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "32px",
            marginBottom: "60px",
          }}
        >
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <Paper
                key={idx}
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
                      ? "0 20px 40px rgba(0, 0, 0, 0.1)"
                      : "0 4px 12px rgba(0, 0, 0, 0.05)",
                  minHeight: "320px",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <Stack gap="lg" style={{ flex: 1 }}>
                  {/* Icon */}
                  <div
                    style={{
                      width: "72px",
                      height: "72px",
                      borderRadius: "16px",
                      backgroundColor: feature.bgColor,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      transition: "transform 0.3s ease",
                      transform:
                        hoveredCard === idx ? "scale(1.1)" : "scale(1)",
                    }}
                  >
                    <Icon size={36} color={feature.color} stroke={2} />
                  </div>

                  {/* Content */}
                  <div style={{ flex: 1 }}>
                    <Text
                      className={jua.className}
                      size="xl"
                      c="#1F2937"
                      mb="md"
                      style={{ fontSize: "24px" }}
                    >
                      {feature.title}
                    </Text>
                    <Text
                      size="md"
                      c="#6B7280"
                      style={{
                        lineHeight: 1.7,
                        textAlign: "justify",
                      }}
                    >
                      {feature.desc}
                    </Text>
                  </div>
                </Stack>
              </Paper>
            );
          })}
        </div>

        {/* CTA Section */}
        <Paper
          radius="xl"
          p={60}
          style={{
            background: "linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)",
            textAlign: "center",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "radial-gradient(circle at top right, rgba(255,255,255,0.1), transparent)",
              pointerEvents: "none",
            }}
          />

          <Stack
            gap="xl"
            align="center"
            style={{ position: "relative", zIndex: 1 }}
          >
            <Title
              order={2}
              className={jua.className}
              style={{
                fontSize: "clamp(1.75rem, 3vw, 2.5rem)",
                color: "white",
              }}
            >
              Ready to Get Started?
            </Title>
            <Text
              size="xl"
              c="white"
              style={{
                maxWidth: "600px",
                lineHeight: 1.7,
                opacity: 0.95,
              }}
            >
              Join thousands of parents who are helping their children build
              critical digital literacy skills.
            </Text>
            <Button
              size="xl"
              component={Link}
              href="/dashBoard"
              radius="md"
              className={jua.className}
              style={{
                backgroundColor: "white",
                color: "#6366F1",
                fontSize: "18px",
                padding: "24px 48px",
                height: "auto",
                boxShadow: "0 8px 24px rgba(0, 0, 0, 0.15)",
                transition: "all 0.3s ease",
              }}
              styles={{
                root: {
                  "&:hover": {
                    transform: "translateY(-2px)",
                    boxShadow: "0 12px 32px rgba(0, 0, 0, 0.2)",
                  },
                },
              }}
            >
              Explore Parent Dashboard
            </Button>
          </Stack>
        </Paper>
      </Container>
    </section>
  );
}
