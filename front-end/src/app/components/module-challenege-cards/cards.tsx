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
};

type ArticlesCardsGridProps = {
  data: Article[];
};

export function ArticlesCardsGrid({ data }: ArticlesCardsGridProps) {
  const cards = data.map((article) => (
    <Card shadow="xl" key={article.title} p="sm" radius="xl" className={classes.card}>
      <AspectRatio ratio={1920 / 1080}>
        <Image src={article.image} radius="md" />
      </AspectRatio>

      <Text className={classes.title}>{article.title}</Text>
      <Text className={classes.desc}>{article.desc}</Text>

      <Button
        component="a"
        href={article.href}
        color="blue"
        fullWidth
        mt="md"
        radius="xl"
      >
        Explore
      </Button>
    </Card>
  ));

  return (
    <Container py="xl">
      <SimpleGrid cols={{ base: 1, sm: 2 }} spacing={{ base: 0, sm: "md" }}>
        {cards}
      </SimpleGrid>
    </Container>
  );
}
