/**
 * @fileoverview Gradient-styled content card used for displaying highlighted sections or news links.
 *
 * @remarks
 * The component renders a Mantine {@link https://mantine.dev/core/paper/ | Paper} element with a customizable vertical gradient sidebar.
 * It supports an optional Tabler icon, title, description text, and a list of linked article items.
 * Commonly used to showcase resource categories, feature summaries, or related news items in a visually engaging format.
 */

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

/**
 * Gradient-styled information card with optional icon and link list.
 *
 * @remarks
 * - Uses Mantine `Paper`, `Text`, `ThemeIcon`, and `Anchor` components for consistent visual hierarchy.  
 * - The gradient color is dynamically generated from the provided `from` and `to` color tokens.  
 * - Accepts a list of `newsItems` to render linked articles or updates (limited by `limit`).  
 * - Icons from `@tabler/icons-react` can be passed via `IconComponent` for contextual decoration.  
 * - CSS variables define the hover and sidebar gradient colors for reusable styling.
 *
 * @param props - Component props.
 * @param props.title - Main card heading text.
 * @param props.description - Optional descriptive paragraph shown below the title.
 * @param props.gradient - Optional gradient color pair (`from`, `to`) following Mantine’s color naming scheme.  
 * @param props.IconComponent - Optional Tabler icon component displayed at the top of the card.
 * @param props.newsItems - Optional array of article objects containing `title` and `url` properties.
 * @param props.limit - Maximum number of article links to display (default: `3`).
 *
 * @returns A bordered, gradient-themed card with optional icon, text, and linked article list.
 *
 * @example
 * ```tsx
 * <CardGradient
 *   title="AI Safety News"
 *   description="Recent updates on ethical AI practices and regulation."
 *   gradient={{ from: "blue", to: "cyan" }}
 *   IconComponent={IconRobot}
 *   newsItems={[
 *     { title: "AI Ethics Report 2025", url: "https://example.com/report" },
 *     { title: "Monash Launches AI Safety Hub", url: "https://example.com/monash" },
 *   ]}
 * />
 * ```
 */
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
