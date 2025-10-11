/**
 * @fileoverview About Us page for the Robo Detective web application.
 * 
 * @remarks
 * This page introduces the Robo Detective project, explaining its mission and
 * values to parents and children. It includes a hero section with a quote,
 * followed by sections describing the platform’s goals and team members.
 * 
 * The layout is structured with Mantine’s `Container`, `Box`, and `Title` components
 * for consistent spacing and typography, and integrates shared UI components such as
 * `HeaderMegaMenu` and `FooterCentered` for global navigation and branding.
 * 
 * @see {@link ../components/goalsSection.tsx | GoalsSection} – Displays the platform’s key goals.
 * @see {@link ../components/teamSection.tsx | TeamSection} – Lists the project team members.
 * @see {@link ../components/navbar.tsx | HeaderMegaMenu} – Provides top-level navigation.
 * @see {@link ../components/footer.tsx | FooterCentered} – Provides the footer used across the site.
 * 
 * @returns {JSX.Element} The rendered About Us page including the header, content sections, and footer.
 */

"use client";

import { Box, Title, Text, Container } from "@mantine/core";
import { Jua } from "next/font/google";
import { HeaderMegaMenu } from "../components/navbar";
import TeamSection from "../components/teamSection";
import GoalsSection from "../components/goalsSection";
import { FooterCentered } from "../components/footer";

const jua = Jua({ subsets: ["latin"], weight: "400", display: "swap" });

/**
 * Renders the About Us page for Robo Detective.
 * 
 * @remarks
 * This page is a static, client-rendered route under `/about` that showcases
 * the mission statement, goals, and team of the Robo Detective platform.
 */
export default function AboutUsPage() {
  return (
    <section style={{ background: "#FAFBFC" }}>
      <HeaderMegaMenu />
      <main style={{ paddingBottom: "80px" }}>
        {/* Title + quote */}
        <Container
          size="xl"
          style={{ paddingTop: "80px", paddingBottom: "60px" }}
        >
          <Box
            style={{ textAlign: "center", maxWidth: "900px", margin: "0 auto" }}
          >
            <Title
              order={1}
              className={jua.className}
              style={{
                fontSize: "clamp(2.5rem, 5vw, 4rem)",
                color: "#1F2937",
                marginBottom: "24px",
              }}
            >
              About Robo Detective
            </Title>
            <Text
              style={{
                fontSize: "24px",
                color: "#6366F1",
                fontStyle: "italic",
                marginBottom: "32px",
                fontWeight: 500,
              }}
            >
              "Staying safe online shouldn't be boring, nor hard."
            </Text>
            <Text
              size="xl"
              c="#4B5563"
              style={{
                lineHeight: 1.8,
                maxWidth: "800px",
                margin: "0 auto",
              }}
            >
              Robo Detective is an educational platform designed for primary
              school aged children and their parents. Through interactive games,
              practical lessons, and clear parental dashboards, we make online
              safety approachable, engaging, and effective.
            </Text>
          </Box>
        </Container>

        {/* Goals section */}
        <GoalsSection />

        {/* Team section */}
        <div style={{ marginTop: "80px" }}>
          <TeamSection />
        </div>
      </main>
      <FooterCentered />
    </section>
  );
}
