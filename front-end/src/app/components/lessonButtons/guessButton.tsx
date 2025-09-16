/**
 * Guess button that is customisable by color, label, size. Also can be changed from a person icon to a robot icon.
 *
 * @property {() => void} onClick            - Handler invoked when the button is pressed.
 * @property {string}    [color='green']     - Button face color (Mantine color token or CSS color).
 * @property {string}    [label='Select']    - Text label shown next to the icon.
 * @property {boolean}   [disabled=false]    - Disables the button when true.
 * @property {'sm'|'md'|'lg'|'xl'} [size='lg'] - Visual size of the button.
 * @property {boolean}   [robotIcon=false]   - When true, renders a robot face; otherwise a human face.
 * 
 * @example
 * // Robot icon, red, extra large, disabled
 * <GuessButton
 *   onClick={() => handleGuess(true, 1, challengeId, 1, order)}
 *   robotIcon
 *   size="xl"
 *   color="red"
 *   label="AI"
 *   disabled
 * />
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
