/**
 * @fileoverview Centered footer component for site-wide branding and navigation links.
 *
 * @remarks
 * Displays the Robo Detective logo and a compact set of footer links (e.g., “Contact”, “Privacy”) in a centered layout.
 * Built using Mantine {@link https://mantine.dev/core/container/ | Container}, {@link https://mantine.dev/core/group/ | Group}, and {@link https://mantine.dev/core/anchor/ | Anchor} components for responsive structure and accessibility.
 * Uses consistent dark theme colors and spacing to visually separate the footer from main page content.
 */

"use client";

import { Anchor, Group, Container } from "@mantine/core";
import Image from "next/image";

const links = [
  { link: "#", label: "Contact" },
  { link: "#", label: "Privacy" },
];

/**
 * Center-aligned footer with logo and navigation links.
 *
 * @remarks
 * - Uses Mantine `Container` for layout width constraints and `Group` for horizontal alignment of links.  
 * - Includes the Robo Detective logo rendered with Next.js `Image` for optimized loading.  
 * - Applies a dark background (`#1F2937`) and light gray link text for contrast.  
 * - Links are currently static placeholders and can be replaced with real URLs or routed pages.  
 * - On hover, links transition to a soft indigo color for feedback.
 *
 * @returns Footer component with logo and navigation links in a centered layout.
 *
 * @example
 * ```tsx
 * <FooterCentered />
 * ```
 */
export function FooterCentered() {
  const items = links.map((link) => (
    <Anchor
      c="#9CA3AF"
      key={link.label}
      href={link.link}
      lh={1}
      onClick={(event) => event.preventDefault()}
      size="sm"
      style={{
        transition: "color 0.2s ease",
        "&:hover": {
          color: "#6366F1",
        },
      }}
    >
      {link.label}
    </Anchor>
  ));

  return (
    <div
      style={{
        backgroundColor: "#1F2937",
        padding: "48px 24px",
        borderTop: "1px solid #374151",
      }}
    >
      <Container size="xl">
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "24px",
          }}
        >
          <Image
            src="/RoboDetectiveLogo.png"
            alt="Robo Detective Logo"
            width={60}
            height={60}
          />
          <Group gap="xl">{items}</Group>
        </div>
      </Container>
    </div>
  );
}
