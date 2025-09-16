// components/BackNavButton.tsx
/**
 * Back Button component with flexible sizes, colours, and labels.
 * @param {string} navigateTo - Navigation link as a string.
 * @param {string} size - (Optional, default = 'lg') Size of the button. Accepted values: sm, md, lg, xl.
 * @param {string} label - (Optional, default = 'Back') Label to be printed next to arrow.
 * @param {string} color - (Optional, default = '#F43032') Color on the face of the button.
 * @example
 * BackNavButton(navigateTo='/dashBoard', size='xl', label='Previous', color='#E48B4C') 
 */
'use client';

import Link from 'next/link';
import { Button, Tooltip } from '@mantine/core';
import { IconArrowLeft } from '@tabler/icons-react';
import { useMediaQuery } from '@mantine/hooks';

type BackNavButtonProps = {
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

export default function BackNavButton({
  navigateTo,
  size = 'lg',
  label = 'Back',
  color = '#F43032',
}: BackNavButtonProps) {
  // Hide text on very small screens, show on >= 480px
  const showText = useMediaQuery('(min-width: 480px)') && label.length > 0;
  const s = SIZE_MAP[size];

  return (
    <Tooltip label={label || 'Back'} disabled={showText} withArrow openDelay={250}>
      <Button
        component={Link}
        href={navigateTo}
        color={color}
        size={s.btn}
        px={s.px}
        radius="xl"
        leftSection={<IconArrowLeft size={s.icon} stroke={3} />}
        aria-label={label || 'Back'}
        styles={{
          root: {
            fontWeight: 800,
            letterSpacing: 0.3,
            transition: 'transform 120ms ease, filter 120ms ease, box-shadow 120ms ease',
            boxShadow: '0 6px 0 #D7D7D7',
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

