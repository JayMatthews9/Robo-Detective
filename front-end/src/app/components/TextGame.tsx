// src/app/components/TextGame.tsx

"use client";

import { useState, useEffect } from "react";
import { Carousel } from "@mantine/carousel";
import type { EmblaCarouselType } from "embla-carousel";
import "@mantine/core/styles.css";
import "@mantine/carousel/styles.css";

import { Button, Paper, Text, useMantineTheme, Group } from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
import { TextGameCard } from "./TextGameCard";
import classes from "../css/CarouselCard.module.css";

interface SlideData {
  QuestionOrder: number;
  TextContent: string;
  ChallengeID: number;
}

interface TextGamePanelProps {
  module: string;
  difficulty: string;
}

export function TextGamePanel({ module, difficulty }: TextGamePanelProps) {
  const theme = useMantineTheme();
  const mobile = useMediaQuery(`(max-width: ${theme.breakpoints.sm})`);

  const [slidesData, setSlidesData] = useState<SlideData[]>([]);
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);
  const [score, setScore] = useState(0);
  const [embla, setEmbla] = useState<EmblaCarouselType | null>(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = slidesData.map((item) => (
    <Carousel.Slide key={item.QuestionOrder}>
      <Paper shadow="sm" p="md" withBorder>
        <TextGameCard
          text={item.TextContent}
          image="https://images.unsplash.com/photo-1508193638397-1c4234db14d8?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&q=80"
        />
      </Paper>
    </Carousel.Slide>
  ));

  async function handleGuess(
    ai: boolean,
    child_id: number,
    challenge_id: number,
    module_id: number,
    question_number: number
  ) {
    try {
      const res = await fetch(
        "http://localhost:8080/api/textgame/guess?game_id=1",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            child_id,
            challenge_id,
            module_id,
            question_number,
            ai,
          }),
        }
      );

      const result = await res.json();
      setScore(result.totalPoints || result.score || 0);

      if (embla) {
        const lastIndex = slidesData.length - 1;
        const hasNext = embla.canScrollNext();

        if (!result.finished) {
          if (hasNext) {
            const nextIndex = currentSlide + 1;
            embla.scrollTo(nextIndex);
            setCurrentSlide(nextIndex);
          }
          setFinished(false);
        } else {
          if (currentSlide === lastIndex) {
            setFinished(true);
          } else {
            embla.scrollTo(lastIndex);
            setCurrentSlide(lastIndex);
            setFinished(true);
          }
        }
      } else {
        setFinished(result.finished);
      }
    } catch (err) {
      console.error(err);
    }
  }

  async function getTextGame() {
    try {
      const res = await fetch(
        // `http://localhost:3000/api/textgame?game_id=1&module=${module}&difficulty=${difficulty}`
        "http://localhost:8080/api/textgame?game_id=1",
        {
          method: "GET",
          headers: { "Content-Type": "application/json" },
        }
      );

      const result = await res.json();

      setSlidesData(result);
      setScore(result.score || 0);
      setFinished(result.finished || false);
      setCurrentSlide(result.slide || 0);
      setStarted(true);
    } catch (err) {
      console.error(err);
    }
  }

  async function returnToMenu() {
    try {
      await fetch("http://localhost:8080/api/textgame/end", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      });

      setStarted(false);
      setFinished(false);
      setCurrentSlide(0);
      setSlidesData([]);
      setScore(0);
    } catch (err) {
      console.error(err);
    }
  }

  // 👇 Auto start the game on mount
  useEffect(() => {
    getTextGame();
  }, []);

  return (
    <Paper shadow="md" radius="md" p="xl">
      {!started ? (
        <Group justify="center">
          <Text>Loading Game...</Text>
        </Group>
      ) : !finished ? (
        <>
          <Group justify="center" mb="md">
            <Text size="lg" fw={500}>
              Current Score: {score}
            </Text>
          </Group>

          <Carousel
            getEmblaApi={setEmbla}
            slideSize="100%"
            slideGap="md"
            emblaOptions={{ align: "center", slidesToScroll: 1, loop: false }}
            withControls={false}
            withIndicators
          >
            {slides}
          </Carousel>

          <Group justify="space-around" className={classes.footer}>
            <Button
              className={classes.button}
              onClick={() => {
                const currentData = slidesData[currentSlide];
                handleGuess(
                  true,
                  1,
                  currentData.ChallengeID,
                  1,
                  currentData.QuestionOrder
                );
              }}
              color="red"
              radius="md"
              disabled={finished}
            >
              AI
            </Button>

            <Button
              className={classes.button}
              onClick={() => {
                const currentData = slidesData[currentSlide];
                handleGuess(
                  false,
                  1,
                  currentData.ChallengeID,
                  1,
                  currentData.QuestionOrder
                );
              }}
              color="green"
              radius="md"
              disabled={finished}
            >
              Not AI
            </Button>
          </Group>
        </>
      ) : (
        <Group justify="center">
          <h3>Module Complete!</h3>
          <p>Well done! You scored: {score} points!</p>
          <Button
            className={classes.button}
            onClick={returnToMenu}
            color="blue"
            radius="md"
          >
            Return To Game Selection
          </Button>
        </Group>
      )}
    </Paper>
  );
}
