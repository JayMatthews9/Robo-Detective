/**
 * @fileoverview Homepage hero section introducing Robo Detective with headline, benefits, CTAs, and hero image.
 *
 * @remarks
 * Presents the primary value proposition to parents and children with a trust badge, bold headline,
 * concise benefit list, and two prominent calls-to-action. The right side features an optimized
 * Next.js {@link https://nextjs.org/docs/app/api-reference/components/image | Image} with a subtle
 * overlay gradient. Layout is built with Mantine `Container`, `Stack`, `Group`, `Paper`, and `Box`,
 * and headings use the **Jua** Google Font for brand consistency. The grid is responsive via
 * CSS `repeat(auto-fit, minmax(...))` to adapt across breakpoints.
 */

"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Box,
  Button,
  Container,
  Group,
  Text,
  Title,
  Stack,
  Paper,
} from "@mantine/core";
import { Jua } from "next/font/google";
import { IconCheck, IconStar } from "@tabler/icons-react";

const jua = Jua({ subsets: ["latin"], weight: "400", display: "swap" });

/**
 * Main homepage hero with headline, benefits, and primary/secondary CTAs.
 *
 * @remarks
 * - Trust badge highlights social proof using `Paper` and `IconStar`.  
 * - Headline and subheading communicate the platform’s purpose and audience.  
 * - Benefit list uses `IconCheck` markers for quick scanning and accessibility.  
 * - Primary CTA: “Start Learning” → `/dashBoard`; Secondary CTA: “Parent Guide” → `/forParents`
 *   (both rendered as Mantine `Button` components with Next.js `Link`).  
 * - Right-aligned hero image (`/HeroImage.jpg`) is optimized with `next/image` and includes a soft
 *   top gradient overlay for legibility and visual depth.  
 * - Uses consistent spacing, shadows, and transitions to provide a polished, interactive feel.
 *
 * @returns A responsive hero section combining brand messaging, benefits, and navigation CTAs.
 *
 * @example
 * ```tsx
 * // Place at the top of the home page
 * <Hero />
 * ```
 */
export default function Hero() {
  return (
    <section
      style={{
        position: "relative",
        backgroundColor: "#FAFBFC",
        overflow: "hidden",
      }}
    >
      <Container size="xl" style={{ padding: "80px 24px" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))",
            gap: "60px",
            alignItems: "center",
          }}
        >
          {/* Left Content */}
          <Stack gap="xl">
            {/* Trust Badge */}
            <Paper
              radius="xl"
              p="sm"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                backgroundColor: "#EFF6FF",
                border: "1px solid #DBEAFE",
                width: "fit-content",
              }}
            >
              <IconStar size={18} color="#3B82F6" />
              <Text size="sm" c="#1E40AF" fw={600}>
                Trusted by Parents Nationwide
              </Text>
            </Paper>

            {/* Main Heading */}
            <div>
              <Title
                order={1}
                className={jua.className}
                style={{
                  fontSize: "clamp(2.5rem, 5vw, 4rem)",
                  lineHeight: 1.2,
                  color: "#1F2937",
                  marginBottom: "16px",
                }}
              >
                Kids online safety,{" "}
                <span style={{ color: "#6366F1" }}>made fun.</span>
              </Title>
              <Text
                size="xl"
                c="#6B7280"
                style={{
                  lineHeight: 1.7,
                  maxWidth: "600px",
                }}
              >
                Empower your children with the skills to navigate the digital
                world safely. Learn to spot AI-generated content through
                engaging, age-appropriate activities.
              </Text>
            </div>

            {/* Benefits List */}
            <Stack gap="md" mt="md">
              {[
                "Interactive challenges that teach spotting AI-generated content",
                "Parent learning hubs to get up to speed with current tech",
                "Parent dashboard to compare your child's results sitewide",
              ].map((benefit, idx) => (
                <Group key={idx} gap="md" wrap="nowrap" align="flex-start">
                  <div
                    style={{
                      width: "24px",
                      height: "24px",
                      borderRadius: "50%",
                      backgroundColor: "#D1FAE5",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                      marginTop: "2px",
                    }}
                  >
                    <IconCheck size={16} color="#059669" stroke={3} />
                  </div>
                  <Text size="lg" c="#374151" style={{ lineHeight: 1.6 }}>
                    {benefit}
                  </Text>
                </Group>
              ))}
            </Stack>

            {/* CTA Buttons */}
            <Group gap="md" mt="lg">
              <Button
                size="xl"
                component={Link}
                href="/dashBoard"
                radius="md"
                className={jua.className}
                style={{
                  backgroundColor: "#6366F1",
                  fontSize: "18px",
                  padding: "24px 40px",
                  height: "auto",
                  boxShadow: "0 4px 14px rgba(99, 102, 241, 0.25)",
                  transition: "all 0.3s ease",
                }}
                styles={{
                  root: {
                    "&:hover": {
                      backgroundColor: "#4F46E5",
                      transform: "translateY(-2px)",
                      boxShadow: "0 6px 20px rgba(99, 102, 241, 0.35)",
                    },
                  },
                }}
              >
                Start Learning
              </Button>
              <Button
                size="xl"
                component={Link}
                href="/forParents"
                radius="md"
                variant="outline"
                className={jua.className}
                style={{
                  fontSize: "18px",
                  padding: "24px 40px",
                  height: "auto",
                  borderWidth: "2px",
                  borderColor: "#E5E7EB",
                  color: "#4B5563",
                  transition: "all 0.3s ease",
                }}
                styles={{
                  root: {
                    "&:hover": {
                      borderColor: "#6366F1",
                      backgroundColor: "#F9FAFB",
                      transform: "translateY(-2px)",
                    },
                  },
                }}
              >
                Parent Guide
              </Button>
            </Group>
          </Stack>

          {/* Right Image */}
          <Box
            style={{
              position: "relative",
              width: "100%",
              minHeight: "500px",
              borderRadius: "24px",
              overflow: "hidden",
              boxShadow: "0 20px 60px rgba(0, 0, 0, 0.15)",
            }}
          >
            <Image
              src="/HeroImage.jpg"
              alt="Parent and child interacting with a laptop"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              style={{
                objectFit: "cover",
                objectPosition: "center",
              }}
            />
            {/* Overlay with subtle gradient */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(to top, rgba(0,0,0,0.1), transparent)",
              }}
            />
          </Box>
        </div>
      </Container>
    </section>
  );
}
