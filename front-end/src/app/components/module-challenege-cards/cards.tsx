"use client";

import {
  AspectRatio,
  Button,
  Card,
  Container,
  Group,
  Image,
  SimpleGrid,
  Text,
} from "@mantine/core";
import { Jua } from "next/font/google";
import classes from "../../css/ArticlesCardsGrid.module.css";

const jua = Jua({ subsets: ["latin"], weight: "400", display: "swap" });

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
    <Card
      key={article.title}
      p="md"
      radius="xl"
      className={classes.card}
      withBorder
      shadow="sm"
    >
      <AspectRatio ratio={1920 / 1080} className={classes.media}>
        <Image src={article.image} alt={article.title} radius="md" />
      </AspectRatio>

      <Group justify="space-between" mt="sm" mb={4}>
        <Text className={`${jua.className} ${classes.title}`} component="h3">
          {article.title}
        </Text>
      </Group>

      <Text className={classes.desc}>{article.desc}</Text>

      <Button
        component="a"
        href={article.href}
        fullWidth
        mt="md"
        radius="xl"
        className={`${jua.className} ${classes.cta}`}
      >
        Let’s go!
      </Button>
    </Card>
  ));

  return (
    <Container py="xl">
      <SimpleGrid cols={{ base: 1, sm: 2 }} spacing={{ base: "md", sm: "lg" }}>
        {cards}
      </SimpleGrid>
    </Container>
  );
}
