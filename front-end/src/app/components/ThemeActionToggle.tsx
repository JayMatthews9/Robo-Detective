/**
 * @fileoverview Color scheme toggle button for switching between light and dark themes.
 *
 * @remarks
 * - Uses Mantine's `useMantineColorScheme` and `useComputedColorScheme` hooks.
 * - Displays a moon icon for light mode, sun icon for dark mode.
 * - Accessible with `aria-label` and large touch target (`size="xl"`).
 */

"use client";

import { IconMoon, IconSun } from '@tabler/icons-react';
import { ActionIcon, Group, useComputedColorScheme, useMantineColorScheme } from '@mantine/core';
import classes from '../css/ActionToggle.module.css';

/**
 * Action button for toggling the application theme between light and dark modes.
 *
 * @remarks
 * - Detects current scheme via `useComputedColorScheme`.
 * - Updates theme state using `setColorScheme`.
 * - Styled with custom CSS module (`ActionToggle.module.css`).
 *
 * @returns A Mantine {@link https://mantine.dev/core/action-icon/ | ActionIcon} that toggles color scheme on click.
 */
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
