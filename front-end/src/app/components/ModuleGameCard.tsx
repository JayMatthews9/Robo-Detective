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
