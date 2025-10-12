/**
 * @fileoverview Tutorial mode page for Robo-Detective challenges.
 *
 * @remarks
 * This client component reads the dynamic `module` segment from the App Router,
 * validates it, and renders the corresponding tutorial game panel in a guided,
 * low-pressure mode. The UI includes breadcrumb-like navigation buttons,
 * a “Tutorial Mode” badge, and a responsive title with Jua font styling.
 *
 * Supported modules:
 * - `"M-TEXT"` → {@link TextGamePanel} (difficulty `"tutorial"`)
 * - `"M-IMAGES"` → {@link TextGamePanel} (difficulty `"tutorial"`)
 * - `"M-PASS"` → {@link PasswordGamePanel} (difficulty `"tutorial"`)
 *
 * Fallback behavior:
 * - If the route param is missing/invalid, defaults to `"M-TEXT"`.
 */
"use client";

import { Container, Group, Text, Title, Stack, Badge } from "@mantine/core";
import { useParams } from "next/navigation";
import { Jua } from "next/font/google";
import BackNavButton from "@/app/components/lessonButtons/backNavButton";
import { IconHome, IconTarget } from "@tabler/icons-react";
import { useMediaQuery } from "@mantine/hooks";
import { TextGamePanel } from "@/app/components/TextGame";
import { PasswordGamePanel } from "@/app/components/PasswordGame";

const jua = Jua({ subsets: ["latin"], weight: "400", display: "swap" });


/**
 * Tutorial page for the selected learning module.
 *
 * @remarks
 * - Reads the `[module]` segment via {@link useParams}.
 * - Coerces potential string[] to string (App Router behavior).
 * - Validates against allowed modules, defaulting to `"M-TEXT"`.
 * - Renders the appropriate panel with `difficulty="tutorial"`.
 *
 * @returns The rendered Tutorial page.
 */
export default function TutorialPage() {
  const params = useParams();
  const mobile = useMediaQuery("(max-width: 768px)");

  let moduleParam = params.module;
  const module = Array.isArray(moduleParam) ? moduleParam[0] : moduleParam;

  const allowedModules = ["M-TEXT", "M-IMAGES", "M-PASS"];
  const safeModule: string = allowedModules.includes(module ?? "")
    ? module!
    : "M-TEXT";

  const displayModule = (() => {
    switch (safeModule) {
      case "M-PASS":
        return "Password Strength";
      case "M-TEXT":
        return "Text Detection";
      case "M-IMAGES":
        return "Image Detection";
      default:
        return "Module";
    }
  })();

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
            radius="md"
            variant="gradient"
            gradient={{ from: "#FCD34D", to: "#F59E0B", deg: 135 }}
            style={{
              fontSize: mobile ? "0.9rem" : "1rem",
              fontWeight: 600,
              padding: "12px 24px",
              boxShadow: "0 4px 12px rgba(251, 191, 36, 0.4)",
            }}
          >
            🎓 Tutorial Mode
          </Badge>

          <Title
            order={1}
            className={jua.className}
            style={{
              fontSize: mobile ? "2rem" : "2.75rem",
              fontWeight: 400,
              background: "linear-gradient(135deg, #F59E0B 0%, #D97706 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              textAlign: "center",
            }}
          >
            {displayModule} Tutorial
          </Title>

          <Text
            size={mobile ? "md" : "lg"}
            c="#64748B"
            fw={500}
            ta="center"
            maw={600}
            px="md"
          >
            Practice with 10 questions to learn the basics!
          </Text>
        </Stack>

        {(safeModule === "M-TEXT" || safeModule === "M-IMAGES") && (
          <TextGamePanel module={safeModule} difficulty="tutorial" />
        )}

        {safeModule === "M-PASS" && (
          <PasswordGamePanel module={safeModule} difficulty="tutorial" />
        )}
      </Container>
    </main>
  );
}
