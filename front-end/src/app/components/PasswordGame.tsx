/**
 * @fileoverview Interactive password-strength game panel with tutorial and normal play modes.
 *
 * @remarks
 * - Renders a single-question-at-a-time flow using Mantine {@link https://mantine.dev/others/carousel/ | Carousel}
 *   (Embla under the hood) and a 1–5 strength {@link https://mantine.dev/core/slider/ | Slider}.
 * - Two modes:
 *   1) **Tutorial** (client-side only): loads local `TUTORIAL_QUESTIONS`, gives immediate correctness feedback,
 *      shows an explanation/tips card, and computes accuracy.
 *   2) **Normal** (API-backed): fetches questions from `POST {API_URL}/game` and submits answers to
 *      `POST {API_URL}/game/pwd-guess` for scoring and completion flags.
 * - Uses `ChildContext` to resolve the current player (`childId`) for normal mode submissions.
 * - Includes a graceful error/empty-state with a countdown redirect back to the module menu.
 * - Fully client-rendered (`"use client"`) due to the reliance on hooks, media queries, and carousel state.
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
  Slider,
  RingProgress,
  List,
  ThemeIcon,
  Loader,
} from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
import { TextGameCard } from "./TextGameCard";
import { useParams, useRouter } from "next/navigation";
import { useChild } from "../context/ChildContext";
import {
  IconKey,
  IconShieldCheck,
  IconTrophy,
  IconSparkles,
  IconShieldX,
  IconShieldHalf,
  IconAlertCircle,
  IconCheck,
  IconX,
  IconBulb,
  IconTarget,
  IconClock,
} from "@tabler/icons-react";
import { TUTORIAL_QUESTIONS } from "../mockData/tutorialQuestions";

interface SlideData {
  QuestionOrder: number;
  TextContent: string;
  ChallengeID: number;
  explanation?: string;
  tips?: Array<{ text: string; highlight?: string }>;
}

interface PasswordGamePanelProps {
  module: string;
  difficulty: string;
}

const strengthLabels = [
  { value: 1, label: "Very Weak", icon: IconShieldX, color: "#EF4444" },
  { value: 2, label: "Weak", icon: IconShieldX, color: "#F97316" },
  { value: 3, label: "Okay", icon: IconShieldHalf, color: "#F59E0B" },
  { value: 4, label: "Strong", icon: IconShieldCheck, color: "#10B981" },
  { value: 5, label: "Very Strong", icon: IconShieldCheck, color: "#059669" },
];

/**
 * Password-strength game panel.
 *
 * @remarks
 * **Mode selection**
 * - If `difficulty === "tutorial"`, questions are loaded from `TUTORIAL_QUESTIONS[module]` and answers
 *   are evaluated locally. Otherwise, questions are fetched from `POST {API_URL}/game` with:
 *   `{ game_id, module }`.
 *
 * **Answering flow**
 * - The user selects a strength (1–5). Internally, values ≤2 are treated as "AI/weak" for correctness checks
 *   in tutorial mode.
 * - On submit:
 *   - Tutorial: computes correctness from preloaded truth map, shows feedback + explanation, and advances.
 *   - Normal: sends `POST {API_URL}/game/pwd-guess` `{ strength_value, child_id, challenge_id, module_id, question_number }`,
 *     updates score and finished state, optionally shows an explanation, and advances.
 *
 * **UI/UX**
 * - Top progress bar and point badge, center carousel (drag disabled), prominent slider with live label,
 *   and animated feedback/explanation sections.
 * - Completion screens differ slightly between tutorial and normal modes (accuracy ring vs. total points).
 *
 * **Routing & errors**
 * - Uses `useParams()` to parse `module`/`difficulty` from the URL and `useRouter()` to navigate back to
 *   `/challenges/[module]`.
 * - If loading fails or no questions exist, an error card appears with a ring countdown to redirect.
 *
 * @param props - {@link PasswordGamePanelProps}
 * @returns A fully interactive password-strength lesson panel supporting both tutorial and API-backed play.
 */

