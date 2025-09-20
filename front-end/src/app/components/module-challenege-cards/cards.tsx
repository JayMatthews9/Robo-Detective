"use client";

import {
  AspectRatio,
  Button,
  Card,
  Container,
  Image,
  SimpleGrid,
  Text,
} from "@mantine/core";
import classes from "../../css/ArticlesCardsGrid.module.css";

type Article = {
  title: string;
  image: string;
  desc: string;
  href: string;
  wip?: boolean; // optional flag for WIP / disabled button
};

type ArticlesCardsGridProps = {
  data: Article[];
};

export function ArticlesCardsGrid({ data }: ArticlesCardsGridProps) {
  const cards = data.map((article) => {
    const isWip =
      article.wip || article.title.toLowerCase().includes("password");

    return (
      <Card
        shadow="xl"
        key={article.title}
        p="sm"
        radius="xl"
        className={classes.card}
      >
        <AspectRatio ratio={1920 / 1080}>
          <Image src={article.image} radius="md" />
        </AspectRatio>

        <Text className={classes.title}>
          {isWip ? `WIP: ${article.title}` : article.title}
        </Text>
        <Text className={classes.desc}>{article.desc}</Text>

        <Button
          component="a"
          href={article.href}
          color="blue"
          fullWidth
          mt="md"
          radius="xl"
          disabled={isWip} // grayed out if WIP
        >
          {isWip ? "Coming Soon" : "Explore"}
        </Button>
      </Card>
    );
  });

  return (
    <Container py="xl">
      <SimpleGrid cols={{ base: 1, sm: 2 }} spacing={{ base: 0, sm: "md" }}>
        {cards}
      </SimpleGrid>
    </Container>
  );
}
