import React from "react";
import Link from "next/link";
import { Card, Text, Badge, Button, Group, Box, Center, Stack } from "@mantine/core";
import type { TablerIcon } from "@tabler/icons-react";
import { Jua } from "next/font/google";
import classes from "../css/CardGradient.module.css";

const jua = Jua({ subsets: ["latin"], weight: "400" });

interface ModuleCardProps {
  title: string;
  description: string;
  badge: string;    // e.g., "Easy" | "Medium" | "Hard"
  link: string;     // internal path like /challenges/m-abc
  Icon?: TablerIcon;
  iconColor?: string;
}

const badgeColor = (level: string) => {
  const key = level.toLowerCase();
  if (key.startsWith("easy")) return { color: "lightgreen", variant: "light" as const };
  if (key.startsWith("medium")) return { color: "yellow", variant: "light" as const };
  if (key.startsWith("hard")) return { color: "grape", variant: "light" as const };
  return { color: "pink", variant: "light" as const };
};

const ModuleCard: React.FC<ModuleCardProps> = ({
  title,
  description,
  badge,
  link,
  Icon,
  iconColor,
}) => {
  const { color, variant } = badgeColor(badge);

  return (
    <Card
      padding="md"
      radius="xl"
      className={classes.card}
      withBorder
      shadow="sm"
      aria-label={`${title} challenge card`}
    >

      <Group justify="space-between" align="start" mb="xs">
        <Group align="center" gap="sm">
          {Icon && (
            <Center className={classes.iconBubble} aria-hidden>
              <Icon size={28} stroke={1.6} color={iconColor} />
            </Center>
          )}
          <Text
            className={`${jua.className} ${classes.title}`}
            component="h3"
            role="heading"
            aria-level={3}
          >
            {title}
          </Text>
        </Group>

        <Badge color={color} variant={variant} size="sm" radius="lg" className={classes.pulse}>
          {badge}
        </Badge>
      </Group>

      <Stack gap={6}>
        <Text size="sm" c="dimmed" className={classes.desc} lineClamp={3}>
          {description}
        </Text>

        <Box>
          <Button
            component={Link}
            href={link}
            radius="xl"
            size="md"
            className={`${jua.className} ${classes.cta}`}
            color="roboBlue.4"
          >
            Let’s go!
          </Button>
        </Box>
      </Stack>
    </Card>
  );
};

export default ModuleCard;
