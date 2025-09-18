"use client";

import { useEffect, useState } from "react";
import { Container, Text } from "@mantine/core";
import classes from "../css/HeroTitle.module.css";
import { ArticlesCardsGrid } from "../components/module-challenege-cards/cards";
import { useChild } from "../context/ChildContext";

type Module = {
  title: string;
  desc: string;
  image: string;
  href: string;
  status: string;
};

export default function modules() {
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
    setModules(data); // schedule state update
    console.log("Fetched modules:", data); // log the actual fetched data
  };

  useEffect(() => {
    if (childId !== null) {
      // only call if childId is a number
      fetchModules(childId);
    }
  }, [childId]);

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
              Modules
            </Text>{" "}
            <Text className={classes.description} c="dimmed">
              Choose from a variety of modules and engage with interactive
              lessons featuring images, text, and password-based activities.
            </Text>
          </h1>

          <ArticlesCardsGrid data={modules} />
        </Container>
      </main>
    </div>
  );
}
