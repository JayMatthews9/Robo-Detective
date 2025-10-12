/**
 * @fileoverview Forward navigation button for lesson and module progression.
 *
 * @remarks
 * Wraps a Mantine {@link https://mantine.dev/core/button/ | Button} component linked
 * with Next.js `Link`. Displays a right-arrow icon and an optional text label that
 * hides automatically on smaller screens. Used for progressing through lesson steps.
 */
'use client';

import Link from 'next/link';
import { Button, Tooltip } from '@mantine/core';
import { IconArrowRight } from '@tabler/icons-react';
import { useMediaQuery } from '@mantine/hooks';

type NextNavButtonProps = {
  navigateTo: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  label?: string;
  color?: string;
};

const SIZE_MAP = {
  sm: { btn: 'sm', icon: 30, px: 16 },
  md: { btn: 'md', icon: 34, px: 20 },
  lg: { btn: 'lg', icon: 38, px: 24 },
  xl: { btn: 'xl', icon: 42, px: 28 },
};

/**
 * Button that navigates to the next page or lesson step.
 *
 * @remarks
 * - Uses `Link` for client-side navigation via Next.js.  
 * - Shows label text when viewport ≥480px, otherwise icon only.  
 * - Customizable by `size`, `color`, and `label`.  
 * - Adds press/hover visual feedback for interactivity.
 *
 * @param props - Component props.
 * @param props.navigateTo - Target URL or route for navigation.
 * @param props.size - Visual size (`'sm' | 'md' | 'lg' | 'xl'`, default `'lg'`).
 * @param props.label - Button text (default: `'Next'`).
 * @param props.color - Button color (default: `'roboBlue.4'`).
 * @returns Responsive forward-navigation button with icon and optional label.
 *
 * @example
 * ```tsx
 * <NextNavButton
 *   navigateTo="/lessons/passwords/step2"
 *   size="xl"
 *   color="teal"
 *   label="Continue"
 * />
 * ```
 */
export default function NextNavButton({
  navigateTo,
  size = 'lg',
  label = 'Next',
  color = 'roboBlue.4',
}: NextNavButtonProps) {
  // Hide text on very small screens, show on >= 480px
  const showText = useMediaQuery('(min-width: 480px)') && label.length > 0;
  const s = SIZE_MAP[size];

  return (
    <Tooltip label={label || 'Next'} disabled={showText} withArrow openDelay={250}>
      <Button
        component={Link}
        href={navigateTo}
        color={color}
        size={s.btn}
        px={s.px}
        radius="xl"
        leftSection={<IconArrowRight size={s.icon} stroke={3} />}
        aria-label={label || 'Next'}
        styles={{
          root: {
            fontWeight: 800,
            letterSpacing: 0.3,
            transition: 'transform 120ms ease, filter 120ms ease, box-shadow 120ms ease',
            boxShadow: '0 -6px 0 #D7D7D7',
          },
        }}
        onMouseEnter={(e) => (e.currentTarget.style.filter = 'brightness(1.05)')}
        onMouseLeave={(e) => (e.currentTarget.style.filter = '')}
        onMouseDown={(e) => (e.currentTarget.style.transform = 'translateY(2px) scale(0.95)')}
        onMouseUp={(e) => (e.currentTarget.style.transform = '')}
      >
        {showText ? label : null}
      </Button>
    </Tooltip>
  );
}

