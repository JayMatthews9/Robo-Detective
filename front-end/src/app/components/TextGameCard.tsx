import { Card, Image, Text } from "@mantine/core";
import classes from "../css/ArticleCard.module.css";

interface CardProps {
  imageOrText: string; // either image URL or text
}

export function TextGameCard({ imageOrText }: CardProps) {
  const isUrl = imageOrText.startsWith("http");

  return (
    <Card radius="md" className={classes.card}>
      {isUrl ? (
        <Image src={imageOrText} height={400} fit="contain" />
      ) : (
        <Text fz="lg" style={{ minHeight: 400 }}>
          {imageOrText}
        </Text>
      )}
    </Card>
  );
}
