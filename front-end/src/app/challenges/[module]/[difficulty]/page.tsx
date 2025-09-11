// src/app/challenge/[module]/[difficulty]/page.tsx

"use client";

import { useState, useEffect } from "react";
import { Container, Text } from "@mantine/core";
import classes from "../../../css/HeroTitle.module.css";
import { ArticlesCardsGrid } from "../../../components/module-challenege-cards/cards";
import { useParams } from "next/navigation";
import { TextGamePanel } from "@/app/components/TextGame";

export default function ChallengeDifficultyPage() {
  const params = useParams();

  // Pull from params
  let moduleParam = params.module;
  let difficultyParam = params.difficulty;

  // Narrow possible types to string
  const module = Array.isArray(moduleParam) ? moduleParam[0] : moduleParam;
  const difficulty = Array.isArray(difficultyParam)
    ? difficultyParam[0]
    : difficultyParam;

  // Validate
  const allowedModules = ["text", "image", "passwords"];
  const allowedDifficulties = ["easy", "medium", "hard"];

  // Fallback if invalid or undefined
  const safeModule: string = allowedModules.includes(module ?? "")
    ? module!
    : "text";
  const safeDifficulty: string = allowedDifficulties.includes(difficulty ?? "")
    ? difficulty!
    : "easy";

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
              {safeModule} - {safeDifficulty}
            </Text>{" "}
            <Text className={classes.description} c="dimmed">
              You're working on the {safeDifficulty} challenges for the{" "}
              {safeModule} module.
            </Text>
          </h1>
          <TextGamePanel module={safeModule} difficulty={safeDifficulty} />
        </Container>
      </main>
    </div>
  );
}
