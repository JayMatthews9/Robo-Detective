/**
 * @fileoverview Interactive “Guess” button used in lessons and games.
 *
 * @remarks
 * Renders a rounded Mantine {@link https://mantine.dev/core/button/ | Button} 
 * that can show either a human or robot icon, depending on the context.  
 * Supports dynamic sizing, colors, and responsive label visibility.
 */


'use client';

import { Button } from '@mantine/core';
import { useMediaQuery } from '@mantine/hooks';
import MoodIcon from '@mui/icons-material/Mood';
import SmartToyIcon from '@mui/icons-material/SmartToy';

type GuessButtonProps = {
  onClick: () => void;
  color?: string;
  label?: string;
  disabled?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  robotIcon?: boolean;
};

const SIZE_MAP = {
  sm:    { height: 40, icon: 20, px: 14, fzRatio: 0.75 },
  md:    { height: 46, icon: 24, px: 16, fzRatio: 0.75 },
  lg:    { height: 52, icon: 28, px: 18, fzRatio: 0.74 },
  xl:    { height: 58, icon: 32, px: 22, fzRatio: 0.74 },
};


/**
 * Guess button with optional robot/person icon and responsive label.
 *
 * @remarks
 * - Executes `onClick` when pressed.  
 * - Displays a **robot** icon when `robotIcon` is `true`, otherwise a **person** icon.  
 * - On narrow screens (<480px), hides text and shows only the icon.  
 * - Includes subtle press and hover animations for tactile feedback.
 *
 * @param props - Component props.
 * @param props.onClick - Function executed on press.
 * @param props.color - Button color (`'green'` by default).
 * @param props.label - Button text (default: `'Answer'`).
 * @param props.disabled - Disables button when `true`.
 * @param props.size - Visual size (`'sm' | 'md' | 'lg' | 'xl'`, default `'md'`).
 * @param props.robotIcon - Shows robot icon when `true`, human otherwise.
 * @returns A customizable icon button for “guess” interactions.
 *
 * @example
 * ```tsx
 * <GuessButton
 *   onClick={() => handleGuess(true)}
 *   robotIcon
 *   size="xl"
 *   color="red"
 *   label="AI"
 * />
 * ```
 */
export default function GuessButton({
  onClick,
  color='green',
  label = 'Answer',
  disabled,
  size = 'md',
  robotIcon = false
}: GuessButtonProps) {
  const showText = useMediaQuery('(min-width: 480px)') && label.length > 0;
  const s = SIZE_MAP[size];
  const fontPx = Math.round(s.icon * s.fzRatio);
  const icon = robotIcon 
    ? <SmartToyIcon fontSize='large'/>
    : <MoodIcon fontSize='large' />

  return (
    <Button
      onClick={onClick}
      disabled={disabled}
      color={color}
      radius="xl"
      h={s.height}
      px={s.px}
      fz={fontPx}
      leftSection={icon}
      aria-label={label}
      styles={{
        root: {
          fontWeight: 900,
          letterSpacing: 0.3,
          transition: 'transform 120ms ease, filter 120ms ease, box-shadow 120ms ease',
        },
      }}
      onMouseEnter={(e) => (e.currentTarget.style.filter = 'brightness(1.05)')}
      onMouseLeave={(e) => (e.currentTarget.style.filter = '')}
      onMouseDown={(e) => (e.currentTarget.style.transform = 'translateY(2px) scale(0.98)')}
      onMouseUp={(e) => (e.currentTarget.style.transform = '')}
    >
      {showText ? label : null}
    </Button>
  );
}
