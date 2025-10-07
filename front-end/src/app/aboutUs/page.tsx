// ================================================================
// front-end/src/app/aboutUs/page.tsx
// ================================================================

"use client";

import { Box, Title, Text, Container } from "@mantine/core";
import { Jua } from "next/font/google";
import { HeaderMegaMenu } from "../components/navbar";
import TeamSection from "../components/teamSection";
import GoalsSection from "../components/goalsSection";
import { FooterCentered } from "../components/footer";

const jua = Jua({ subsets: ["latin"], weight: "400", display: "swap" });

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
