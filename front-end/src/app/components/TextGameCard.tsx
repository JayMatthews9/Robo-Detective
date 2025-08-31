import { IconBookmark, IconHeart, IconShare } from '@tabler/icons-react';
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
  Button
} from '@mantine/core';
import classes from '../css/ArticleCard.module.css';


interface CardProps {
  image: string;
  textEntry: string;
  tags: string[];
  onGuess: (ai: boolean) => {}
}

export function TextGameCard({image, textEntry, tags, onGuess}: CardProps) {
  return (
    <Card withBorder radius="md" className={classes.card}>
      <Card.Section>
        <Image src={image} height={50} />
      </Card.Section>

      <Text fz="sm" lineClamp={4} style={{ minHeight: 80 }} >
        {textEntry}
      </Text>

      <Group justify="space-around" className={classes.footer}>
        <Button
            className={classes.button}
            onClick={() => onGuess(true)}
            color="red"
            radius="md"
        >
            AI
        </Button>
        <Button
            className={classes.button}
            onClick={() => onGuess(false)}
            color="green"
            radius="md"
        >
            Not AI
        </Button>
      </Group>
    </Card>
  );
}