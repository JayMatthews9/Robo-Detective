// src/app/challenge/[module]/[difficulty]/page.tsx

"use client";

import { Container, Group, Text, Title } from "@mantine/core";
import classes from "../../../css/HeroTitle.module.css";
import mainStyle from "../../../css/ModuleMainStyle.module.css"
import { useParams } from "next/navigation";
import { TextGamePanel } from "@/app/components/TextGame";
import { Jua } from "next/font/google";
import BackNavButton from "@/app/components/lessonButtons/backNavButton";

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
  const allowedModules = ["M-TEXT", "M-IMAGES", "M-PASSWORD"];
  const allowedDifficulties = ["easy", "medium", "hard"];

  const safeModule: string = allowedModules.includes(module ?? "")
    ? module!
    : "M-TEXT";
  const safeDifficulty: string = allowedDifficulties.includes(difficulty ?? "")
    ? difficulty!
    : "easy";

  // Remove "M-" and capitalize properly
  const formattedModule = safeModule.replace(/^M-/, "").replace(/_/g, " ");
  const displayModule = formattedModule
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(" ");

  const displayDifficulty =
    safeDifficulty.charAt(0).toUpperCase() + safeDifficulty.slice(1);

  return (
    <div style={{ display: "flex", flex: 1 }}>
      <main className={mainStyle.mainModule}>
        <Container size={1400} className={classes.inner}>
          <Group justify="space-between" align="center" mb="sm">
            <BackNavButton color="roboTurquoise.4"/>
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
            <Text className={classes.description} c="dimmed" style={{textAlign: "center"}}>
              You're working on the {displayDifficulty} challenges for the{" "}
              {displayModule} module.
            </Text>

          <TextGamePanel module={safeModule} difficulty={safeDifficulty} />
        </Container>
      </main>
    </div>
  );
}
