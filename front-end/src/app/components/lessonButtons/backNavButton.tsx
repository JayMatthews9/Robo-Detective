/**
 * @fileoverview Reusable navigation button for returning to a previous or specified page.
 *
 * @remarks
 * Used across lessons and modules to let users go back or navigate to a target path.
 * Adapts its size, color, and label responsively. Shows only the icon on small screens.
 *
 * Internally wraps a Mantine {@link https://mantine.dev/core/button/ | Button} inside a
 * {@link https://mantine.dev/core/tooltip/ | Tooltip} with optional hover feedback.
 */

"use client";

import { Button, Tooltip } from "@mantine/core";
import { IconArrowLeft } from "@tabler/icons-react";
import { useMediaQuery } from "@mantine/hooks";
import { useRouter } from "next/navigation";
import { ReactNode } from "react";

type BackNavButtonProps = {
  navigateTo?: string; // Optional path to navigate
  size?: "sm" | "md" | "lg" | "xl";
  label?: string;
  color?: string;
  leftIcon?: ReactNode; // New prop for custom left icon
};

const SIZE_MAP = {
  sm: { btn: "sm", icon: 30, px: 16 },
  md: { btn: "md", icon: 34, px: 20 },
  lg: { btn: "lg", icon: 38, px: 24 },
  xl: { btn: "xl", icon: 42, px: 28 },
};

/**
 * Button that navigates back or to a given route.
 *
 * @remarks
 * - If `navigateTo` is provided, pushes that route via Next.js `router.push()`.
 * - Otherwise, calls `router.back()` to return to the previous page.
 * - Size, label, and color can be customized via props.
 * - On small screens (<480px), only the icon is displayed.
 * - Adds simple press/hover animations for tactile feedback.
 *
 * @param props - Component props.
 * @param props.navigateTo - Optional path to navigate to (default: previous page).
 * @param props.size - Button size (`"sm" | "md" | "lg" | "xl"`, default `"lg"`).
 * @param props.label - Text label (default: `"Back"`).
 * @param props.color - Button color (default: `#F43032`).
 * @param props.leftIcon - Optional custom icon to replace the default back arrow.
 * @returns Responsive navigation button with icon and label.
 */
export default function BackNavButton({
  navigateTo,
  size = "lg",
  label = "Back",
  color = "#F43032",
  leftIcon,
}: BackNavButtonProps) {
  const showText = useMediaQuery("(min-width: 480px)") && label.length > 0;
  const s = SIZE_MAP[size];
  const router = useRouter();

  return (
    <Tooltip
      label={label || "Back"}
      disabled={showText}
      withArrow
      openDelay={250}
    >
      <Button
        onClick={() => {
          if (navigateTo) {
            router.push(navigateTo);
          } else {
            router.back();
          }
        }}
        color={color}
        size={s.btn}
        px={s.px}
        radius="xl"
        leftSection={
          leftIcon ? leftIcon : <IconArrowLeft size={s.icon} stroke={3} />
        }
        aria-label={label || "Back"}
        styles={{
          root: {
            fontWeight: 800,
            letterSpacing: 0.3,
            transition:
              "transform 120ms ease, filter 120ms ease, box-shadow 120ms ease",
            boxShadow: "0 6px 0 #D7D7D7",
          },
        }}
        onMouseEnter={(e) =>
          (e.currentTarget.style.filter = "brightness(1.05)")
        }
        onMouseLeave={(e) => (e.currentTarget.style.filter = "")}
        onMouseDown={(e) =>
          (e.currentTarget.style.transform = "translateY(2px) scale(0.95)")
        }
        onMouseUp={(e) => (e.currentTarget.style.transform = "")}
      >
        {showText ? label : null}
      </Button>
    </Tooltip>
  );
}
