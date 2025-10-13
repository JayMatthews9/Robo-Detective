/**
 * @fileoverview Clickable module/game card for launching a lesson challenge.
 *
 * @remarks
 * Renders a Mantine {@link https://mantine.dev/core/card/ | Card} as a Next.js {@link https://nextjs.org/docs/app/api-reference/components/link | Link}
 * to the target challenge route. Shows an emoji-level badge, title, description, and a prominent “Start Challenge” button.
 * Visual polish includes hover elevation, border color accenting by difficulty, and a compact vertical layout using `Stack`.
 * Difficulty styling (color, background, emoji) is derived from the `badge` text via an internal mapper.
 */

import React from "react";
import Link from "next/link";
import { Card, Text, Badge, Button, Group, Box, Stack } from "@mantine/core";
import type { TablerIcon } from "@tabler/icons-react";

interface ModuleCardProps {
  title: string;
  description: string;
  badge: string;
  link: string;
  Icon?: TablerIcon;
  iconColor?: string;
}


/**
 * Maps a human-readable difficulty label to visual styles.
 *
 * @remarks
 * - Normalizes the `level` string to lowercase and checks its prefix: `easy`, `medium`, `hard`.  
 * - Returns an object with `color` (accent), `bg` (tint), and an `emoji` cue.  
 * - Falls back to a default pink theme when no known prefix is matched.
 *
 * @param level - Difficulty label string, matched by prefix.
 * @returns The style token set `{ color, bg, emoji }` used by the card.
 *
 * @internal
 */
const badgeConfig = (level: string) => {
  const key = level.toLowerCase();
  if (key.startsWith("easy")) {
    return {
      color: "#10B981",
      bg: "#ECFDF5",
      emoji: "⭐",
    };
  }
  if (key.startsWith("medium")) {
    return {
      color: "#F59E0B",
      bg: "#FFFBEB",
      emoji: "🚀",
    };
  }
  if (key.startsWith("hard")) {
    return {
      color: "#8B5CF6",
      bg: "#F5F3FF",
      emoji: "🏆",
    };
  }
  return {
    color: "#EC4899",
    bg: "#FDF2F8",
    emoji: "✨",
  };
};

/**
 * Module/game entry card that navigates to a specific learning challenge.
 *
 * @remarks
 * - Card is fully clickable and navigates to `link` via the `component={Link}` pattern.  
 * - Difficulty `badge` derives its emoji, background tint, and accent color from `easy` / `medium` / `hard` prefixes.
 *   (Any other value falls back to a default “✨” style.)  
 * - Subtle hover interactions: raises the card, deepens shadow, and tints the border to the difficulty color.  
 * - CTA button uses a matching gradient based on the resolved difficulty color.  
 * - `Icon`/`iconColor` props are reserved for future use (not currently rendered).
 *
 * @param props - Component props.
 * @param props.title - Card heading shown alongside the level emoji.
 * @param props.description - Short summary of the challenge content.
 * @param props.badge - Difficulty label (e.g., `"Easy"`, `"Medium"`, `"Hard"`); controls color/emoji theme.
 * @param props.link - Route to navigate to when the card is clicked.
 * @param props.Icon - *(Optional; reserved)* Tabler icon component for future decoration.
 * @param props.iconColor - *(Optional; reserved)* Hex/RGB color for the future icon.
 *
 * @returns A clickable, difficulty-themed card that links to a module challenge.
 *
 * @example
 * ```tsx
 * <ModuleCard
 *   title="Spot the AI Image"
 *   description="Practice identifying AI-generated photos with guided hints."
 *   badge="Easy • Intro"
 *   link="/modules/images/intro"
 * />
 * ```
 */
const ModuleCard: React.FC<ModuleCardProps> = ({
  title,
  description,
  badge,
  link,
}) => {
  const config = badgeConfig(badge);

  return (
    <Card
      padding="xl"
      radius="xl"
      shadow="sm"
      style={{
        border: "2px solid #e2e8f0",
        transition: "all 0.2s ease",
        background: "white",
      }}
      component={Link}
      href={link}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-2px)";
        e.currentTarget.style.boxShadow = "0 8px 24px rgba(0, 0, 0, 0.1)";
        e.currentTarget.style.borderColor = config.color;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "0 1px 3px rgba(0, 0, 0, 0.1)";
        e.currentTarget.style.borderColor = "#e2e8f0";
      }}
    >
      <Stack gap="md">
        {/* Title and Badge */}
        <Group justify="space-between" align="start">
          <Group gap="xs">
            <Text size="32px">{config.emoji}</Text>
            <Text size="xl" fw={700} c="gray.9">
              {title}
            </Text>
          </Group>

          <Badge
            size="lg"
            radius="xl"
            style={{
              background: config.bg,
              color: config.color,
              fontWeight: 700,
              fontSize: "14px",
              padding: "8px 16px",
            }}
          >
            {badge}
          </Badge>
        </Group>

        {/* Description */}
        <Text size="md" c="gray.6" style={{ lineHeight: 1.6 }}>
          {description}
        </Text>

        {/* Button */}
        <Button
          size="lg"
          radius="xl"
          style={{
            background: `linear-gradient(135deg, ${config.color} 0%, ${config.color}dd 100%)`,
            border: "none",
            fontWeight: 600,
            fontSize: "16px",
            height: "48px",
          }}
        >
          Start Challenge
        </Button>
      </Stack>
    </Card>
  );
};

export default ModuleCard;
