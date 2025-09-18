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
import { useParams, useRouter } from "next/navigation";
import { useChild } from "../context/ChildContext";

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
  const router = useRouter(); // <-- router for redirection

  const { childId } = useChild();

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
    module_id: string,
    question_number: number
  ) {
    try {
      const res = await fetch("http://localhost:8080/api/game/guess", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ai,
          child_id,
          challenge_id,
          module_id,
          question_number,
        }),
      });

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

  const params = useParams();

  // Normalize module
  const game_module = Array.isArray(params.module)
    ? params.module[0]
    : params.module ?? "";

  // Normalize difficulty param (optional, only for displayOrder/game_id)
  const game_param = Array.isArray(params.difficulty)
    ? params.difficulty[0]
    : params.difficulty ?? "";
  const gameID = game_param.split("-")[1]
    ? Number(game_param.split("-")[1])
    : 1; // fallback to 1

  async function getTextGame() {
    try {
      const res = await fetch("http://localhost:8080/api/game", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          game_id: gameID,
          module: game_module,
        }),
      });

      if (!res.ok) throw new Error(`Failed to fetch game: ${res.statusText}`);

      const result = await res.json();

      setSlidesData(result);
      setScore(result.score || 0);
      setFinished(result.finished || false);
      setCurrentSlide(result.slide || 0);
      setStarted(true);
    } catch (err) {
      console.error("Error fetching game:", err);
    }
  }

  async function returnToMenu() {
    try {
      // await fetch("http://localhost:8080/api/textgame/end", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      // });

      // Redirect to challenges page for the current module
      router.push(`/challenges/${game_module}`);
    } catch (err) {
      console.error(err);
    }
  }

  // Auto start the game on mount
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
                if (childId != null) {
                  const currentData = slidesData[currentSlide];
                  handleGuess(
                    true,
                    childId,
                    currentData.ChallengeID,
                    game_module,
                    currentData.QuestionOrder
                  );
                }
              }}
              color="red"
              radius="md"
              disabled={finished || childId == null}
            >
              AI
            </Button>

            <Button
              className={classes.button}
              onClick={() => {
                if (childId != null) {
                  const currentData = slidesData[currentSlide];
                  handleGuess(
                    false,
                    childId,
                    currentData.ChallengeID,
                    game_module,
                    currentData.QuestionOrder
                  );
                }
              }}
              color="green"
              radius="md"
              disabled={finished || childId == null}
            >
              Not AI
            </Button>
          </Group>
        </>
      ) : (
        <Group direction="column" align="center">
          <Text size="xl" fw={700}>
            Module Complete!
          </Text>
          <Text>Well done! You scored: {score} points!</Text>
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
