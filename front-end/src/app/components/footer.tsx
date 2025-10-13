/**
 * @fileoverview Centered footer component for site-wide branding and navigation links.
 *
 * @remarks
 * Displays the Robo Detective logo and a compact set of footer links (e.g., “Contact”, “Privacy”) in a centered layout.
 * Built using Mantine {@link https://mantine.dev/core/container/ | Container}, {@link https://mantine.dev/core/group/ | Group}, and {@link https://mantine.dev/core/anchor/ | Anchor} components for responsive structure and accessibility.
 * Uses consistent dark theme colors and spacing to visually separate the footer from main page content.
 */

"use client";

import { Anchor, Group, Container, Text } from "@mantine/core";
import Image from "next/image";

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

          <Text
            size="xs"
            style={{
              color: "#9CA3AF",
              textAlign: "center",
              maxWidth: "600px",
              lineHeight: "1.6",
            }}
          >
            This website uses content including text, images, and other
            materials from various sources including Google, open-source
            projects, and other publicly available resources. No copyright
            infringement is intended. All content remains the property of their
            respective owners.
          </Text>
        </div>
      </Container>
    </div>
  );
}
