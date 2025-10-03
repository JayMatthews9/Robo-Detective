"use client";

import { Container, Group, Text, Title } from "@mantine/core";
import classes from "../../../css/HeroTitle.module.css";
import mainStyle from "../../../css/ModuleMainStyle.module.css";
import { useParams } from "next/navigation";
import { TextGamePanel } from "@/app/components/TextGame";
import { Jua } from "next/font/google";
import BackNavButton from "@/app/components/lessonButtons/backNavButton";
import { PasswordGamePanel } from "@/app/components/PasswordGame";
import { IconHome, IconInfoSquare } from "@tabler/icons-react";

const jua = Jua({ subsets: ["latin"], weight: "400", display: "swap" });

export default function ChallengeDifficultyPage() {
  const params = useParams();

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
  const safeDifficulty: string = allowedDifficulties.includes(difficulty ?? "")
    ? difficulty!
    : "easy";

  // Format module name for display
  const displayModule = (() => {
    switch (safeModule) {
      case "M-PASS":
        return "Password Strength";
      case "M-TEXT":
        return "Text";
      case "M-IMAGES":
        return "Images";
      default:
        return "Module";
    }
  })();

  const displayDifficulty =
    safeDifficulty.charAt(0).toUpperCase() + safeDifficulty.slice(1);

  return (
    <div style={{ display: "flex", flex: 1 }}>
      <main className={mainStyle.mainModule}>
        <Container size={1400} className={classes.inner}>
          <Group
            justify="flex-start"
            align="center"
            m={10}
            mx={50}
            p="md"
            mb="lg"
          >
            <BackNavButton
              navigateTo="/modulePage"
              label="Module"
              color="blue"
              leftIcon={<IconHome size={24} stroke={2} />}
              size="xl"
            />
            <BackNavButton
              label="Challenges"
              leftIcon={<IconInfoSquare size={24} stroke={2} />}
              size="xl"
            />
          </Group>

          <Title
            order={1}
            className={jua.className}
            style={{
              fontSize: "2.75rem",
              fontWeight: 400,
              color: "var(--mantine-color-roboBlue-6, #1c7ed6)",
              flexGrow: 1,
              textAlign: "center",
              marginRight: "3rem",
            }}
          >
            {displayModule} - {displayDifficulty}
          </Title>

          <Text
            className={classes.description}
            c="dimmed"
            style={{ textAlign: "center" }}
          >
            You're working on the {displayDifficulty} challenges for the{" "}
            {displayModule} module.
          </Text>

          {/* Conditionally render game panels */}
          {(safeModule === "M-TEXT" || safeModule === "M-IMAGES") && (
            <TextGamePanel module={safeModule} difficulty={safeDifficulty} />
          )}

          {safeModule === "M-PASS" && (
            <PasswordGamePanel
              module={safeModule}
              difficulty={safeDifficulty}
            />
          )}
        </Container>
      </main>
    </div>
  );
}
