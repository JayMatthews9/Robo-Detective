"use client";

import { useState, useEffect } from "react";
import { Container, Text } from "@mantine/core";
import classes from "../../css/HeroTitle.module.css";
import { ArticlesCardsGrid } from "../../components/module-challenege-cards/cards";
import { useParams } from "next/navigation";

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
      <main style={{ flex: 1 }}>
        <Container size={1400} className={classes.inner}>
          <h1 className={classes.title}>
            <Text
              component="span"
              variant="gradient"
              gradient={{ from: "orange", to: "red" }}
              inherit
            >
              Challenges
            </Text>{" "}
            <Text className={classes.description} c="dimmed">
              Dive into fun {module} challenges that teach you how to tell real
              from AI and sharpen your skills!
            </Text>
          </h1>
          <ArticlesCardsGrid data={data} />
        </Container>
      </main>
    </div>
  );
}
