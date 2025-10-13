// ================================================================
// front-end/src/app/components/footer.tsx
// ================================================================

"use client";

import { Anchor, Group, Container, Text } from "@mantine/core";
import Image from "next/image";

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
