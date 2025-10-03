"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Container, Title, Button, Group } from "@mantine/core";
import { ArrowLeft } from "lucide-react";
import { Jua } from "next/font/google";
import { ArticlesCardsGrid } from "../components/module-challenege-cards/cards";
import { useChild } from "../context/ChildContext";
import BackNavButton from "../components/lessonButtons/backNavButton";
import classes from "../css/ModuleMainStyle.module.css";
import GuessButton from "../components/lessonButtons/guessButton";
import NextNavButton from "../components/lessonButtons/nextNavButton";

const jua = Jua({ subsets: ["latin"], weight: "400", display: "swap" });

type Module = {
  title: string;
  desc: string;
  image: string;
  href: string;
  status: string;
};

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
    <main className={classes.mainModule}>
      <Container size={1400} py="xs">
        <Group justify="space-between" align="center" mb="lg">
          <BackNavButton
            label="Dashboard"
            navigateTo="/dashBoard"
            color="roboTurquoise.4"
            size="xl"
          />
        </Group>

        <Title
          order={1}
          className={jua.className}
          style={{
            fontSize: "2.4rem",
            fontWeight: 400,
            color: "var(--mantine-color-roboBlue-6, #1c7ed6)",
            flexGrow: 1,
            textAlign: "center",
            marginRight: "3rem",
          }}
        >
          Modules
        </Title>

        <ArticlesCardsGrid data={modules} />
      </Container>
    </main>
  );
}
