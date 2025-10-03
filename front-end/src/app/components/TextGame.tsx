"use client";

import { useState, useEffect } from "react";
import { Carousel } from "@mantine/carousel";
import type { EmblaCarouselType } from "embla-carousel";
import "@mantine/core/styles.css";
import "@mantine/carousel/styles.css";

import {
  Button,
  Paper,
  Text,
  useMantineTheme,
  Group,
  Stack,
  Title,
  Badge,
} from "@mantine/core";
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
      <Paper p={mobile ? "sm" : "lg"}>
        <TextGameCard imageOrText={item.TextContent} />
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
      console.log(ai, child_id, challenge_id, module_id, question_number);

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
    <Paper
      shadow="xl"
      radius="xl"
      p={mobile ? "md" : "xl"}
      style={{
        background: "linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)",
        minHeight: "500px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
      }}
    >
      {!started ? (
        <Group justify="center">
          <Text>Loading Game...</Text>
        </Group>
      ) : !finished ? (
        <>
          <Group
            justify="center"
            align="center"
            my={20}
            px={mobile ? "xs" : "md"}
          >
            <Title
              order={3}
              c="black"
              style={{ fontWeight: 700, letterSpacing: 1 }}
            >
              Score:{" "}
              <Badge
                color="yellow"
                variant="filled"
                size="xl"
                style={{ color: "red" }}
              >
                {score}
              </Badge>
            </Title>
          </Group>

          <Carousel
            getEmblaApi={setEmbla}
            slideGap={mobile ? "sm" : "md"}
            emblaOptions={{
              align: "center",
              dragFree: false,
              slidesToScroll: 1,
              loop: false,
            }}
            withControls={false}
          >
            {slides}
          </Carousel>

          <Group justify="space-around" mt={20} className={classes.footer}>
            <Button
              className={classes.button}
              onClick={() => {
                if (childId != null) {
                  const currentData = slidesData[currentSlide];
                  handleGuess(
                    true,
                    childId,
                    gameID,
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
                    gameID,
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
        <Stack
          gap="xl"
          align="center"
          justify="center"
          style={{ flexGrow: 1, color: "white" }}
        >
          <Title order={2}>🎉 Challenge Complete! 🎉</Title>
          <Text component="div" ta="center" size="lg" w={600}>
            Well done! You scored:{" "}
            <Badge size="lg" color="yellow">
              {score} points
            </Badge>
          </Text>

          <Button
            className={classes.button}
            onClick={returnToMenu}
            size={mobile ? "md" : "lg"}
            radius="xl"
            color="dark"
            variant="filled"
            style={{ minWidth: 220 }}
          >
            Return To Challenge Selection
          </Button>
        </Stack>
      )}
    </Paper>
  );
}