export function PasswordGamePanel({
  module,
  difficulty,
}: PasswordGamePanelProps) {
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
  const [selectedStrength, setSelectedStrength] = useState(3);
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

  // NEW: Crack time state
  const [crackTime, setCrackTime] = useState<string>("");
  const [loadingCrackTime, setLoadingCrackTime] = useState(false);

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

  const isTutorial = difficulty === "tutorial";

  useEffect(() => {
    if (error && countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else if (error && countdown === 0) {
      router.push(`/challenges/${game_module}`);
    }
  }, [error, countdown, router, game_module]);

  const API_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

  const slides = slidesData.map((item) => (
    <Carousel.Slide key={item.QuestionOrder}>
      <Paper
        p="md"
        radius="lg"
        style={{
          backgroundColor: "white",
          border: "2px solid #FFEDD5",
          minHeight: mobile ? "180px" : "200px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Box
          style={{
            fontSize: mobile ? "1.5rem" : "1.75rem",
            fontWeight: 600,
            color: "#1e293b",
            textAlign: "center",
            padding: "0 16px",
            width: "100%",
          }}
        >
          <TextGameCard
            imageOrText={item.TextContent}
            isTutorial={true}
            tips={item.tips || []}
            gameModule="M-PASS"
          />
        </Box>
      </Paper>
    </Carousel.Slide>
  ));

  // NEW: Function to estimate password crack time
  async function estimatePasswordCrackTime(password: string) {
    try {
      setLoadingCrackTime(true);
      const res = await fetch(`${API_URL}/passwordEstimate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      if (!res.ok) throw new Error("Failed to estimate crack time");

      const result = await res.json();
      setCrackTime(result.time || "Unknown");
    } catch (err) {
      console.error("Error estimating crack time:", err);
      setCrackTime("Unable to calculate");
    } finally {
      setLoadingCrackTime(false);
    }
  }

  /**
 * Handle an answer submission for the current question.
 *
 * @remarks
 * - **Tutorial mode**:
 *   - Determines correctness by comparing a derived "AI/weak" boolean (`strengthValue <= 2`) with the
 *     preloaded `tutorialAnswers[question_number]`.
 *   - Updates score (+10 per correct), correctness counters, shows explanation (if present),
 *     displays feedback, then advances the carousel or finishes.
 * - **Normal mode**:
 *   - Sends `POST {API_URL}/game/pwd-guess}` with `{ strength_value, child_id, challenge_id, module_id, question_number }`.
 *   - Updates cumulative `score`, shows explanation and correctness (if provided), then advances or finishes
 *     based on `result.finished`.
 *
 * @param strengthValue - Slider selection in the range 1–5.
 * @param child_id - Current child profile ID (0 in tutorial mode).
 * @param challenge_id - Challenge identifier (0 in tutorial mode).
 * @param module_id - Module key (e.g., `"M-PASS"`).
 * @param question_number - Ordinal question number used by the backend/tutorial map.
 * @returns A promise that resolves when UI updates and any network activity complete.
 */

  async function handleGuess(
    strengthValue: number,
    child_id: number,
    challenge_id: number,
    module_id: string,
    question_number: number
  ) {
    try {
      setShowFeedback(true);
      setCrackTime(""); // Reset crack time

      const ai = strengthValue <= 2;

      // Get the current password for crack time estimation
      const currentPassword = slidesData[currentSlide]?.TextContent || "";

      // Start estimating crack time in parallel
      if (currentPassword) {
        estimatePasswordCrackTime(currentPassword);
      }

      // TUTORIAL MODE
      if (isTutorialMode) {
        const correctAnswer = tutorialAnswers[question_number];
        const isCorrect = ai === correctAnswer;

        setWasCorrect(isCorrect);
        setTotalAnswers((prev) => prev + 1);

        if (isCorrect) {
          setScore((prevScore) => prevScore + 10);
          setCorrectAnswers((prev) => prev + 1);
        }

        const currentQuestionData = slidesData[currentSlide];
        if (currentQuestionData?.explanation) {
          setCurrentExplanation(currentQuestionData.explanation);
          setShowExplanation(true);
        }

        setTimeout(() => {
          setShowFeedback(false);

          setTimeout(() => {
            setShowExplanation(false);
            setCrackTime(""); // Reset for next question

            if (embla) {
              const lastIndex = slidesData.length - 1;
              const hasNext = embla.canScrollNext();

              if (currentSlide === lastIndex) {
                setFinished(true);
              } else if (hasNext) {
                const nextIndex = currentSlide + 1;
                embla.scrollTo(nextIndex);
                setCurrentSlide(nextIndex);
                setSelectedStrength(3);
              }
            }
          }, 4000);
        }, 800);

        return;
      }

      // NORMAL MODE - Call API
      const body = {
        strength_value: strengthValue,
        child_id,
        challenge_id,
        module_id,
        question_number,
      };

      const res = await fetch(`${API_URL}/game/pwd-guess`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const result = await res.json();
      setScore(result.totalPoints || result.score || 0);

      // Set wasCorrect based on API response
      const isCorrectAnswer = result.correct === true;
      setWasCorrect(isCorrectAnswer);

      const currentQuestionData = slidesData[currentSlide];
      if (currentQuestionData?.explanation) {
        setCurrentExplanation(currentQuestionData.explanation);
        setShowExplanation(true);
      }

      setTimeout(() => {
        setShowFeedback(false);

        setTimeout(() => {
          setShowExplanation(false);
          setCrackTime(""); // Reset for next question

          if (embla) {
            const lastIndex = slidesData.length - 1;
            const hasNext = embla.canScrollNext();

            if (!result.finished) {
              if (hasNext) {
                const nextIndex = currentSlide + 1;
                embla.scrollTo(nextIndex);
                setCurrentSlide(nextIndex);
                setSelectedStrength(3);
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
        }, 3000);
      }, 800);
    } catch (err) {
      console.error(err);
      setShowFeedback(false);
      setLoadingCrackTime(false);
    }
  }

  /**
 * Load game data for the current route and initialize panel state.
 *
 * @remarks
 * - **Tutorial mode**: Reads from `TUTORIAL_QUESTIONS[module]`, creates an answer map (`id → isAI`),
 *   and formats slides (question text, explanation, tips).
 * - **Normal mode**: `POST {API_URL}/game` with `{ game_id, module }`, expects an array of questions.
 *   Transforms snake_case fields to component-friendly names.
 * - Sets up initial counters (`score`, `currentSlide`, `finished`) and starts the session.
 * - Sets `error` if the response is empty or the request fails.
 *
 * @throws Network or parsing errors are caught internally; `error` state is set and an error UI is shown.
 */

  async function getPasswordGame() {
    try {
      if (isTutorial) {
        const tutorialQuestions = TUTORIAL_QUESTIONS[game_module];

        if (!tutorialQuestions || tutorialQuestions.length === 0) {
          setError(true);
          return;
        }

        const answerMap: { [key: number]: boolean } = {};
        tutorialQuestions.forEach((q: any) => {
          answerMap[q.id] = q.isAI;
        });

        const formattedQuestions = tutorialQuestions.map((q: any) => ({
          QuestionOrder: q.id,
          TextContent: q.content,
          ChallengeID: 0,
          explanation: q.explanation,
          tips: q.tips || [],
        }));

        setSlidesData(formattedQuestions);
        setTutorialAnswers(answerMap);
        setIsTutorialMode(true);
        setScore(0);
        setCorrectAnswers(0);
        setTotalAnswers(0);
        setFinished(false);
        setCurrentSlide(0);
        setStarted(true);
        return;
      }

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

      const formattedData = result.map((item: any) => ({
        QuestionOrder: item.question_order,
        TextContent: item.text_content,
        ChallengeID: item.challenge_id,
        explanation: item.explanation || "",
        tips: item.tips || [],
      }));

      setSlidesData(formattedData);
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
  * Return to the module challenge menu for the current module.
  *
  * @remarks
  * - Pushes to `/challenges/[module]` using Next.js `useRouter`.
  * - Used by completion and error states, and the “Go Back Now”/“Choose Another Challenge” buttons.
  */
  async function returnToMenu() {
    try {
      router.push(`/challenges/${game_module}`);
    } catch (err) {
      console.error(err);
    }
  }

  useEffect(() => {
    getPasswordGame();
  }, []);

  const progressPercent =
    slidesData.length > 0 ? ((currentSlide + 1) / slidesData.length) * 100 : 0;

  const currentStrengthData = strengthLabels[selectedStrength - 1];
  const StrengthIcon = currentStrengthData.icon;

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
            background:
              "linear-gradient(135deg, #FFF7ED 0%, #FFEDD5 50%, #FFF7ED 100%)",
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
                We couldn't find any passwords for this challenge right now.
              </Text>
            </Stack>
            <Box style={{ position: "relative" }}>
              <RingProgress
                size={120}
                thickness={8}
                sections={[{ value: (countdown / 10) * 100, color: "#F97316" }]}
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
                background: "linear-gradient(135deg, #F97316 0%, #EA580C 100%)",
                minWidth: 240,
                height: 56,
                fontSize: "1.1rem",
                fontWeight: 600,
                boxShadow: "0 4px 12px rgba(249, 115, 22, 0.3)",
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
          background:
            "linear-gradient(135deg, #FFF7ED 0%, #FFEDD5 50%, #FFF7ED 100%)",
          border: "1px solid rgba(255, 255, 255, 0.8)",
        }}
      >
        {!started ? (
          <Stack align="center" justify="center" style={{ minHeight: "400px" }}>
            <IconSparkles size={48} color="#F97316" />
            <Text size="lg" fw={500} c="#475569">
              Loading your challenge...
            </Text>
          </Stack>
        ) : !finished ? (
          <Stack gap="md">
            <Group justify="space-between" mb="xs">
              <Text size="sm" fw={600} c="#64748B">
                Password {currentSlide + 1} of {slidesData.length}
              </Text>
              <Badge
                size="md"
                radius="md"
                variant="gradient"
                gradient={{ from: "#FCD34D", to: "#F59E0B", deg: 135 }}
                leftSection={<IconTrophy size={14} />}
                style={{ paddingLeft: 10, paddingRight: 12 }}
              >
                {score} points
              </Badge>
            </Group>
            <Progress
              value={progressPercent}
              size="md"
              radius="xl"
              color="#F97316"
              style={{ backgroundColor: "#FFEDD5" }}
            />

            <Box my="xs">
              <Carousel
                getEmblaApi={setEmbla}
                slideGap="md"
                emblaOptions={{
                  align: "center",
                  dragFree: false,
                  slidesToScroll: 1,
                  loop: false,
                  watchDrag: false,
                }}
                withControls={false}
                style={{ cursor: "default" }}
              >
                {slides}
              </Carousel>
            </Box>

            <Text ta="center" size="lg" fw={600} c="#1e293b" mt="xs">
              How strong is this password?
            </Text>

            <Paper
              p="md"
              radius="lg"
              style={{
                backgroundColor: "white",
                border: `2px solid ${currentStrengthData.color}`,
                boxShadow: `0 4px 12px ${currentStrengthData.color}30`,
                transition: "all 0.3s ease",
              }}
            >
              <Group justify="center" gap="sm">
                <StrengthIcon size={32} color={currentStrengthData.color} />
                <Text
                  size="xl"
                  fw={700}
                  style={{ color: currentStrengthData.color }}
                >
                  {currentStrengthData.label}
                </Text>
              </Group>
            </Paper>

            <Paper
              p="lg"
              radius="lg"
              style={{
                backgroundColor: "white",
                border: "2px solid #FFEDD5",
              }}
            >
              <Stack gap="md">
                <Text size="sm" fw={600} c="#475569" ta="center">
                  Drag the slider to rate password strength
                </Text>

                <Box px="md">
                  <Slider
                    value={selectedStrength}
                    onChange={setSelectedStrength}
                    min={1}
                    max={5}
                    step={1}
                    mb={10}
                    marks={strengthLabels.map((s) => ({
                      value: s.value,
                      label: s.value.toString(),
                    }))}
                    size="xl"
                    color={currentStrengthData.color}
                    styles={{
                      track: { height: 10 },
                      thumb: {
                        width: 28,
                        height: 28,
                        borderWidth: 3,
                        boxShadow: `0 2px 8px ${currentStrengthData.color}60`,
                      },
                      mark: {
                        width: 6,
                        height: 6,
                        borderWidth: 2,
                      },
                      markLabel: {
                        fontSize: "12px",
                        fontWeight: 600,
                        marginTop: 8,
                      },
                    }}
                  />
                </Box>

                <Group justify="space-between" gap="xs">
                  {strengthLabels.map((strength) => {
                    const Icon = strength.icon;
                    const isSelected = selectedStrength === strength.value;

                    return (
                      <Stack
                        key={strength.value}
                        align="center"
                        gap={2}
                        style={{
                          opacity: isSelected ? 1 : 0.4,
                          transition: "opacity 0.2s ease",
                          flex: 1,
                        }}
                      >
                        <Icon size={16} color={strength.color} />
                        <Text
                          size="xs"
                          fw={isSelected ? 700 : 500}
                          c={strength.color}
                          ta="center"
                          style={{ lineHeight: 1.2 }}
                        >
                          {strength.label}
                        </Text>
                      </Stack>
                    );
                  })}
                </Group>
              </Stack>
            </Paper>

            <Button
              onClick={() => {
                if (isTutorialMode || childId != null) {
                  const currentData = slidesData[currentSlide];
                  handleGuess(
                    selectedStrength,
                    childId ?? 0,
                    isTutorialMode ? 0 : gameID,
                    game_module,
                    currentData.QuestionOrder
                  );
                }
              }}
              size="lg"
              radius="xl"
              fullWidth
              leftSection={<IconKey size={20} />}
              disabled={
                (!isTutorialMode && childId == null) ||
                finished ||
                showFeedback ||
                showExplanation
              }
              style={{
                background: "linear-gradient(135deg, #F97316 0%, #EA580C 100%)",
                height: 50,
                fontSize: "1.1rem",
                fontWeight: 600,
                boxShadow: "0 4px 12px rgba(249, 115, 22, 0.3)",
                transition: "all 0.2s ease",
                border: "none",
                marginTop: 8,
              }}
            >
              Submit Answer
            </Button>

            <Transition mounted={showFeedback} transition="fade" duration={300}>
              {(styles) => (
                <Text style={styles} ta="center" size="md" fw={600} c="#F97316">
                  {isTutorialMode
                    ? wasCorrect
                      ? "Correct! ✨"
                      : "Not quite! 💭"
                    : "Answer submitted! ✨"}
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
                <Stack gap="md">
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
                      {isTutorialMode
                        ? wasCorrect
                          ? "Great job!"
                          : "Learning opportunity!"
                        : wasCorrect
                        ? "Correct!"
                        : "Not quite right"}
                    </Text>
                  </Group>
                  <Text size="md" c="#1e293b" style={{ lineHeight: 1.6 }}>
                    {currentExplanation}
                  </Text>

                  {/* NEW: Crack time information */}
                  <Paper
                    p="md"
                    radius="md"
                    style={{
                      backgroundColor: "rgba(255, 255, 255, 0.7)",
                      border: "1px solid #E5E7EB",
                    }}
                  >
                    <Stack gap="sm">
                      <Group gap="sm" align="center">
                        <IconClock size={20} color="#6B7280" />
                        <Text size="sm" fw={600} c="#374151">
                          Time to crack with brute force:
                        </Text>
                        {loadingCrackTime ? (
                          <Loader size="xs" color="#F97316" />
                        ) : (
                          <Badge
                            size="lg"
                            radius="md"
                            variant="filled"
                            color={
                              crackTime.includes("Instantly") ||
                              crackTime.includes("seconds") ||
                              crackTime.includes("minutes")
                                ? "red"
                                : crackTime.includes("hours") ||
                                  crackTime.includes("days")
                                ? "orange"
                                : "green"
                            }
                          >
                            {crackTime || "Calculating..."}
                          </Badge>
                        )}
                      </Group>
                      <Text
                        size="xs"
                        c="#6B7280"
                        style={{ lineHeight: 1.5, fontStyle: "italic" }}
                      >
                        ⚠️ This is a simplified estimate. Always follow strong
                        password policies, use dedicated password strength
                        checkers, and never share passwords with anyone online
                        or offline.
                      </Text>
                    </Stack>
                  </Paper>
                </Stack>
              </Paper>
            )}
          </Stack>
        ) : isTutorialMode ? (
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
                background: "linear-gradient(135deg, #F97316 0%, #EA580C 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                fontSize: "2rem",
                fontWeight: 700,
              }}
            >
              Fantastic Job! You're Learning! 🎉
            </Title>
            <Paper
              p="xl"
              radius="xl"
              style={{
                backgroundColor: "white",
                border: "2px solid #FFEDD5",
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
                      sections={[{ value: accuracyPercent, color: "#F97316" }]}
                      label={
                        <Text size="xl" fw={700} ta="center" c="#F97316">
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
            <Button
              onClick={returnToMenu}
              size="lg"
              radius="xl"
              style={{
                background: "linear-gradient(135deg, #F97316 0%, #EA580C 100%)",
                minWidth: 240,
                height: 56,
                fontSize: "1.1rem",
                fontWeight: 600,
                boxShadow: "0 4px 12px rgba(249, 115, 22, 0.3)",
                transition: "all 0.2s ease",
              }}
            >
              Choose Another Challenge
            </Button>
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
                background: "linear-gradient(135deg, #F97316 0%, #EA580C 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                fontSize: "2rem",
                fontWeight: 700,
              }}
            >
              Fantastic Job!
            </Title>
            <Paper
              p="lg"
              radius="xl"
              style={{
                backgroundColor: "white",
                border: "2px solid #FFEDD5",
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
                background: "linear-gradient(135deg, #F97316 0%, #EA580C 100%)",
                minWidth: 240,
                height: 56,
                fontSize: "1.1rem",
                fontWeight: 600,
                boxShadow: "0 4px 12px rgba(249, 115, 22, 0.3)",
                transition: "all 0.2s ease",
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