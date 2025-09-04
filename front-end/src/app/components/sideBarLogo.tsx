// src/app/components/BrandCircleLink.tsx
"use client";

import Link from "next/link";
import Image from "next/image";
import { ActionIcon } from "@mantine/core";

// Put your logo in /public if you want to reference by string path
// or import from src/assets if you prefer: import logo from "../assets/image.png";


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
