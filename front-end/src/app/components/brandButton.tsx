"use client";

import Link from "next/link";
import Image from "next/image";
import { Group, Text, Box } from "@mantine/core";
import { Jua } from "next/font/google";
import classes from "../css/BrandButton.module.css"

const jua = Jua({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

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
            src='/RoboDetectiveLogo.png'
            alt="Robo Detective Logo"
            width={56}
            height={56}
            style={{ display: "block" }}
          />
        </Box>
        <Text
          span
          fz="40"
          className={jua.className}
          c="white"
          visibleFrom="sm"
        >
          Robo Detective
        </Text>
      </Group>
    </Link>
  );
}