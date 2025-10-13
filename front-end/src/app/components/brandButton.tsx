/**
 * @fileoverview Clickable brand button that navigates to the home page.
 *
 * @remarks
 * Combines the Robo Detective logo and brand name inside a Mantine {@link https://mantine.dev/core/group/ | Group} component.
 * Wrapped with a Next.js {@link https://nextjs.org/docs/app/api-reference/components/link | Link} for client-side routing to the root (`"/"`).
 * The logo is displayed inside a styled box with shadow and rounded corners, and the brand name uses the Jua font for playful readability.
 * On small screens, only the logo remains visible to maintain layout responsiveness.
 */

"use client";

import Link from "next/link";
import Image from "next/image";
import { Group, Text, Box } from "@mantine/core";
import { Jua } from "next/font/google";
import classes from "../css/BrandButton.module.css";

const jua = Jua({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

/**
 * Brand button that returns users to the home page.
 *
 * @remarks
 * - Uses Next.js `Link` for fast client-side navigation.  
 * - Includes both the Robo Detective logo (via `next/image`) and the text label.  
 * - Text label hides automatically on small screens.  
 * - Styled with Mantine `Group`, `Box`, and `Text` components for alignment and spacing.  
 * - Applies the custom **Jua** Google Font for brand consistency.
 *
 * @returns Interactive brand button linking to the site’s home route.
 *
 * @example
 * ```tsx
 * <BrandButton />
 * ```
 */
export function BrandButton() {
  return (
    <Link href="/" className={classes.brandButton}>
      <Group
        gap="xs"
        align="center"
        style={{
          display: "inline-flex",
          alignItems: "center",
        }}
      >
        <Box
          style={{
            backgroundColor: "white",
            borderRadius: "12px",
            boxShadow: "0 4px 6px rgba(0,0,0,0.4)",
            padding: "4px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Image
            src="/RoboDetectiveLogo.png"
            alt="Robo Detective Logo"
            width={56}
            height={56}
            style={{ display: "block" }}
          />
        </Box>
        <Text span fz="40" className={jua.className} c="blue" visibleFrom="sm">
          Robo Detective
        </Text>
      </Group>
    </Link>
  );
}
