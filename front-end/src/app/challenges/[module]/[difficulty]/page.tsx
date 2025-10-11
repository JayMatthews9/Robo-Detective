/**
 * @fileoverview Challenge difficulty page for the Robo-Detective learning module.
 *
 * @remarks
 * This client component reads the dynamic route params (`module`, `difficulty`)
 * from the Next.js App Router, normalizes/validates them, and renders the
 * corresponding game panel:
 *
 * - `M-TEXT` / `M-IMAGES` → {@link TextGamePanel}
 * - `M-PASS` → {@link PasswordGamePanel}
 *
 * The page also displays difficulty metadata (badge color/gradient and star
 * count) and responsive headings using the Jua font. Navigation buttons allow
 * quick return to the modules list and challenge hub.
 *
 * Accepted values:
 * - Modules: `"M-TEXT" | "M-IMAGES" | "M-PASS"`
 * - Difficulty: `"easy" | "medium" | "hard"`
 */

"use client";

import { Container, Group, Text, Title, Stack, Badge } from "@mantine/core";
import { useParams } from "next/navigation";
import { TextGamePanel } from "@/app/components/TextGame";
import { Jua } from "next/font/google";
import BackNavButton from "@/app/components/lessonButtons/backNavButton";
import { PasswordGamePanel } from "@/app/components/PasswordGame";
import { IconHome, IconTarget, IconStar } from "@tabler/icons-react";
import { useMediaQuery } from "@mantine/hooks";

const jua = Jua({ subsets: ["latin"], weight: "400", display: "swap" });



/**
 * Challenge difficulty page component.
 *
 * @remarks
 * - Reads `module` and `difficulty` from URL params using {@link useParams}.
 * - Coerces array params to strings (App Router may provide arrays).
 * - Validates against allowed values and falls back to `"M-TEXT"` / `"easy"`.
 * - Renders the appropriate game panel with the normalized parameters.
 *
 * @returns The rendered challenge page for the selected module and difficulty.
 */
export default function ChallengeDifficultyPage() {
  const params = useParams();
  const mobile = useMediaQuery("(max-width: 768px)");

  // Pull from params
  let moduleParam = params.module;
  let difficultyParam = params.difficulty;

  // Normalize to string
  const module = Array.isArray(moduleParam) ? moduleParam[0] : moduleParam;
  const difficulty = Array.isArray(difficultyParam)
    ? difficultyParam[0]
    : difficultyParam;

  // Validate
  const allowedModules = ["M-TEXT", "M-IMAGES", "M-PASS"];
  const allowedDifficulties = ["easy", "medium", "hard"];

  const safeModule: string = allowedModules.includes(module ?? "")
    ? module!
    : "M-TEXT";
  const rawDifficulty = Array.isArray(difficultyParam)
    ? difficultyParam[0]
    : difficultyParam;

  const baseDifficulty = rawDifficulty?.split("-")[0]; // Get part before hyphen

  const safeDifficulty: string = allowedDifficulties.includes(
    baseDifficulty ?? ""
  )
    ? baseDifficulty!
    : "easy";

  // Format module name for display
  const displayModule = (() => {
    switch (safeModule) {
      case "M-PASS":
        return "Password Power Challenge";
      case "M-TEXT":
        return "Real or Robot? (Text)";
      case "M-IMAGES":
        return "Spot the Bot! (Images)";
      default:
        return "Fun with AI";
    }
  })();

  const displayDifficulty =
    safeDifficulty.charAt(0).toUpperCase() + safeDifficulty.slice(1);

  // Get difficulty color and icon count
  const getDifficultyStyle = (diff: string) => {
    switch (diff) {
      case "easy":
        return {
          color: "#10B981",
          gradient: "linear-gradient(135deg, #10B981 0%, #059669 100%)",
          stars: 1,
        };
      case "medium":
        return {
          color: "#F59E0B",
          gradient: "linear-gradient(135deg, #F59E0B 0%, #D97706 100%)",
          stars: 2,
        };
      case "hard":
        return {
          color: "#EF4444",
          gradient: "linear-gradient(135deg, #EF4444 0%, #DC2626 100%)",
          stars: 3,
        };
      default:
        return {
          color: "#3B82F6",
          gradient: "linear-gradient(135deg, #3B82F6 0%, #2563EB 100%)",
          stars: 1,
        };
    }
  };

  const difficultyStyle = getDifficultyStyle(safeDifficulty);

  return (
    <main
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(180deg, #F0F9FF 0%, #E0F2FE 50%, #F0FEFF 100%)",
        paddingTop: "2rem",
        paddingBottom: "4rem",
      }}
    >
      <Container size={1400} px="xl">
        <Group justify="flex-start" gap={mobile ? "sm" : "md"} mb="lg" mt="md">
          <BackNavButton
            navigateTo="/modulePage"
            label="Modules"
            color="#3B82F6"
            leftIcon={<IconHome size={24} stroke={2} />}
            size="xl"
          />
          <BackNavButton
            label="Challenges"
            leftIcon={<IconTarget size={24} stroke={2} />}
            size="xl"
          />
        </Group>

        <Stack align="center" gap="md" mb={mobile ? "lg" : "xl"}>
          <Badge
            size="xl"
            radius="xl"
            variant="gradient"
            gradient={{
              from: difficultyStyle.color,
              to: difficultyStyle.color,
              deg: 135,
            }}
            p={10}
            m={7}
            leftSection={
              <Group gap={2}>
                {Array.from({ length: difficultyStyle.stars }).map((_, i) => (
                  <IconStar key={i} size={14} fill="white" />
                ))}
              </Group>
            }
            style={{
              fontSize: mobile ? "0.9rem" : "1rem",
              fontWeight: 600,
              padding: "12px 20px",
              boxShadow: `0 4px 12px ${difficultyStyle.color}40`,
            }}
          >
            {displayDifficulty} Level
          </Badge>

          <Title
            order={1}
            className={jua.className}
            style={{
              fontSize: mobile ? "2rem" : "2.75rem",
              fontWeight: 400,
              background: difficultyStyle.gradient,
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              textAlign: "center",
            }}
          >
            {displayModule}
          </Title>

          <Text
            size={mobile ? "md" : "lg"}
            c="#64748B"
            fw={500}
            ta="center"
            maw={600}
            px="md"
          >
            You're playing the {displayDifficulty.toLowerCase()} challenge. Can
            you spot what's AI and what's real?
          </Text>
        </Stack>

        {/* Conditionally render game panels */}
        {(safeModule === "M-TEXT" || safeModule === "M-IMAGES") && (
          <TextGamePanel module={safeModule} difficulty={safeDifficulty} />
        )}

        {safeModule === "M-PASS" && (
          <PasswordGamePanel module={safeModule} difficulty={safeDifficulty} />
        )}
      </Container>
    </main>
  );
}
