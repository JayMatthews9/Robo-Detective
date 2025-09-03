// components/CardGradient.tsx
import { Paper, Text, ThemeIcon, Anchor, Stack } from "@mantine/core";
import { TablerIcon } from "@tabler/icons-react";
import classes from "../css/CardGradient.module.css";

interface ArticleItem {
  title: string;
  url: string;
}

interface CardGradientProps {
  title: string;
  description?: string;
  gradient?: { from: string; to: string };
  IconComponent?: TablerIcon;
  newsItems?: ArticleItem[];
  limit?: number;
}

export function CardGradient({
  title,
  description,
  gradient = { from: "pink", to: "orange" },
  IconComponent,
  newsItems = [],
  limit = 3,
}: CardGradientProps) {
  const sidebarGradient = `linear-gradient(0deg, var(--mantine-color-${gradient.from}-6), var(--mantine-color-${gradient.to}-6))`;
  const hoverColor = `var(--mantine-color-${gradient.to}-6)`;

  return (
    <Paper
      withBorder
      radius="md"
      className={classes.card}
      style={{
        "--sidebar-gradient": sidebarGradient,
        "--hover-link-color": hoverColor,
      } as React.CSSProperties}
    >
      <ThemeIcon
        size="xl"
        radius="md"
        variant="gradient"
        gradient={{ deg: 0, from: gradient.from, to: gradient.to }}
      >
        {IconComponent && <IconComponent size={28} stroke={1.5} />}
      </ThemeIcon>

      <Text size="xl" fw={500} mt="md">
        {title}
      </Text>

      {description && (
        <Text size="sm" mt="sm" c="dimmed">
          {description}
        </Text>
      )}

      {newsItems.length > 0 && (
        <Stack gap="s" mt="md">
          {newsItems.slice(0, limit).map((item, index) => (
            <Anchor
              key={index}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              size="sm"
              className={classes.link}
            >
              • {item.title}
            </Anchor>
          ))}
        </Stack>
      )}
    </Paper>
  );
}
