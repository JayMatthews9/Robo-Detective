/**
 * @fileoverview Sidebar logo component linking to the home page.
 *
 * @remarks
 * - Renders a circular logo button that routes users to the root path (`/`).
 * - Combines Mantine {@link https://mantine.dev/core/action-icon/ | ActionIcon}
 *   with Next.js {@link https://nextjs.org/docs/app/api-reference/components/link | Link}
 *   and {@link https://nextjs.org/docs/app/api-reference/components/image | Image}.
 * - Designed for use in sidebar or navigation layouts where a compact branded icon is preferred over text.
 */

"use client";

import Link from "next/link";
import Image from "next/image";
import { ActionIcon } from "@mantine/core";

/**
 * Circular logo button for sidebar navigation.
 *
 * @remarks
 * **UI & Behavior**
 * - Acts as a home link when clicked.
 * - Uses a 48 px Mantine `ActionIcon` wrapping a Next.js `Image` of the Robo Detective logo.
 * - Rounded with subtle variant styling (`variant="subtle"`) for low-contrast integration into navigation panels.
 * - The `aria-label="Home"` attribute ensures accessibility for screen readers.
 *
 * **Usage**
 * - Typically placed at the top of the sidebar or header as a brand anchor.
 * - The source image `/RoboDetectiveCircle.png` should exist in the public assets directory.
 *
 * @returns Interactive circular logo button linking to the homepage.
 */
export function SideBarLogo() {
  return (
    <ActionIcon
      component={Link}
      href="/"
      aria-label="Home"
      size="48"
      radius="xl"
      variant="subtle"
    >
      <Image
        src="/RoboDetectiveCircle.png"
        alt=""
        width="48"
        height="48"
        style={{ display: "block", borderRadius: 6 }}
        priority={false}
      />
    </ActionIcon>
  );
}
