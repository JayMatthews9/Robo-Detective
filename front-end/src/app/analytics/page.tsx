/**
 * @fileoverview Analytics page for the Robo Detective web application.
 * 
 * @remarks
 * This page provides interactive graphs accompanied by accessible information
 * highlighting the key takeaways for each visualisation. It's focused on providing
 * contextual information about internet usage, mobile usage, and statistics related
 * to Australian children's behaviour online.
 * 
 * The layout is structured with various Mantine components, integrates shared UI components
 * such as `HeaderMegaMenu` and `FooterCentered` for global navigation and branding, and 
 * analytics data from an external React Hook and external components.
 * 
 * @see {@link ../components/analytics-components/IntroSection.IntroSection | IntroSection}
 * @see {@link ../components/analytics-components/HouseholdInternetSection.HouseholdInternetSection | HouseholdInternetSection}
 * @see {@link ../components/analytics-components/MobileAccessSection.MobileAccessSection | MobileAccessSection}
 * @see {@link ../components/analytics-components/MobileUsageSection.MobileUsageSection | MobileUsageSection}
 * @see {@link ../components/analytics-components/WeeklyUsageSection.WeeklyUsageSection | WeeklyUsageSection}
 * @see {@link ../components/analytics-components/OnlineSafetySection.OnlineSafetySection | OnlineSafetySection}
 * @see {@link ../components/analytics-components/ConclusionSection.ConclusionSection | ConclusionSection}
 */

"use client";

import {
  Container,
  Title,
  Paper,
  Stack,
  Text,
  Anchor,
  Box,
  Button,
  Affix,
  Transition,
  Badge,
} from "@mantine/core";
import { useWindowScroll } from "@mantine/hooks";
import { IconArrowUp } from "@tabler/icons-react";
import classes from "../css/HeroTitle.module.css";
import { SideBar } from "../components/sideMenu";
import { HouseHouldInterntChart } from "../components/LineGraph";
import { useEffect, useState } from "react";
import { PieChartMockdata } from "../mockData/data";
import { PieChart } from "@mantine/charts";
import { ChildInternetUsageBarChart } from "../components/Charts/ChildInternetUsageBarChart";
import { ChildMobileUsageLineChart } from "../components/Charts/ChildMobileUsageLineChart";
import { IconRestore } from "@tabler/icons-react";
import { ChildMobileAccessRatesByCategoryStackChart,
  MobileAccessData
 } from "../components/Charts/ChildMobileAccessRatesByCategory";
//no longer using user details
//import { useChild } from "../context/ChildContext";

// Jua Font
import { Jua } from "next/font/google";
import { useAnalyticsData } from "./hooks/useAnalyticsData";
import { IntroSection } from "../components/analytics-components/IntroSection";
import { HouseholdInternetSection } from "../components/analytics-components/HouseholdInternetSection";
import { MobileAccessSection } from "../components/analytics-components/MobileAccessSection";
import { MobileUsageSection } from "../components/analytics-components/MobileUsageSection";
import { WeeklyUsageSection } from "../components/analytics-components/WeeklyUsageSection";
import { OnlineSafetySection } from "../components/analytics-components/OnlineSafetySection";
import { ConclusionSection } from "../components/analytics-components/ConclusionSection";

const jua = Jua({ subsets: ["latin"], weight: "400" });

const sections = [
  { id: "household", label: "Household Internet Access", number: "1" },
  { id: "mobile-access", label: "Children's Mobile Access Rates", number: "2" },
  {
    id: "mobile-usage",
    label: "What Children Do on Their Devices",
    number: "3",
  },
  { id: "weekly-usage", label: "Children's Weekly Mobile Use", number: "4" },
  { id: "online-safety", label: "Online Safety Concerns", number: "5" },
  { id: "next-steps", label: "Next Steps", number: "6" },
];

/**
 * Analytics dashboard page component.
 *
 * @remarks
 * Fetches data via {@link ./hooks/useAnalyticsData.useAnalyticsData | useAnalyticsData}
 * and renders content sections. Displays loading/error fallbacks and a floating
 * “Back to Top” button once the user scrolls past 300px.
 *
 * @returns The rendered analytics dashboard page.
 */
