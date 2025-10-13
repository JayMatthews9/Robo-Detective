/**
 * @fileoverview Vertical sidebar navigation with icon-based links and active route highlighting.
 *
 * @remarks
 * - Built with Mantine {@link https://mantine.dev/core/unstyled-button/ | UnstyledButton},
 *   {@link https://mantine.dev/core/tooltip/ | Tooltip}, and layout primitives.
 * - Integrates Next.js `useRouter` and `usePathname` for route navigation and active-state detection.
 * - Compact, visually distinct design suited for dashboard or module-based layouts.
 * - Includes {@link SideBarLogo} at the top as a home button.
 */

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

/**
 * Props for a single sidebar link button.
 *
 * @property icon - Tabler icon component for the link.
 * @property label - Tooltip label shown on hover.
 * @property active - Whether the link corresponds to the current page.
 * @property onClick - Click handler used to trigger route navigation.
 */
interface NavbarLinkProps {
  icon: typeof IconHome2;
  label: string;
  active?: boolean;
  onClick?: () => void;
}

/**
 * Individual sidebar navigation button.
 *
 * @remarks
 * - Renders a square icon-only button with hover animations and color transitions.
 * - When `active`, displays a cyan vertical accent bar and highlighted background.
 * - Includes a tooltip for accessibility and to clarify icon meaning.
 * - Intended for internal use within {@link SideBar}.
 *
 * @param props - {@link NavbarLinkProps}
 * @returns A styled, interactive icon button with tooltip and optional active highlight.
 */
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

/**
 * Primary sidebar navigation component.
 *
 * @remarks
 * **Layout & Structure**
 * - Top: {@link SideBarLogo} linking to home.
 * - Middle: Stack of interactive {@link NavbarLink} icons (generated from `mockdata`).
 * - Bottom: Decorative horizontal bar (gradient accent).
 *
 * **Behavior**
 * - Uses `useRouter()` for navigation and `usePathname()` to determine the active route.
 * - Hover state subtly shifts icons to the right with a color change.
 * - Active state displays a cyan accent bar to indicate current location.
 *
 * **Styling**
 * - Gradient background, rounded icons, and smooth transitions for modern dashboard aesthetics.
 * - Uses styles from `NavbarMinimal.module.css` for additional effects.
 *
 * @returns A fixed-height, gradient-styled sidebar with active route tracking and interactive icons.
 *
 * @example
 * // When embedding in a dashboard layout:
 * import { SideBar } from "@/components/sideMenu";
 *
 * export default function DashboardLayout({ children }: { children: React.ReactNode }) {
 *   return (
 *     <div style={{ display: "flex" }}>
 *       <SideBar />
 *       <main style={{ flex: 1 }}>{children}</main>
 *     </div>
 *   );
 * }
 */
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
