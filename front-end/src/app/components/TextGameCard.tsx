import { Card, Center, Image, Text } from "@mantine/core";
import classes from "../css/ArticleCard.module.css";
import { Group } from "lucide-react";

interface CardProps {
  imageOrText: string; // either image URL or text
}

export function TextGameCard({ imageOrText }: CardProps) {
  const isUrl = imageOrText.startsWith("http");

  return (
    <Center style={{ width: "100%", padding: "16px" }}>
      {isUrl ? (
        <Image src={imageOrText} height={400} fit="contain" />
      ) : (
        <Text
          size="xl"
          fw={700}
          c="#1e293b"
          ta="center"
          style={{
            fontSize: "clamp(1.5rem, 4vw, 2rem)",
            lineHeight: 1.4,
            letterSpacing: "0.5px",
            minHeight: 80,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {imageOrText}
        </Text>
      )}
    </Center>
  );
}
