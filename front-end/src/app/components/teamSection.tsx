// ================================================================
// front-end/src/app/components/teamSection.tsx
// ================================================================

"use client";

import {
  Paper,
  Group,
  Stack,
  Text,
  Title,
  Box,
  Badge,
  Container,
  ActionIcon,
  Tooltip,
} from "@mantine/core";
import {
  IconBrandGithub,
  IconBrandLinkedin,
  IconWorld,
  IconBrandYoutube,
  IconBrandInstagram,
  IconBrandTwitter,
  IconBrandReddit,
  IconBrandDiscord,
  IconArticle,
} from "@tabler/icons-react";
import { Jua } from "next/font/google";
import { useState } from "react";

const jua = Jua({ subsets: ["latin"], weight: "400", display: "swap" });

type SocialLinks = {
  github?: string;
  linkedin?: string;
  portfolio?: string;
  blog?: string;
  youtube?: string;
  instagram?: string;
  twitter?: string;
  reddit?: string;
  discord?: string;
};

type Member = {
  name: string;
  role: string;
  bio: string;
  color: string;
  socials?: SocialLinks;
};

const team: Member[] = [
  {
    name: "Pranav",
    role: "Cybersecurity Specialist & Full-Stack Dev",
    bio: "Our security mastermind who keeps your data safer than his allergy meds keep him from mushrooms. Juggles frontend, backend, cloud hosting, and pen testing like a motorsport pit crew. Recently won his first UNO game ever and hasn't stopped celebrating since.",
    color: "#3B82F6",
    socials: {
      github: "https://github.com/Pranav-coder88",
      linkedin: "https://www.linkedin.com/in/pranav-49a5bb195/",
      youtube: "https://www.youtube.com/@Agent-ln3bm",
      portfolio: "https://pranav-portfolio-azure.vercel.app/",
      blog: "https://phantom-shadows.pages.dev/",
    },
  },
  {
    name: "Jay Matthews",
    role: "Frontend Specialist & UI Designer",
    bio: "The Figma wizard behind every pixel you see. Self-proclaimed 'King of Pool' and former 'Alleged King of UNO' (title revoked after losing 4 games in a row). When he's not perfecting UI components, he's perfecting his excuses for that UNO losing streak.",
    color: "#F59E0B",
    socials: {
      linkedin: "https://www.linkedin.com/in/jay-matthews-219a40381/",
    },
  },
  {
    name: "Vaughan Bunt",
    role: "Testing & Middleware Specialist",
    bio: "Our bug-hunting champion who reinstalls his OS for fun (seriously, who does that?). Manages all our tests and somehow always breaks his network manager in his free time. If your child's learning experience runs smoothly, thank Vaughan's slightly chaotic debugging methods.",
    color: "#8B5CF6",
    socials: {
      linkedin: "https://www.linkedin.com/in/vaughan-bunt-83962b23a/",
    },
  },
  {
    name: "Sejal Ahuja",
    role: "Database Architect",
    bio: "The shortest team member with the biggest database. Works 25/7 (yes, that's possible in her world), survives on zero food and sleep, and somehow manages constantly changing requirements with a smile. Has a mysterious evil side that only surfaces during late-night debugging sessions.",
    color: "#EC4899",
    socials: {},
  },
  {
    name: "Alicia Zhao",
    role: "Data Science Specialist",
    bio: "Our tallest team member and analytics mastermind. Wrangles data like a rodeo champion and turns complex numbers into beautiful insights. Designed the entire analytics dashboard while secretly judging everyone's Coldplay music taste. Still undefeated in UNO (Jay's still recovering).",
    color: "#10B981",
    socials: {
      linkedin: "https://www.linkedin.com/in/alicia-zhao-au/",
    },
  },
];

const socialIcons: Record<keyof SocialLinks, { icon: any; label: string }> = {
  github: { icon: IconBrandGithub, label: "GitHub" },
  linkedin: { icon: IconBrandLinkedin, label: "LinkedIn" },
  portfolio: { icon: IconWorld, label: "Portfolio" },
  blog: { icon: IconArticle, label: "Blog" },
  youtube: { icon: IconBrandYoutube, label: "YouTube" },
  instagram: { icon: IconBrandInstagram, label: "Instagram" },
  twitter: { icon: IconBrandTwitter, label: "Twitter" },
  reddit: { icon: IconBrandReddit, label: "Reddit" },
  discord: { icon: IconBrandDiscord, label: "Discord" },
};

