/**
 * @fileoverview AI-vs-Human text/image classification game with tutorial and API modes.
 *
 * @remarks
 * - Mantine Carousel + UI; Embla drag disabled (step-by-step flow).
 * - Modes: tutorial (local `TUTORIAL_QUESTIONS`) and normal (API `/game`, `/game/guess`).
 * - Uses `ChildContext` for `childId`; graceful error + countdown redirect.
 * - Visual theming switches for images vs text modules (colors/gradients/icons).
 */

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
  List,
  ThemeIcon,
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
  IconCheck,
  IconX,
  IconBulb,
  IconTarget,
} from "@tabler/icons-react";
import { TUTORIAL_QUESTIONS } from "../mockData/tutorialQuestions";

interface SlideData {
  QuestionOrder: number;
  TextContent: string;
  ChallengeID: number;
  questionData?: any;
}

interface TextGamePanelProps {
  module: string;
  difficulty: string;
}

/**
 * Text/Image AI-detection game panel.
 *
 * @remarks
 * - Tutorial: loads local Qs, checks answers client-side, awards +10 per correct, shows explanation then advances.
 * - Normal: POST `/game` to fetch, POST `/game/guess` to score; shows explanation, advances or finishes.
 * - Progress: top bar + score badge; feedback and explanation are time-limited.
 * - Routing: returns to `/challenges/[module]` on finish/error via `useRouter`.
 *
 * @param props - {@link TextGamePanelProps}
 * @returns Interactive panel for binary (AI/Human) judgments with progress and scoring.
 */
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

  // Tutorial mode states
  const [isTutorialMode, setIsTutorialMode] = useState(false);
  const [tutorialAnswers, setTutorialAnswers] = useState<{
    [key: number]: boolean;
  }>({});
  const [showExplanation, setShowExplanation] = useState(false);
  const [currentExplanation, setCurrentExplanation] = useState("");
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [totalAnswers, setTotalAnswers] = useState(0);
  const [wasCorrect, setWasCorrect] = useState(false);

  const isImageModule = module.toLowerCase().includes("image");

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

  const API_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

  // USE PROPS difficulty, not URL params!
  const isTutorial = difficulty === "tutorial";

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
        <TextGameCard
          imageOrText={item.TextContent}
          isTutorial={isTutorialMode}
          tips={item.questionData?.tips || []}
          gameModule={game_module} // Make sure this is passed!
        />
      </Paper>
    </Carousel.Slide>
  ));

