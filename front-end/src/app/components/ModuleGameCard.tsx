import React from "react";
import { Card, Text, Badge, Button, Group, Center } from "@mantine/core";
import type { TablerIcon } from "@tabler/icons-react";
import classes from "../css/CardGradient.module.css";

interface ModuleCardProps {
  title: string;
  description: string;
  badge: string;
  link: string;
  Icon?: TablerIcon;
  iconColor?: string;
}

const ModuleCard: React.FC<ModuleCardProps> = ({
  title,
  description,
  badge,
  link,
  Icon,
  iconColor,
}) => {
  return (
    <Card
      shadow="sm"
      padding="sm"
      radius="xl"
      style={{ maxWidth: 750 }}
      className={classes.card}
    >
      <Group align="center" mt="xs" mb="xs" gap="md">
        <Group gap="sm" align="center">
          {Icon && <Icon size={32} stroke={1.5} color={iconColor} />}
          <Text fw={500} size="sm">
            {title}
          </Text>
        </Group>
        <Badge color="pink" size="sm">
          {badge}
        </Badge>
      </Group>

      <Text size="xs" c="dimmed" lineClamp={2}>
        {description}
      </Text>

      <Button
        color="blue"
        mt="sm"
        radius="xl"
        component="a"
        href={link}
        target="_blank"
      >
        Play game
      </Button>
    </Card>
  );
};

export default ModuleCard;
