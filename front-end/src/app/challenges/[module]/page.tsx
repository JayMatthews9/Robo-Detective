// src/app/challenges/[module]/page.tsx
"use client";

import { useState, useEffect } from "react";
import { Container, Group, Text, Title, Stack, Badge } from "@mantine/core";
import { ArticlesCardsGrid } from "../../components/module-challenege-cards/cards";
import { useParams } from "next/navigation";
import { Jua } from "next/font/google";
import BackNavButton from "@/app/components/lessonButtons/backNavButton";
import { IconHome, IconTarget } from "@tabler/icons-react";
import { useMediaQuery } from "@mantine/hooks";

const jua = Jua({ subsets: ["latin"], weight: "400", display: "swap" });

type ChallengeItem = {
  title: string;
  image: string;
  desc: string;
  href: string;
  status?: string;
};

export default function ChallengePage() {
  const params = useParams();
  const mobile = useMediaQuery("(max-width: 768px)");

  let module = params.module;

  if (Array.isArray(module)) {
    module = module[0];
  }

  const allowedModules = ["M-TEXT", "M-IMAGES", "M-PASS"];
  if (!allowedModules.includes(module ?? "")) {
    module = "M-TEXT";
  }

  const [data, setData] = useState<ChallengeItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Get friendly module name
  const getModuleName = (moduleCode: string) => {
    switch (moduleCode) {
      case "M-PASS":
        return "Password Power Challenge";
      case "M-TEXT":
        return "Real or Robot? (Text)";
      case "M-IMAGES":
        return "Spot the Bot! (Images)";
      default:
        return "Fun with AI";
    }
  };

  // TUTORIAL CARD - Always shows first
  const tutorialCard: ChallengeItem = {
    title: "🎓 Tutorial",
    image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=800",
    desc: "New to this? Learn the basics with 10 practice questions. Perfect for beginners!",
    href: `/challenges/${module}/tutorial`,
    status: "tutorial",
  };
  const API_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

  useEffect(() => {
    async function fetchChallenges() {
      setLoading(true);
      setError(null);

      try {
        const res = await fetch(`${API_URL}/challenges/${module}`);

        if (!res.ok) {
          throw new Error(`Failed to fetch challenges: ${res.statusText}`);
        }

        const json = await res.json();
        const challenges = Array.isArray(json) ? json : json.challenges;

        if (!Array.isArray(challenges)) {
          throw new Error("Invalid challenge data format");
        }

        setData(challenges);
      } catch (err: any) {
        console.error("Error fetching challenges:", err);
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    }

    fetchChallenges();
  }, [module]);

  if (loading) {
    return (
      <div
        style={{
          minHeight: "100vh",
          background:
            "linear-gradient(180deg, #F0F9FF 0%, #E0F2FE 50%, #F0FEFF 100%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Text size="xl" fw={500} c="#64748B">
          Loading challenges...
        </Text>
      </div>
    );
  }

  if (error) {
    return (
      <div
        style={{
          minHeight: "100vh",
          background:
            "linear-gradient(180deg, #F0F9FF 0%, #E0F2FE 50%, #F0FEFF 100%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Stack align="center" gap="md">
          <Text size="xl" fw={500} c="#EF4444">
            Oops! Something went wrong
          </Text>
          <Text size="md" c="#64748B">
            {error}
          </Text>
        </Stack>
      </div>
    );
  }

  // Add tutorial card at the beginning
  const allChallenges = [tutorialCard, ...data];

  return (
    <main
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(180deg, #F0F9FF 0%, #E0F2FE 50%, #F0FEFF 100%)",
        paddingTop: "2rem",
        paddingBottom: "4rem",
      }}
    >
      <Container size={1400} px="xl">
        <Group justify="flex-start" gap={mobile ? "sm" : "md"} mb="xl" mt="md">
          <BackNavButton
            navigateTo="/dashBoard"
            label="Dashboard"
            color="#3B82F6"
            leftIcon={<IconHome size={24} stroke={2} />}
            size="xl"
          />
          <BackNavButton
            label="Modules"
            navigateTo="/modulePage"
            color="#8B5CF6"
            size="xl"
          />
        </Group>

        <Stack align="center" gap="md" mb="xl">
          <Group gap="sm">
            <IconTarget size={42} color="#3B82F6" />
            <Title
              order={1}
              className={jua.className}
              style={{
                fontSize: mobile ? "2.2rem" : "3rem",
                fontWeight: 400,
                background: "linear-gradient(135deg, #3B82F6 0%, #8B5CF6 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              {getModuleName(module || "")}
            </Title>
          </Group>

          {getModuleName(module || "") === "Real or Robot? (Text)" && (
            <Badge
              size="xl" // bigger size
              radius="xl"
              variant="gradient"
              gradient={{ from: "#EF4444", to: "#B91C1C", deg: 135 }} // red gradient
              style={{
                paddingLeft: 16,
                paddingRight: 16,
                fontWeight: 700, // bold text
                fontSize: 16, // bigger font
                paddingBottom: 5,
                textTransform: "uppercase", // optional: to make it more "important"
              }}
            >
              ⚠️ Advanced Module – Experts Only
            </Badge>
          )}

          <Text
            size={mobile ? "lg" : "xl"}
            c="#64748B"
            fw={500}
            ta="center"
            maw={600}
          >
            Pick a challenge level and test your skills!
          </Text>
        </Stack>

        <ArticlesCardsGrid data={allChallenges} />
      </Container>
    </main>
  );
}
