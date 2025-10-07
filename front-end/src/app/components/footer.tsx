// ================================================================
// front-end/src/app/components/footer.tsx
// ================================================================

"use client";

import { Anchor, Group, Container } from "@mantine/core";
import Image from "next/image";

const links = [
  { link: "#", label: "Contact" },
  { link: "#", label: "Privacy" },
];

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