/**
 * Submit an answer for the current slide.
 *
 * @remarks
 * - Tutorial: compares `ai` to `tutorialAnswers[question_number]`; updates score/counters; shows explanation; auto-advance.
 * - Normal: POST `${API_URL}/game/guess` with `{ ai, child_id, challenge_id, module_id, question_number }`; updates `score` and `finished`.
 * - Uses timed transitions for feedback/explanation; advances Embla or finalizes.
 *
 * @param ai - `true` if user chose AI-made; `false` if human-made.
 * @param child_id - Current child id (0 in tutorial).
 * @param challenge_id - Challenge id (from slide in normal mode).
 * @param module_id - Module code (e.g., "M-IMAGES").
 * @param question_number - Ordinal/question id.
 */
  async function handleGuess(
    ai: boolean,
    child_id: number,
    challenge_id: number,
    module_id: string,
    question_number: number
  ) {
    try {
      setShowFeedback(true);

      // TUTORIAL MODE - Handle locally without API
      if (isTutorialMode) {
        const correctAnswer = tutorialAnswers[question_number];
        const isCorrect = ai === correctAnswer;

        setWasCorrect(isCorrect);
        setTotalAnswers((prev) => prev + 1);

        // Award points for correct answers (10 points per question)
        if (isCorrect) {
          setScore((prevScore) => prevScore + 10);
          setCorrectAnswers((prev) => prev + 1);
        }

        // Get the full question data for explanation
        const currentQuestionData = slidesData[currentSlide].questionData;
        if (currentQuestionData) {
          setCurrentExplanation(currentQuestionData.explanation);
          setShowExplanation(true);
        }

        setTimeout(() => {
          setShowFeedback(false);

          // Keep explanation visible for 4 seconds
          setTimeout(() => {
            setShowExplanation(false);

            if (embla) {
              const lastIndex = slidesData.length - 1;
              const hasNext = embla.canScrollNext();

              // Check if we're on the last question
              if (currentSlide === lastIndex) {
                setFinished(true);
              } else if (hasNext) {
                const nextIndex = currentSlide + 1;
                embla.scrollTo(nextIndex);
                setCurrentSlide(nextIndex);
              }
            }
          }, 4000);
        }, 800);

        return; // Don't call API in tutorial mode
      }

      const body = {
        ai,
        child_id,
        challenge_id,
        module_id,
        question_number,
      };

      const res = await fetch(`${API_URL}/game/guess`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const result = await res.json();

      // Check correctness based on points_awarded
      const isCorrect = result.points_awarded > 0;
      setWasCorrect(isCorrect);

      // Update score with totalPoints from API
      setScore(result.totalPoints || 0);

      // Prepare feedback message

      // Use explanation from API or fallback to slide data explanation
      const explanationText =
        result.explanation ||
        slidesData[currentSlide]?.questionData?.explanation ||
        "";

      // Combine feedback and explanation

      setCurrentExplanation(explanationText);
      setShowExplanation(true);

      setTimeout(() => {
        setShowFeedback(false);

        setTimeout(() => {
          setShowExplanation(false);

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
        }, 4000);
      }, 800);
    } catch (err) {
      console.error(err);
      setShowFeedback(false);
    }
  }

/**
 * Load questions for the current module/mode.
 *
 * @remarks
 * - Tutorial: reads `TUTORIAL_QUESTIONS[game_module]`, builds answer map, sets tutorial flags.
 * - Normal: POST `${API_URL}/game` with `{ game_id, module }`; maps response to `slidesData`.
 * - Initializes state: resets score/finished/slide; sets error on empty/failure.
 */
  async function getTextGame() {
    try {
      // ===== TUTORIAL CHECK - USE PROPS! =====
      if (isTutorial) {
        const tutorialQuestions = TUTORIAL_QUESTIONS[game_module];

        if (!tutorialQuestions || tutorialQuestions.length === 0) {
          console.error("No tutorial questions found!");
          setError(true);
          return;
        }

        // Create answer map for validation
        const answerMap: { [key: number]: boolean } = {};
        tutorialQuestions.forEach((q) => {
          answerMap[q.id] = q.isAI;
        });

        const formattedQuestions = tutorialQuestions.map((q) => ({
          QuestionOrder: q.id,
          TextContent: q.content,
          ChallengeID: 0,
          questionData: q, // Store full question data including tips and explanations
        }));

        setSlidesData(formattedQuestions);
        setTutorialAnswers(answerMap); // Store correct answers
        setIsTutorialMode(true); // Set tutorial mode flag
        setScore(0);
        setCorrectAnswers(0);
        setTotalAnswers(0);
        setFinished(false);
        setCurrentSlide(0);
        setStarted(true);
        return;
      }
      // ===== END TUTORIAL CHECK =====

      // Normal API call for regular challenges
      setIsTutorialMode(false);

      const res = await fetch(`${API_URL}/game`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          game_id: gameID,
          module: game_module,
        }),
      });

      if (!res.ok) throw new Error(`Failed to fetch game: ${res.statusText}`);

      const result = await res.json();

      if (!result || !Array.isArray(result) || result.length === 0) {
        setError(true);
        return;
      }

      const formattedQuestions = result.map((q: any) => ({
        QuestionOrder: q.question_order,
        TextContent: q.text_content,
        ChallengeID: q.challenge_id,
        questionData: {
          tips: q.tips || [],
          explanation: q.explanation,
        },
      }));

      setSlidesData(formattedQuestions);

      // You don't have score, finished, or slide in this response — remove these lines:
      // setScore(result.score || 0);
      // setFinished(result.finished || false);
      // setCurrentSlide(result.slide || 0);

      // You may want to reset these manually or keep their previous values
      setScore(0);
      setFinished(false);
      setCurrentSlide(0);

      setStarted(true);
    } catch (err) {
      console.error("Error fetching game:", err);
      setError(true);
    }
  }

  /**
  * Navigate back to the module challenge menu.
  *
  * @remarks
  * - Pushes to `/challenges/${game_module}` via Next.js router.
  */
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

  const accuracyPercent =
    totalAnswers > 0 ? Math.round((correctAnswers / totalAnswers) * 100) : 0;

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

            {/* Add hover hint for image module */}
            {game_module === "M-IMAGES" && (
              <Text
                ta="center"
                size="sm"
                c="#3B82F6"
                fw={500}
                style={{ marginTop: "4px", marginBottom: "4px" }}
              >
                🔍 Hover to zoom in
              </Text>
            )}

            <Box my="xs">
              <Carousel
                getEmblaApi={setEmbla}
                slideGap="md"
                emblaOptions={{
                  align: "center",
                  dragFree: false,
                  slidesToScroll: 1,
                  loop: false,
                  watchDrag: false, // Disables mouse/touch dragging
                }}
                withControls={false}
                style={{ cursor: "default" }}
              >
                {slides}
              </Carousel>
            </Box>

            <Text ta="center" size="lg" fw={600} c="#1e293b" mt="xs">
              Was this made by AI or by a human?
            </Text>

            <Group justify="center" gap={mobile ? "sm" : "md"}>
              <Button
                onClick={() => {
                  // In tutorial mode, childId can be null
                  if (isTutorialMode || childId != null) {
                    const currentData = slidesData[currentSlide];
                    handleGuess(
                      true,
                      childId ?? 0,
                      currentData.ChallengeID, // ← Use this instead of gameID!
                      game_module,
                      currentData.QuestionOrder
                    );
                  }
                }}
                size="lg"
                radius="xl"
                leftSection={<IconRobot size={20} />}
                disabled={
                  (!isTutorialMode && childId == null) ||
                  finished ||
                  showFeedback ||
                  showExplanation
                }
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
                  // In tutorial mode, childId can be null
                  if (isTutorialMode || childId != null) {
                    const currentData = slidesData[currentSlide];
                    handleGuess(
                      false,
                      childId ?? 0,
                      currentData.ChallengeID, // ← Use this instead of gameID!

                      game_module,
                      currentData.QuestionOrder
                    );
                  }
                }}
                size="lg"
                radius="xl"
                leftSection={<IconUser size={20} />}
                disabled={
                  (!isTutorialMode && childId == null) ||
                  finished ||
                  showFeedback ||
                  showExplanation
                }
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

            <Transition mounted={showFeedback} transition="fade" duration={300}>
              {(styles) => (
                <Text
                  style={styles}
                  ta="center"
                  size="md"
                  fw={600}
                  c={feedbackColor}
                >
                  {wasCorrect ? "Correct! ✨" : "Not quite! 💭"}
                </Text>
              )}
            </Transition>

            {showExplanation && (
              <Paper
                p="lg"
                radius="lg"
                style={{
                  backgroundColor: wasCorrect ? "#F0FDF4" : "#FEF3C7",
                  border: `2px solid ${wasCorrect ? "#10B981" : "#F59E0B"}`,
                  marginTop: "8px",
                }}
              >
                <Stack gap="sm">
                  <Group gap="xs">
                    <IconBulb
                      size={24}
                      color={wasCorrect ? "#059669" : "#D97706"}
                    />
                    <Text
                      size="lg"
                      fw={700}
                      c={wasCorrect ? "#059669" : "#D97706"}
                    >
                      {wasCorrect ? "Great job!" : "Learning opportunity!"}
                    </Text>
                  </Group>
                  <Text size="md" c="#1e293b" style={{ lineHeight: 1.6 }}>
                    {currentExplanation}
                  </Text>
                </Stack>
              </Paper>
            )}
          </Stack>
        ) : isTutorialMode ? (
          // Tutorial Summary Screen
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
              Well Done! You're Getting Better! 🎉
            </Title>

            <Paper
              p="xl"
              radius="xl"
              style={{
                backgroundColor: "white",
                border: `2px solid ${borderColor}`,
                boxShadow: "0 4px 16px rgba(0, 0, 0, 0.08)",
                width: "100%",
                maxWidth: 500,
              }}
            >
              <Stack align="center" gap="lg">
                <Text size="md" c="#64748B" fw={500} ta="center">
                  Your Tutorial Results
                </Text>

                <Group gap="xl" justify="center">
                  <Stack align="center" gap="xs">
                    <RingProgress
                      size={120}
                      thickness={12}
                      sections={[
                        { value: accuracyPercent, color: gradientFrom },
                      ]}
                      label={
                        <Text size="xl" fw={700} ta="center" c={gradientFrom}>
                          {accuracyPercent}%
                        </Text>
                      }
                    />
                    <Text size="sm" c="#64748B" fw={500}>
                      Accuracy
                    </Text>
                  </Stack>

                  <Stack align="center" gap="xs">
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
                      {score}
                    </Badge>
                    <Text size="sm" c="#64748B" fw={500}>
                      Points Earned
                    </Text>
                  </Stack>
                </Group>

                <Stack gap="xs" style={{ width: "100%" }}>
                  <Group gap="xs">
                    <ThemeIcon size="sm" radius="xl" color="green">
                      <IconCheck size={14} />
                    </ThemeIcon>
                    <Text size="sm" c="#1e293b">
                      {correctAnswers} correct out of {totalAnswers}
                    </Text>
                  </Group>
                  {totalAnswers - correctAnswers > 0 && (
                    <Group gap="xs">
                      <ThemeIcon size="sm" radius="xl" color="orange">
                        <IconX size={14} />
                      </ThemeIcon>
                      <Text size="sm" c="#1e293b">
                        {totalAnswers - correctAnswers} to review
                      </Text>
                    </Group>
                  )}
                </Stack>
              </Stack>
            </Paper>

            <Paper
              p="lg"
              radius="lg"
              style={{
                backgroundColor: "#EFF6FF",
                border: "2px solid #3B82F6",
                width: "100%",
                maxWidth: 500,
              }}
            >
              <Stack gap="md">
                <Group gap="xs">
                  <IconTarget size={24} color="#3B82F6" />
                  <Text size="md" fw={700} c="#1e293b">
                    Key Takeaways:
                  </Text>
                </Group>
                <List spacing="xs" size="sm" c="#475569">
                  <List.Item>
                    Look for repetitive or overly formal language
                  </List.Item>
                  <List.Item>
                    Check if the content has personality and specific details
                  </List.Item>
                  <List.Item>
                    Notice generic phrases vs. unique human expressions
                  </List.Item>
                  <List.Item>
                    Practice makes perfect - keep challenging yourself!
                  </List.Item>
                </List>
              </Stack>
            </Paper>

            <Text size="md" c="#64748B" ta="center" maw={400}>
              Ready for more? Try our other modules to see how good you can get!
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
        ) : (
          // Normal Mode Finish Screen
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
