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
} from "@tabler/icons-react";
import { TUTORIAL_QUESTIONS } from "../mockData/tutorialQuestions";

interface SlideData {
  QuestionOrder: number;
  TextContent: string;
  ChallengeID: number;
  questionData?: any;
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

  // USE PROPS difficulty, not URL params!
  const isTutorial = difficulty === "tutorial";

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
          border: "2px solid #FFEDD5",
          minHeight: mobile ? "180px" : "200px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
        }}
      >
        <TextGameCard
          imageOrText={item.TextContent}
          isTutorial={isTutorialMode}
          tips={item.questionData?.tips || []}
          gameModule={game_module} // Changed to gameModule
        />
      </Paper>
    </Carousel.Slide>
  ));

  async function handleGuess(
    strengthValue: number,
    child_id: number,
    challenge_id: number,
    module_id: string,
    question_number: number
  ) {
    try {
      setShowFeedback(true);

      const ai = strengthValue <= 2;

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
                setSelectedStrength(3); // Reset slider
              }
            }
          }, 4000);
        }, 800);

        return; // Don't call API in tutorial mode
      }

      // NORMAL MODE - Call API as usual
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
      }, 800);
    } catch (err) {
      console.error(err);
      setShowFeedback(false);
    }
  }

  async function getPasswordGame() {
    try {
      console.log("=== PASSWORD TUTORIAL DEBUG ===");
      console.log("difficulty prop:", difficulty);
      console.log("isTutorial:", isTutorial);
      console.log("game_module:", game_module);

      // ===== TUTORIAL CHECK - USE PROPS! =====
      if (isTutorial) {
        console.log("Loading tutorial questions...");
        const tutorialQuestions = TUTORIAL_QUESTIONS[game_module];
        console.log("Tutorial questions found:", tutorialQuestions);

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

        console.log("Setting tutorial data:", formattedQuestions);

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

      console.log("Loading from API...");

      // Normal API call for regular challenges
      setIsTutorialMode(false);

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
    getPasswordGame();
  }, []);

  const progressPercent =
    slidesData.length > 0 ? ((currentSlide + 1) / slidesData.length) * 100 : 0;

  const currentStrengthData = strengthLabels[selectedStrength - 1];
  const StrengthIcon = currentStrengthData.icon;

  const accuracyPercent =
    totalAnswers > 0 ? Math.round((correctAnswers / totalAnswers) * 100) : 0;

  // Error state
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
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow =
                  "0 6px 20px rgba(249, 115, 22, 0.4)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow =
                  "0 4px 12px rgba(249, 115, 22, 0.3)";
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
            {/* Progress Section */}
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
              color="#F97316"
              style={{ backgroundColor: "#FFEDD5" }}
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
                  watchDrag: false, // Add this - disables mouse/touch dragging
                }}
                withControls={false}
                style={{ cursor: "default" }}
              >
                {slides}
              </Carousel>
            </Box>

            {/* Instruction Text */}
            <Text ta="center" size="lg" fw={600} c="#1e293b" mt="xs">
              How strong is this password?
            </Text>

            {/* Compact Strength Indicator */}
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

            {/* Compact Slider Section */}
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
                    marks={strengthLabels.map((s) => ({
                      value: s.value,
                      label: s.value.toString(),
                    }))}
                    size="lg"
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
                        fontSize: "14px",
                        fontWeight: 600,
                        marginTop: 8,
                      },
                    }}
                  />
                </Box>

                {/* Compact Strength Labels */}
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

            {/* Submit Button */}
            <Button
              onClick={() => {
                // In tutorial mode, childId can be null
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
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow =
                  "0 6px 16px rgba(249, 115, 22, 0.4)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow =
                  "0 4px 12px rgba(249, 115, 22, 0.3)";
              }}
            >
              Submit Answer
            </Button>

            {/* Feedback Animation */}
            <Transition mounted={showFeedback} transition="fade" duration={300}>
              {(styles) => (
                <Text style={styles} ta="center" size="md" fw={600} c="#F97316">
                  {wasCorrect ? "Correct! ✨" : "Not quite! 💭"}
                </Text>
              )}
            </Transition>

            {/* Explanation Display */}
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

            <Paper
              p="lg"
              radius="lg"
              style={{
                backgroundColor: "#FFF7ED",
                border: "2px solid #F97316",
                width: "100%",
                maxWidth: 500,
              }}
            >
              <Stack gap="md">
                <Group gap="xs">
                  <IconTarget size={24} color="#F97316" />
                  <Text size="md" fw={700} c="#1e293b">
                    Key Takeaways:
                  </Text>
                </Group>
                <List spacing="xs" size="sm" c="#475569">
                  <List.Item>
                    Strong passwords use mixed cases, numbers, and symbols
                  </List.Item>
                  <List.Item>
                    Avoid common words, names, and keyboard patterns
                  </List.Item>
                  <List.Item>
                    Longer passwords (16+ characters) are much more secure
                  </List.Item>
                  <List.Item>
                    Never use the same password for multiple accounts
                  </List.Item>
                </List>
              </Stack>
            </Paper>

            <Text size="md" c="#64748B" ta="center" maw={400}>
              Keep it up! Try our other modules to become a security expert!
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
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow =
                  "0 6px 20px rgba(249, 115, 22, 0.4)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow =
                  "0 4px 12px rgba(249, 115, 22, 0.3)";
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
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow =
                  "0 6px 20px rgba(249, 115, 22, 0.4)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow =
                  "0 4px 12px rgba(249, 115, 22, 0.3)";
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
