"use client";

import { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation"; // Add usePathname
import {
  IconCalendarStats,
  IconDeviceDesktopAnalytics,
  IconFingerprint,
  IconGauge,
  IconHome2,
  IconLogout,
  IconSettings,
  IconSwitchHorizontal,
  IconUser,
  IconDeviceGamepad2,
  IconUserHeart,
} from "@tabler/icons-react";
import { Center, Stack, Tooltip, UnstyledButton } from "@mantine/core";
import { MantineLogo } from "@mantinex/mantine-logo";
import classes from "../css/NavbarMinimal.module.css";

interface NavbarLinkProps {
  icon: typeof IconHome2;
  label: string;
  active?: boolean;
  onClick?: () => void;
}

function NavbarLink({ icon: Icon, label, active, onClick }: NavbarLinkProps) {
  return (
    <Tooltip label={label} position="right" transitionProps={{ duration: 0 }}>
      <UnstyledButton
        onClick={onClick}
        className={classes.link}
        data-active={active || undefined}
      >
        <Icon size={20} stroke={1.5} />
      </UnstyledButton>
    </Tooltip>
  );
}

const mockdata = [
  { icon: IconHome2, label: "Home", path: "/" },
  { icon: IconUserHeart, label: "Parents", path: "/forParents" },
  { icon: IconGauge, label: "Dashboard", path: "/dashBoard" },
  { icon: IconDeviceDesktopAnalytics, label: "Analytics", path: "/analytics" },
  { icon: IconDeviceGamepad2, label: "Game", path: "/gamePage" },
  { icon: IconFingerprint, label: "Security", path: "/security" },
  { icon: IconSettings, label: "Settings", path: "/settings" },
  { icon: IconUser, label: "Account", path: "/account" },
];

export function SideBar() {
  const router = useRouter();
  const pathname = usePathname();

  // Find index matching current path or default to 0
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
    <nav className={classes.navbar} style={{ height: "100vh" }}>
      <Center>
        <MantineLogo type="mark" size={30} />
      </Center>

      <div className={classes.navbarMain}>
        <Stack justify="center" gap={0}>
          {links}
        </Stack>
      </div>

      <Stack justify="center" gap={0}>
        <NavbarLink
          icon={IconSwitchHorizontal}
          label="Change Profiles"
          onClick={() => alert("Change account clicked")}
        />
        <NavbarLink
          icon={IconLogout}
          label="Logout"
          onClick={() => alert("Logout clicked")}
        />
      </Stack>
    </nav>
  );
}
