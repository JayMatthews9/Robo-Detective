"use client";

import { IconMoon, IconSun } from '@tabler/icons-react';
import { ActionIcon, Group, useComputedColorScheme, useMantineColorScheme } from '@mantine/core';
import classes from '../css/ActionToggle.module.css';

export function ActionToggle() {
  const { colorScheme, setColorScheme } = useMantineColorScheme();
  const computedColorScheme = useComputedColorScheme('light', { getInitialValueInEffect: true });

  const currentScheme = colorScheme ?? computedColorScheme;

  return (
    <Group>
      <ActionIcon
        onClick={() => setColorScheme(currentScheme === 'light' ? 'dark' : 'light')}
        variant="default"
        size="xl"
        radius="md"
        aria-label="Toggle color scheme"
      >
        {currentScheme === 'light' ? (
          <IconMoon className={classes.icon} stroke={1.5} />
        ) : (
          <IconSun className={classes.icon} stroke={1.5} />
        )}
      </ActionIcon>
    </Group>
  );
}
