// ================================================================
// front-end/src/app/components/navbar.tsx
// ================================================================

"use client";

import { BrandButton } from "./brandButton";
import {
  Box,
  Group,
  Burger,
  Drawer,
  Stack,
  Text,
  Divider,
  ScrollArea,
} from "@mantine/core";

import { useDisclosure } from "@mantine/hooks";
import classes from "../css/HeaderMegaMenu.module.css";
import Link from "next/link";
import { Jua } from "next/font/google";

const jua = Jua({ subsets: ["latin"], weight: "400", display: "swap" });

export function HeaderMegaMenu() {
  const [opened, { toggle, close }] = useDisclosure(false);

  const links = [
    { href: "/forParents", label: "Parents" },
    { href: "/dashBoard", label: "Learn" },
    { href: "/aboutUs", label: "About us" },
  ];

  return (
    <Box>
      <header
        className={classes.header}
        style={{
          backgroundColor: "rgba(255, 255, 255, 0.95)",
          backdropFilter: "blur(10px)",
          borderBottom: "1px solid #E5E7EB",
          position: "sticky",
          top: 0,
          zIndex: 100,
          padding: "0 24px",
        }}
      >
        <Group justify="space-between" align="center" h="100%" mih={64}>
          <BrandButton />

          {/* Desktop Links */}
          <Group
            h="100%"
            gap={32}
            visibleFrom="sm"
            className={jua.className}
            style={{ fontSize: "16px" }}
          >
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={classes.link}
                style={{
                  color: "#4B5563",
                  fontWeight: 500,
                  transition: "color 0.2s ease",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#6366F1")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#4B5563")}
              >
                {link.label}
              </Link>
            ))}
          </Group>

          {/* Mobile Burger Menu */}
          <Burger
            opened={opened}
            onClick={toggle}
            aria-label="Toggle navigation"
            hiddenFrom="sm"
            color="#4B5563"
          />
        </Group>
      </header>

      {/* Mobile Drawer */}
      <Drawer
        opened={opened}
        onClose={close}
        padding="md"
        size="xs"
        title={
          <Text className={jua.className} c="#1F2937" fz="lg">
            Menu
          </Text>
        }
        hiddenFrom="sm"
        overlayProps={{ opacity: 0.4, blur: 2 }}
        styles={{
          content: { backgroundColor: "white" },
          header: { backgroundColor: "white" },
          body: { backgroundColor: "white" },
        }}
      >
        <Divider mb="sm" color="#E5E7EB" />

        <ScrollArea.Autosize mah="70vh" type="auto">
          <Stack gap="xs" className={jua.className}>
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className={classes.drawerLink}
                onClick={close}
                style={{
                  fontSize: "18px",
                  color: "#4B5563",
                  padding: "8px 12px",
                  borderRadius: "8px",
                  transition: "background-color 0.2s ease, color 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "#F3F4F6";
                  e.currentTarget.style.color = "#6366F1";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "transparent";
                  e.currentTarget.style.color = "#4B5563";
                }}
              >
                {l.label}
              </Link>
            ))}
          </Stack>
        </ScrollArea.Autosize>
      </Drawer>
    </Box>
  );
}
