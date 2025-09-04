import { IconBookmark, IconHeart, IconShare } from "@tabler/icons-react";
import {
  ActionIcon,
  Avatar,
  Badge,
  Card,
  Center,
  Group,
  Image,
  Text,
  useMantineTheme,
  Button,
} from "@mantine/core";
import classes from "../css/ArticleCard.module.css";

interface CardProps {
  image: string;
  text: string;
}

export function TextGameCard({ image, text }: CardProps) {
  return (
    <Card radius="md" className={classes.card}>
      {/* <Card.Section>
        <Image src={image} height={50} />
      </Card.Section> */}

      <Text fz="lg" style={{ minHeight: 400 }}>
        {text}
      </Text>
    </Card>
  );
}
