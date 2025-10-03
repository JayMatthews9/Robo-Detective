import { Card, Center, Image, Text } from "@mantine/core";
import classes from "../css/ArticleCard.module.css";
import { Group } from "lucide-react";

interface CardProps {
  imageOrText: string; // either image URL or text
}

export function TextGameCard({ imageOrText }: CardProps) {
  const isUrl = imageOrText.startsWith("http");

  return (
    <Center pt={120}>
      {isUrl ? (
        <Image src={imageOrText} height={400} fit="contain" />
      ) : (
        <Text fz="lg" style={{ minHeight: 150 }}>
          {imageOrText}
        </Text>
      )}
    </Center>
  );
}
