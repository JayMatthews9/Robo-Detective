/**
 * @fileoverview Modules selection page for Robo-Detective.
 *
 * @remarks
 * This client-rendered page displays the list of available learning modules for
 * the currently active child profile. It fetches module data from the backend API
 * based on the child’s ID and presents each module as a card in a responsive grid.
 *
 * Each module leads to its own series of challenges and tutorials that help
 * children learn about online safety concepts such as text detection, image
 * detection, and password strength.
 *
 * @see {@link ../components/module-challenege-cards/cards.ArticlesCardsGrid | ArticlesCardsGrid}
 * @see {@link ../context/ChildContext.useChild | useChild}
 */

"use client";

import { useEffect, useState } from "react";
import { Container, Title, Group, Stack, Text } from "@mantine/core";
import { Jua } from "next/font/google";
import { ArticlesCardsGrid } from "../components/module-challenege-cards/cards";
import { useChild } from "../context/ChildContext";
import BackNavButton from "../components/lessonButtons/backNavButton";
import { IconSparkles } from "@tabler/icons-react";

const jua = Jua({ subsets: ["latin"], weight: "400", display: "swap" });

type Module = {
  title: string;
  desc: string;
  image: string;
  href: string;
  status: string;
};

/**
 * Displays all available learning modules for the current child.
 *
 * @remarks
 * - Reads the active child ID from {@link useChild}.
 * - Fetches module data via `POST /getModules` using the `child_id` in the request body.
 * - Renders the results as cards inside a Mantine `ArticlesCardsGrid`.
 * - Includes a back button to return to the Dashboard.
 *
 * @returns The rendered Modules page.
 */
export default function ModulesPage() {
  const [modules, setModules] = useState<Module[]>([]);
  const { childId } = useChild();

  const fetchModules = async (childId: number) => {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_API_BASE_URL}/getModules`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ child_id: childId }),
      }
    );
    const data = await response.json();
    setModules(data);
  };

  useEffect(() => {
    if (childId !== null) {
      fetchModules(childId);
    }
  }, [childId]);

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
        <Group justify="flex-start" mb="xl" mt="md">
          <BackNavButton
            label="Dashboard"
            navigateTo="/dashBoard"
            color="#3B82F6"
            size="xl"
          />
        </Group>

        <Stack align="center" gap="md" mb="xl">
          <Group gap="sm">
            <IconSparkles size={42} color="#3B82F6" />
            <Title
              order={1}
              className={jua.className}
              style={{
                fontSize: "3rem",
                fontWeight: 400,
                background: "linear-gradient(135deg, #3B82F6 0%, #8B5CF6 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Learning Modules
            </Title>
            <IconSparkles size={42} color="#8B5CF6" />
          </Group>

          <Text size="xl" c="#64748B" fw={500} ta="center" maw={600}>
            Choose a module to start your adventure!
          </Text>
        </Stack>

        <ArticlesCardsGrid data={modules} />
      </Container>
    </main>
  );
}
