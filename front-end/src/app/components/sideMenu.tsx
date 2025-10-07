"use client";

import React, { useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import {
  IconDeviceDesktopAnalytics,
  IconGauge,
  IconHome2,
  IconUserHeart,
  IconDeviceGamepad2,
} from "@tabler/icons-react";
import { Center, Stack, Tooltip, UnstyledButton, Box } from "@mantine/core";
import classes from "../css/NavbarMinimal.module.css";
import { SideBarLogo } from "./sideBarLogo";

interface NavbarLinkProps {
  icon: typeof IconHome2;
  label: string;
  active?: boolean;
  onClick?: () => void;
}

function NavbarLink({ icon: Icon, label, active, onClick }: NavbarLinkProps) {
  return (
    <Tooltip
      label={label}
      position="right"
      transitionProps={{ duration: 200 }}
      withArrow
      arrowSize={8}
      styles={{
        tooltip: {
          backgroundColor: "#0F172A",
          color: "white",
          fontWeight: 600,
          fontSize: "14px",
          padding: "8px 12px",
          borderRadius: "8px",
        },
      }}
    >
      <UnstyledButton
        onClick={onClick}
        style={{
          width: 56,
          height: 56,
          borderRadius: "16px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: active ? "#0891B2" : "#64748B",
          backgroundColor: active ? "rgba(6, 182, 212, 0.12)" : "transparent",
          border: "2px solid transparent",
          transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
          position: "relative",
        }}
        onMouseEnter={(e) => {
          if (!active) {
            e.currentTarget.style.backgroundColor = "rgba(139, 92, 246, 0.08)";
            e.currentTarget.style.color = "#5a01ffff";
            e.currentTarget.style.transform = "translateX(4px)";
          }
        }}
        onMouseLeave={(e) => {
          if (!active) {
            e.currentTarget.style.backgroundColor = "transparent";
            e.currentTarget.style.color = "#64748B";
            e.currentTarget.style.transform = "translateX(0)";
          }
        }}
      >
        <Icon size={24} stroke={2} />
        {active && (
          <Box
            style={{
              position: "absolute",
              left: -2,
              top: "50%",
              transform: "translateY(-50%)",
              width: 4,
              height: 32,
              backgroundColor: "#0891B2",
              borderRadius: "0 4px 4px 0",
              boxShadow: "0 0 12px rgba(6, 182, 212, 0.4)",
            }}
          />
        )}
      </UnstyledButton>
    </Tooltip>
  );
}

const mockdata = [
  { icon: IconHome2, label: "Home", path: "/" },
  { icon: IconUserHeart, label: "For Parents", path: "/forParents" },
  { icon: IconGauge, label: "Dashboard", path: "/dashBoard" },
  { icon: IconDeviceDesktopAnalytics, label: "Analytics", path: "/analytics" },
  { icon: IconDeviceGamepad2, label: "Modules", path: "/modulePage" },
];

export function SideBar() {
  const router = useRouter();
  const pathname = usePathname();

  const currentIndex = mockdata.findIndex((link) => link.path === pathname);
  const [active, setActive] = useState(currentIndex === -1 ? 0 : currentIndex);

  const handleClick = (index: number, path: string) => {
    setActive(index);
    router.push(path);
  };

  const links = mockdata.map((link, index) => (
    <NavbarLink
      {...link}
      key={link.label}
      active={index === active}
      onClick={() => handleClick(index, link.path)}
    />
  ));

  return (
    <nav
      className={classes.navbar}
      style={{
        height: "100vh",
        width: 88,
        background: "linear-gradient(180deg, #ECFEFF 0%, #CFFAFE 100%)",
        borderRight: "1px solid #67E8F9",
        padding: "24px 16px",
        display: "flex",
        flexDirection: "column",
        gap: "32px",
        boxShadow: "4px 0 16px rgba(6, 182, 212, 0.08)",
      }}
    >
      <Center>
        <SideBarLogo />
      </Center>

      <Stack justify="flex-start" gap={12} style={{ flex: 1 }}>
        {links}
      </Stack>

      <Center>
        <Box
          style={{
            width: 40,
            height: 4,
            background: "linear-gradient(90deg, #06B6D4 0%, #0891B2 100%)",
            borderRadius: "2px",
          }}
        />
      </Center>
    </nav>
  );
}
