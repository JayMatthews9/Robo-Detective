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
  Progress,
  Box,
  Container,
  Transition,
  RingProgress,
} from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
import { TextGameCard } from "./TextGameCard";
import { useParams, useRouter } from "next/navigation";
import { useChild } from "../context/ChildContext";
import {
  IconRobot,
  IconUser,
  IconSparkles,
  IconTrophy,
  IconAlertCircle,
} from "@tabler/icons-react";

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
  const router = useRouter();

  const { childId } = useChild();

  const [slidesData, setSlidesData] = useState<SlideData[]>([]);
  const [started, setStarted] = useState(false);
  const [finished, setFinished] = useState(false);
  const [score, setScore] = useState(0);
  const [embla, setEmbla] = useState<EmblaCarouselType | null>(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showFeedback, setShowFeedback] = useState(false);
  const [error, setError] = useState(false);
  const [countdown, setCountdown] = useState(10);

  // Determine if module is image-based
  const isImageModule = module.toLowerCase().includes("image");

  // Set colors based on module type
  const bgGradient = isImageModule
    ? "linear-gradient(135deg, #F0FDF4 0%, #DCFCE7 50%, #F0FDF4 100%)"
    : "linear-gradient(135deg, #F5F3FF 0%, #EDE9FE 50%, #F5F3FF 100%)";

  const borderColor = isImageModule ? "#DCFCE7" : "#EDE9FE";
  const progressColor = isImageModule ? "#10B981" : "#8B5CF6";
  const progressBg = isImageModule ? "#DCFCE7" : "#EDE9FE";
  const iconColor = isImageModule ? "#10B981" : "#8B5CF6";
  const feedbackColor = isImageModule ? "#10B981" : "#8B5CF6";
  const gradientFrom = isImageModule ? "#10B981" : "#8B5CF6";
  const gradientTo = isImageModule ? "#059669" : "#7C3AED";

  const params = useParams();

  const game_module = Array.isArray(params.module)
    ? params.module[0]
    : params.module ?? "";

  const game_param = Array.isArray(params.difficulty)
    ? params.difficulty[0]
    : params.difficulty ?? "";
  const gameID = game_param.split("-")[1]
    ? Number(game_param.split("-")[1])
    : 1;

  // Countdown timer for error state
  useEffect(() => {
    if (error && countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else if (error && countdown === 0) {
      router.push(`/challenges/${game_module}`);
    }
  }, [error, countdown, router, game_module]);

  const slides = slidesData.map((item) => (
    <Carousel.Slide key={item.QuestionOrder}>
      <Paper
        p="md"
        radius="lg"
        style={{
          backgroundColor: "white",
          border: `2px solid ${borderColor}`,
          minHeight: mobile ? "180px" : "200px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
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
      setShowFeedback(true);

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

      setTimeout(() => {
        setShowFeedback(false);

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
      }, 800);
    } catch (err) {
      console.error(err);
      setShowFeedback(false);
    }
  }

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

      // Check if we got valid data
      if (!result || !Array.isArray(result) || result.length === 0) {
        setError(true);
        return;
      }

      setSlidesData(result);
      setScore(result.score || 0);
      setFinished(result.finished || false);
      setCurrentSlide(result.slide || 0);
      setStarted(true);
    } catch (err) {
      console.error("Error fetching game:", err);
      setError(true);
    }
  }

  async function returnToMenu() {
    try {
      router.push(`/challenges/${game_module}`);
    } catch (err) {
      console.error(err);
    }
  }

  useEffect(() => {
    getTextGame();
  }, []);

  const progressPercent =
    slidesData.length > 0 ? ((currentSlide + 1) / slidesData.length) * 100 : 0;

  // Error state
  if (error) {
    return (
      <Container size="md" px={mobile ? "md" : "lg"} py={mobile ? "md" : "lg"}>
        <Paper
          shadow="md"
          radius="xl"
          p={mobile ? "lg" : 40}
          style={{
            background: bgGradient,
            border: "1px solid rgba(255, 255, 255, 0.8)",
          }}
        >
          <Stack
            align="center"
            justify="center"
            gap="xl"
            style={{ minHeight: "400px" }}
          >
            <IconAlertCircle size={80} color="#F59E0B" />

            <Stack align="center" gap="md">
              <Title order={2} ta="center" c="gray.8">
                No Challenge Available
              </Title>
              <Text size="lg" c="gray.6" ta="center" maw={400}>
                We couldn't find any questions for this challenge right now.
              </Text>
            </Stack>

            <Box style={{ position: "relative" }}>
              <RingProgress
                size={120}
                thickness={8}
                sections={[{ value: (countdown / 10) * 100, color: iconColor }]}
                label={
                  <Text size="xl" fw={700} ta="center" c="gray.8">
                    {countdown}
                  </Text>
                }
              />
            </Box>

            <Text size="sm" c="gray.5" ta="center">
              Redirecting in {countdown} seconds...
            </Text>

            <Button
              onClick={returnToMenu}
              size="lg"
              radius="xl"
              style={{
                background: `linear-gradient(135deg, ${gradientFrom} 0%, ${gradientTo} 100%)`,
                minWidth: 240,
                height: 56,
                fontSize: "1.1rem",
                fontWeight: 600,
                boxShadow: `0 4px 12px ${
                  isImageModule
                    ? "rgba(16, 185, 129, 0.3)"
                    : "rgba(139, 92, 246, 0.3)"
                }`,
                transition: "all 0.2s ease",
              }}
            >
              Go Back Now
            </Button>
          </Stack>
        </Paper>
      </Container>
    );
  }

  return (
    <Container size="md" px={mobile ? "md" : "lg"} py={mobile ? "md" : "lg"}>
      <Paper
        shadow="md"
        radius="xl"
        p={mobile ? "lg" : 24}
        style={{
          background: bgGradient,
          border: "1px solid rgba(255, 255, 255, 0.8)",
        }}
      >
        {!started ? (
          <Stack align="center" justify="center" style={{ minHeight: "400px" }}>
            <IconSparkles size={48} color={iconColor} />
            <Text size="lg" fw={500} c="#475569">
              Loading your challenge...
            </Text>
          </Stack>
        ) : !finished ? (
          <Stack gap="md">
            {/* Progress Section */}
            <Group justify="space-between" mb="xs">
              <Text size="sm" fw={600} c="#64748B">
                Question {currentSlide + 1} of {slidesData.length}
              </Text>
              <Badge
                size="md"
                radius="md"
                variant="gradient"
                gradient={{ from: "#FCD34D", to: "#F59E0B", deg: 135 }}
                leftSection={<IconTrophy size={14} />}
                style={{
                  paddingLeft: 10,
                  paddingRight: 12,
                }}
              >
                {score} points
              </Badge>
            </Group>
            <Progress
              value={progressPercent}
              size="md"
              radius="xl"
              color={progressColor}
              style={{ backgroundColor: progressBg }}
            />

            {/* Question Carousel */}
            <Box my="xs">
              <Carousel
                getEmblaApi={setEmbla}
                slideGap="md"
                emblaOptions={{
                  align: "center",
                  dragFree: false,
                  slidesToScroll: 1,
                  loop: false,
                }}
                withControls={false}
                style={{ cursor: "default" }}
              >
                {slides}
              </Carousel>
            </Box>

            {/* Instruction Text */}
            <Text ta="center" size="lg" fw={600} c="#1e293b" mt="xs">
              Was this made by AI or by a human?
            </Text>

            {/* Answer Buttons */}
            <Group justify="center" gap={mobile ? "sm" : "md"}>
              <Button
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
                size="lg"
                radius="xl"
                leftSection={<IconRobot size={20} />}
                disabled={finished || childId == null || showFeedback}
                style={{
                  background:
                    "linear-gradient(135deg, #8B5CF6 0%, #7C3AED 100%)",
                  minWidth: mobile ? 130 : 160,
                  height: 50,
                  fontSize: "1.05rem",
                  fontWeight: 600,
                  boxShadow: "0 4px 12px rgba(139, 92, 246, 0.3)",
                  transition: "all 0.2s ease",
                  border: "none",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-2px)";
                  e.currentTarget.style.boxShadow =
                    "0 6px 16px rgba(139, 92, 246, 0.4)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow =
                    "0 4px 12px rgba(139, 92, 246, 0.3)";
                }}
              >
                AI Made
              </Button>

              <Button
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
                size="lg"
                radius="xl"
                leftSection={<IconUser size={20} />}
                disabled={finished || childId == null || showFeedback}
                style={{
                  background:
                    "linear-gradient(135deg, #10B981 0%, #059669 100%)",
                  minWidth: mobile ? 130 : 160,
                  height: 50,
                  fontSize: "1.05rem",
                  fontWeight: 600,
                  boxShadow: "0 4px 12px rgba(16, 185, 129, 0.3)",
                  transition: "all 0.2s ease",
                  border: "none",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-2px)";
                  e.currentTarget.style.boxShadow =
                    "0 6px 16px rgba(16, 185, 129, 0.4)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow =
                    "0 4px 12px rgba(16, 185, 129, 0.3)";
                }}
              >
                Human Made
              </Button>
            </Group>

            {/* Feedback Animation */}
            <Transition mounted={showFeedback} transition="fade" duration={300}>
              {(styles) => (
                <Text
                  style={styles}
                  ta="center"
                  size="md"
                  fw={600}
                  c={feedbackColor}
                >
                  Great choice! ✨
                </Text>
              )}
            </Transition>
          </Stack>
        ) : (
          <Stack
            gap="lg"
            align="center"
            justify="center"
            style={{ minHeight: "400px" }}
          >
            <IconTrophy size={64} color="#F59E0B" />

            <Title
              order={2}
              ta="center"
              style={{
                background: `linear-gradient(135deg, ${gradientFrom} 0%, ${gradientTo} 100%)`,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                fontSize: "2rem",
                fontWeight: 700,
              }}
            >
              Amazing Work!
            </Title>

            <Paper
              p="lg"
              radius="xl"
              style={{
                backgroundColor: "white",
                border: `2px solid ${borderColor}`,
                boxShadow: "0 4px 16px rgba(0, 0, 0, 0.08)",
              }}
            >
              <Stack align="center" gap="sm">
                <Text size="md" c="#64748B" fw={500}>
                  You earned
                </Text>
                <Badge
                  size="xl"
                  radius="md"
                  variant="gradient"
                  gradient={{ from: "#FCD34D", to: "#F59E0B", deg: 135 }}
                  style={{
                    fontSize: "1.8rem",
                    fontWeight: 700,
                    padding: "16px 28px",
                  }}
                >
                  {score} points
                </Badge>
              </Stack>
            </Paper>

            <Button
              onClick={returnToMenu}
              size="lg"
              radius="xl"
              style={{
                background: `linear-gradient(135deg, ${gradientFrom} 0%, ${gradientTo} 100%)`,
                minWidth: 240,
                height: 56,
                fontSize: "1.1rem",
                fontWeight: 600,
                boxShadow: `0 4px 12px ${
                  isImageModule
                    ? "rgba(16, 185, 129, 0.3)"
                    : "rgba(139, 92, 246, 0.3)"
                }`,
                transition: "all 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow = isImageModule
                  ? "0 6px 20px rgba(16, 185, 129, 0.4)"
                  : "0 6px 20px rgba(139, 92, 246, 0.4)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = isImageModule
                  ? "0 4px 12px rgba(16, 185, 129, 0.3)"
                  : "0 4px 12px rgba(139, 92, 246, 0.3)";
              }}
            >
              Choose Another Challenge
            </Button>
          </Stack>
        )}
      </Paper>
    </Container>
  );
}