export default function TeamSection() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  return (
    <section
      style={{
        backgroundColor: "#FAFBFC",
        padding: "100px 0",
      }}
    >
      <Container size="xl">
        <Box style={{ textAlign: "center", marginBottom: "70px" }}>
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
          <Text
            size="xl"
            c="#6B7280"
            style={{ maxWidth: "600px", margin: "0 auto" }}
          >
            The humans behind Robo Detective
          </Text>
        </Box>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(380px, 1fr))",
            gap: "28px",
            maxWidth: "1400px",
            margin: "0 auto",
          }}
        >
          {team.map((member, idx) => (
            <Paper
              key={member.name}
              radius="lg"
              p="xl"
              onMouseEnter={() => setHoveredCard(idx)}
              onMouseLeave={() => setHoveredCard(null)}
              style={{
                backgroundColor: "white",
                border: "1px solid #E5E7EB",
                transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                transform:
                  hoveredCard === idx ? "translateY(-6px)" : "translateY(0)",
                boxShadow:
                  hoveredCard === idx
                    ? "0 20px 40px rgba(0, 0, 0, 0.08)"
                    : "0 2px 8px rgba(0, 0, 0, 0.04)",
                position: "relative",
                overflow: "hidden",
              }}
            >
              <Stack gap="md">
                {/* Header with initial avatar */}
                <Group gap="md" align="center">
                  <Box
                    style={{
                      width: "64px",
                      height: "64px",
                      borderRadius: "16px",
                      backgroundColor: member.color,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                      transition: "transform 0.3s ease",
                      transform:
                        hoveredCard === idx ? "scale(1.05)" : "scale(1)",
                    }}
                  >
                    <Text
                      className={jua.className}
                      style={{
                        fontSize: "28px",
                        color: "white",
                        lineHeight: 1,
                      }}
                    >
                      {member.name.charAt(0)}
                    </Text>
                  </Box>

                  <Stack gap={4} style={{ flex: 1 }}>
                    <Text
                      className={jua.className}
                      style={{
                        fontSize: "22px",
                        color: "#1F2937",
                        lineHeight: 1.2,
                      }}
                    >
                      {member.name}
                    </Text>
                    <Badge
                      variant="light"
                      size="md"
                      style={{
                        backgroundColor: `${member.color}15`,
                        color: member.color,
                        fontWeight: 500,
                        textTransform: "none",
                        width: "fit-content",
                      }}
                    >
                      {member.role}
                    </Badge>
                  </Stack>
                </Group>

                {/* Bio */}
                <Text size="sm" c="#6B7280" style={{ lineHeight: 1.7 }}>
                  {member.bio}
                </Text>

                {/* Social links */}
                {member.socials && Object.keys(member.socials).length > 0 && (
                  <Group
                    gap="xs"
                    style={{
                      paddingTop: "8px",
                      borderTop: "1px solid #F3F4F6",
                    }}
                  >
                    {Object.entries(member.socials).map(([platform, url]) => {
                      const iconData =
                        socialIcons[platform as keyof SocialLinks];
                      if (!url || !iconData) return null;
                      const IconComponent = iconData.icon;

                      return (
                        <Tooltip
                          key={platform}
                          label={iconData.label}
                          position="bottom"
                          withArrow
                        >
                          <ActionIcon
                            component="a"
                            href={url}
                            target="_blank"
                            rel="noopener noreferrer"
                            variant="light"
                            size="lg"
                            radius="md"
                            style={{
                              backgroundColor: `${member.color}10`,
                              color: member.color,
                              transition: "all 0.2s ease",
                            }}
                            styles={{
                              root: {
                                "&:hover": {
                                  backgroundColor: member.color,
                                  color: "white",
                                  transform: "translateY(-2px)",
                                },
                              },
                            }}
                          >
                            <IconComponent size={18} stroke={1.5} />
                          </ActionIcon>
                        </Tooltip>
                      );
                    })}
                  </Group>
                )}
              </Stack>
            </Paper>
          ))}
        </div>
      </Container>
    </section>
  );
}
