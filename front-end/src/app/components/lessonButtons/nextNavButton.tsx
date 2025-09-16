/**
 * Next Button component with flexible sizes, colours, and labels.
 * @param {string} navigateTo - Navigation link as a string.
 * @param {string} size - (Optional, default = 'lg') Size of the button. Accepted values: sm, md, lg, xl.
 * @param {string} label - (Optional, default = 'Next') Label to be printed next to arrow.
 * @param {string} color - (Optional, default = 'roboBlue.4') Color on the face of the button.
 * @example
 * NextNavButton(navigateTo='/dashBoard', size='xl', label='Continue', color='#7EE27C') 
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

