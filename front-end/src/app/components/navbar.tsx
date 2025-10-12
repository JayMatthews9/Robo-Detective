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
  Button,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import classes from "../css/HeaderMegaMenu.module.css";
import Link from "next/link";
import { Jua } from "next/font/google";
import { IconChevronRight, IconShieldCheck } from "@tabler/icons-react";

const jua = Jua({ subsets: ["latin"], weight: "400", display: "swap" });

export function HeaderMegaMenu() {
  const [opened, { toggle, close }] = useDisclosure(false);

  const links = [
    { href: "/forParents", label: "For Parents" },
    { href: "/dashBoard", label: "Get Started", primary: true },
    { href: "/analytics", label: "Analytics" },
    { href: "/aboutUs", label: "About" },
  ];

  return (
    <Box>
      <header
        className={classes.header}
        style={{
          background: "linear-gradient(180deg, #ECFEFF 0%, #CFFAFE 100%)",
          backdropFilter: "blur(12px)",
          borderBottom: "1px solid #67E8F9",
          boxShadow: "0 2px 12px rgba(6, 182, 212, 0.08)",
          position: "sticky",
          top: 0,
          zIndex: 1000,
          padding: "0 32px",
        }}
      >
        <Group justify="space-between" align="center" h="100%" mih={72}>
          <BrandButton />

          <Group h="100%" gap={8} visibleFrom="sm" className={jua.className}>
            {links.map((link) =>
              link.primary ? (
                <Button
                  key={link.href}
                  component={Link}
                  href={link.href}
                  size="md"
                  radius="xl"
                  rightSection={<IconChevronRight size={18} stroke={2.5} />}
                  style={{
                    background:
                      "linear-gradient(135deg, #0891B2 0%, #06B6D4 100%)",
                    fontSize: "15px",
                    fontWeight: 600,
                    height: 44,
                    paddingLeft: 24,
                    paddingRight: 20,
                    boxShadow: "0 4px 16px rgba(6, 182, 212, 0.25)",
                    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                    border: "none",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-2px)";
                    e.currentTarget.style.boxShadow =
                      "0 8px 24px rgba(6, 182, 212, 0.35)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow =
                      "0 4px 16px rgba(6, 182, 212, 0.25)";
                  }}
                >
                  {link.label}
                </Button>
              ) : (
                <Link
                  key={link.href}
                  href={link.href}
                  className={classes.link}
                  style={{
                    color: "#0F766E",
                    fontWeight: 600,
                    fontSize: "15px",
                    padding: "10px 18px",
                    borderRadius: "12px",
                    transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                    display: "flex",
                    alignItems: "center",
                    border: "2px solid transparent",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor =
                      "rgba(139, 92, 246, 0.08)";
                    e.currentTarget.style.color = "#0470ecff";
                    e.currentTarget.style.borderColor =
                      "rgba(139, 92, 246, 0.15)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = "transparent";
                    e.currentTarget.style.color = "#0F766E";
                    e.currentTarget.style.borderColor = "transparent";
                  }}
                >
                  {link.label}
                </Link>
              )
            )}
          </Group>

          <Burger
            opened={opened}
            onClick={toggle}
            aria-label="Toggle navigation"
            hiddenFrom="sm"
            size="md"
            color="#0891B2"
          />
        </Group>
      </header>

      <Drawer
        opened={opened}
        onClose={close}
        padding="xl"
        size="sm"
        title={
          <Group gap="xs">
            <IconShieldCheck size={24} color="#0891B2" stroke={2} />
            <Text className={jua.className} c="#0F766E" size="xl" fw={700}>
              Navigation
            </Text>
          </Group>
        }
        hiddenFrom="sm"
        position="right"
        overlayProps={{ opacity: 0.55, blur: 3 }}
        styles={{
          content: {
            background: "linear-gradient(180deg, #ECFEFF 0%, #CFFAFE 100%)",
          },
          header: {
            backgroundColor: "transparent",
            borderBottom: "1px solid #67E8F9",
            paddingBottom: 16,
          },
          body: {
            backgroundColor: "transparent",
            paddingTop: 24,
          },
        }}
      >
        <Stack gap="md" className={jua.className}>
          {links.map((link) =>
            link.primary ? (
              <Button
                key={link.href}
                component={Link}
                href={link.href}
                size="lg"
                radius="xl"
                fullWidth
                rightSection={<IconChevronRight size={20} stroke={2.5} />}
                onClick={close}
                style={{
                  background:
                    "linear-gradient(135deg, #0891B2 0%, #06B6D4 100%)",
                  fontSize: "16px",
                  fontWeight: 600,
                  height: 56,
                  boxShadow: "0 4px 16px rgba(6, 182, 212, 0.3)",
                  transition: "all 0.3s ease",
                }}
              >
                {link.label}
              </Button>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                className={classes.drawerLink}
                onClick={close}
                style={{
                  fontSize: "17px",
                  color: "#0F766E",
                  fontWeight: 600,
                  padding: "16px 20px",
                  borderRadius: "12px",
                  transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                  display: "flex",
                  alignItems: "center",
                  border: "2px solid transparent",
                  backgroundColor: "rgba(255, 255, 255, 0.6)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor =
                    "rgba(139, 92, 246, 0.08)";
                  e.currentTarget.style.borderColor = "rgba(139, 92, 246, 0.2)";
                  e.currentTarget.style.color = "#8B5CF6";
                  e.currentTarget.style.transform = "translateX(4px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor =
                    "rgba(255, 255, 255, 0.6)";
                  e.currentTarget.style.borderColor = "transparent";
                  e.currentTarget.style.color = "#0F766E";
                  e.currentTarget.style.transform = "translateX(0)";
                }}
              >
                <Text fw={600}>{link.label}</Text>
              </Link>
            )
          )}
        </Stack>

        <Divider my="xl" color="#67E8F9" />

        <Box
          p="xl"
          style={{
            background: "linear-gradient(135deg, #E0F2FE 0%, #BAE6FD 100%)",
            borderRadius: "16px",
            border: "1px solid #7DD3FC",
          }}
        >
          <Group gap="xs" mb="sm">
            <IconShieldCheck size={22} color="#0891B2" stroke={2} />
            <Text size="md" fw={700} c="#0C4A6E">
              Online Safety for Children
            </Text>
          </Group>
          <Text size="sm" c="#475569" style={{ lineHeight: 1.6 }}>
            Interactive lessons designed for children aged 7-11, empowering
            parents to guide safe digital experiences.
          </Text>
        </Box>
      </Drawer>
    </Box>
  );
}
