"use client";

import { useState, useEffect } from "react";
import { Container, Group, Text, Title } from "@mantine/core";
import classes from "../../css/HeroTitle.module.css";
import mainStyle from "../../css/ModuleMainStyle.module.css";
import { ArticlesCardsGrid } from "../../components/module-challenege-cards/cards";
import { useParams } from "next/navigation";
import { Jua } from "next/font/google";
import BackNavButton from "@/app/components/lessonButtons/backNavButton";
import NextNavButton from "@/app/components/lessonButtons/nextNavButton";
import { IconHome } from "@tabler/icons-react";

const jua = Jua({ subsets: ["latin"], weight: "400", display: "swap" });

type ChallengeItem = {
  title: string;
  image: string;
  desc: string;
  href: string;
};

export default function ChallengePage() {
  const params = useParams();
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

  useEffect(() => {
    async function fetchChallenges() {
      setLoading(true);
      setError(null);

      try {
        const res = await fetch(
          `http://localhost:8080/api/challenges/${module}`
        );

        if (!res.ok) {
          console.log(res.body);
          throw new Error(`Failed to fetch challenges: ${res.statusText}`);
        }

        const json = await res.json();

        // If backend sends a raw array (not wrapped in `challenges: [...]`)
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
    return <p>Loading challenges...</p>;
  }

  if (error) {
    return <p>Error loading challenges: {error}</p>;
  }

  return (
    <div style={{ display: "flex", flex: 1 }}>
      <main className={mainStyle.mainModule}>
        <Container size={1400} className={classes.inner}>
          <Group
            justify="flex-start"
            align="center"
            m={10}
            mx={50}
            p="md"
            mb="lg"
          >
            <BackNavButton
              navigateTo="/dashBoard"
              label="Dashboard"
              color="blue"
              leftIcon={<IconHome size={24} stroke={2} />}
              size="xl"
            />
            <BackNavButton
              label="Modules"
              navigateTo="/modulePage"
              color="roboTurquoise.4"
              size="xl"
            />
          </Group>

          <Title
            order={1}
            className={jua.className}
            style={{
              fontSize: "2.75rem",
              fontWeight: 400,
              color: "var(--mantine-color-roboBlue-6, #1c7ed6)",
              flexGrow: 1,
              textAlign: "center",
              marginRight: "3rem",
            }}
          >
            Challenges
          </Title>
          <ArticlesCardsGrid data={data} />
        </Container>
      </main>
    </div>
  );
}
