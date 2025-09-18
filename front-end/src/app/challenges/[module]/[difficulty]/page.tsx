// src/app/challenge/[module]/[difficulty]/page.tsx

"use client";

import { Container, Text } from "@mantine/core";
import classes from "../../../css/HeroTitle.module.css";
import { useParams } from "next/navigation";
import { TextGamePanel } from "@/app/components/TextGame";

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
      <main style={{ flex: 1 }}>
        <Container size={1400} className={classes.inner}>
          <h1 className={classes.title}>
            <Text
              component="span"
              variant="gradient"
              gradient={{ from: "orange", to: "red" }}
              inherit
            >
              {displayModule} - {displayDifficulty}
            </Text>
            <Text className={classes.description} c="dimmed">
              You're working on the {displayDifficulty} challenges for the{" "}
              {displayModule} module.
            </Text>
          </h1>

          <TextGamePanel module={safeModule} difficulty={safeDifficulty} />
        </Container>
      </main>
    </div>
  );
}