export default function Analytics() {
  const analytics = useAnalyticsData();
  const [scroll, scrollTo] = useWindowScroll();

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -20;
      const y =
        element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  const scrollToTop = () => {
    scrollTo({ y: 0 });
  };

  if (analytics.loading) return <div>Loading data...</div>;
  if (analytics.error) return <div>Error loading data: {analytics.error}</div>;

  return (
    <div style={{ display: "flex" }}>
      <SideBar />
      <main style={{ flex: 1, minWidth: 0 }}>
        <div className={classes.wrapper}>
          <Container size={1400} py={60}>
            <Paper
              shadow="xl"
              p={48}
              radius="xl"
              style={{
                background: "linear-gradient(120deg, #0ea5e9 0%, #06b6d4 100%)",
                border: "3px solid #0891b2",
              }}
            >
              <Stack gap={20} align="center">
                <Badge
                  size="xl"
                  variant="white"
                  style={{
                    padding: "12px 24px",
                    fontSize: "16px",
                    fontWeight: 600,
                    color: "#0891b2",
                  }}
                >
                  For Parents of Children Aged 7-11
                </Badge>
                <Title
                  className={jua.className}
                  style={{
                    fontSize: "clamp(42px, 6vw, 56px)",
                    fontWeight: 800,
                    color: "white",
                    textAlign: "center",
                    lineHeight: 1.2,
                    maxWidth: "900px",
                  }}
                >
                  Analytics Dashboard
                </Title>
      

                <Text
                  size="xl"
                  c="white"
                  ta="center"
                  fw={500}
                  style={{
                    maxWidth: 800,
                    lineHeight: 1.7,
                    fontSize: "20px",
                    opacity: 0.95,
                  }}
                >
                  See how your family's technology use compares to Australian
                  trends and discover why online safety education matters for
                  your children
                </Text>
              </Stack>
            </Paper>
          </Container>

          <IntroSection />

          {/* Table of Contents */}
          <Container size={1400} style={{ marginTop: 40, marginBottom: 60 }}>
            <Paper
              shadow="lg"
              p={40}
              radius="xl"
              withBorder
              style={{
                borderWidth: "2px",
                borderColor: "#e5e7eb",
                background: "linear-gradient(135deg, #f8fafc 0%, #ffffff 100%)",
              }}
            >
              <Stack gap={24}>
                <Box>
                  <Text size="32px" fw={800} c="gray.9" mb={8}>
                    Contents
                  </Text>
                  <Text size="md" c="gray.6">
                    Jump to any section to explore the data
                  </Text>
                </Box>

                <Stack gap={16}>
                  {sections.map((section) => (
                    <Paper
                      key={section.id}
                      p={20}
                      radius="lg"
                      shadow="sm"
                      style={{
                        cursor: "pointer",
                        transition: "all 0.2s ease",
                        border: "2px solid #e5e7eb",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.borderColor = "#3b82f6";
                        e.currentTarget.style.transform = "translateX(8px)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.borderColor = "#e5e7eb";
                        e.currentTarget.style.transform = "translateX(0)";
                      }}
                      onClick={() => scrollToSection(section.id)}
                    >
                      <Anchor
                        style={{
                          textDecoration: "none",
                          display: "flex",
                          alignItems: "center",
                          gap: "16px",
                        }}
                      >
                        <Box
                          style={{
                            width: "40px",
                            height: "40px",
                            borderRadius: "10px",
                            background:
                              section.id === "next-steps"
                                ? "linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)"
                                : "linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexShrink: 0,
                          }}
                        >
                          <Text size="lg" fw={700} c="white">
                            {section.number}
                          </Text>
                        </Box>
                        <Text size="lg" fw={600} c="gray.8">
                          {section.label}
                        </Text>
                      </Anchor>
                    </Paper>
                  ))}
                </Stack>
              </Stack>
            </Paper>
          </Container>

          <div id="household">
            <HouseholdInternetSection {...analytics.household} />
          </div>

          <div id="mobile-access">
            <MobileAccessSection {...analytics.mobileAccess} />
          </div>

          <div id="mobile-usage">
            <MobileUsageSection {...analytics.mobileUsage} />
          </div>

          <div id="weekly-usage">
            <WeeklyUsageSection {...analytics.weeklyUsage} />
          </div>

          <div id="online-safety">
            <OnlineSafetySection {...analytics.onlineSafety} />
          </div>

          <div id="next-steps">
            <ConclusionSection />
          </div>
        </div>

        {/* Back to Top Button */}
        <Affix position={{ bottom: 30, right: 30 }}>
          <Transition transition="slide-up" mounted={scroll.y > 300}>
            {(transitionStyles) => (
              <Button
                leftSection={<IconArrowUp size={20} />}
                style={transitionStyles}
                onClick={scrollToTop}
                size="lg"
                radius="xl"
                variant="filled"
                color="blue"
                styles={{
                  root: {
                    paddingLeft: 20,
                    paddingRight: 24,
                    boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
                  },
                }}
              >
                Back to Top
              </Button>
            )}
          </Transition>
        </Affix>
      </main>
    </div>
  );
}
