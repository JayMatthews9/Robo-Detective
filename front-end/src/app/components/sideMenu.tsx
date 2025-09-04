"use client"
import React, { useState } from "react";
import { useRouter, usePathname } from "next/navigation";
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
  IconPencil,
  IconTrash,
} from "@tabler/icons-react";
import {
  Center,
  Stack,
  Tooltip,
  UnstyledButton,
  Modal,
  Avatar,
  Button,
  Text,
  ActionIcon,
  Anchor,
  Badge,
  Group,
  Table,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { MantineLogo } from "@mantinex/mantine-logo";
import classes from "../css/NavbarMinimal.module.css";
import Image from 'next/image';
import { SideBarLogo } from "./sideBarLogo";

interface NavbarLinkProps {
  icon: typeof IconHome2;
  label: string;
  active?: boolean;
  onClick?: () => void;
}

function NavbarLink({ icon: Icon, label, active, onClick }: NavbarLinkProps) {
  return (
    <Tooltip label={label} position="right" transitionProps={{ duration: 0 }}>
      {active ? (
        <UnstyledButton
          onClick={onClick}
          className={classes.linkActive}   // different class for active
          aria-current="page"
        >
          <Icon size={20} stroke={1.5} color="#406ca3" />
        </UnstyledButton>
      ) : (
        <UnstyledButton
          onClick={onClick}
          className={classes.link}
        >
          <Icon size={20} stroke={1.5} color="whitesmoke" />
        </UnstyledButton>
      )}
    </Tooltip>
  );
}

const mockdata = [
  { icon: IconHome2, label: "Home", path: "/" },
  { icon: IconUserHeart, label: "Parents", path: "/forParents" },
  { icon: IconGauge, label: "Dashboard", path: "/dashBoard" },
  { icon: IconDeviceDesktopAnalytics, label: "Analytics", path: "/analytics" },
  { icon: IconDeviceGamepad2, label: "Game", path: "/gamePage" },
  // { icon: IconFingerprint, label: "Security", path: "/security" },
  // { icon: IconSettings, label: "Settings", path: "/settings" },
  // { icon: IconUser, label: "Account", path: "/account" },
];

const data = [
  {
    avatar:
      "https://raw.githubusercontent.com/mantinedev/mantine/master/.demo/avatars/avatar-1.png",
    name: "Robert Wolfkisser",

  },
  {
    avatar:
      "https://raw.githubusercontent.com/mantinedev/mantine/master/.demo/avatars/avatar-7.png",
    name: "Jill Jailbreaker",

  },
  {
    avatar:
      "https://raw.githubusercontent.com/mantinedev/mantine/master/.demo/avatars/avatar-2.png",
    name: "Henry Silkeater",

  },
  {
    avatar:
      "https://raw.githubusercontent.com/mantinedev/mantine/master/.demo/avatars/avatar-3.png",
    name: "Bill Horsefighter",

  },
  {
    avatar:
      "https://raw.githubusercontent.com/mantinedev/mantine/master/.demo/avatars/avatar-10.png",
    name: "Jeremy Footviewer",

  },
];



function UsersTable() {
  return (
    <Table withRowBorders={false} verticalSpacing="sm" highlightOnHover>
      <Table.Tbody>
        {data.map((item) => (
          <Table.Tr key={item.name}>
            <Table.Td>
              <Group gap="sm" justify="center">
                <Avatar size={30} src={item.avatar} radius={30} />
                <Button  radius="md"  variant="transparent" color="gray">
                  <Text fz="sm">
                  {item.name}
                </Text></Button>
              </Group>
            </Table.Td>
          </Table.Tr>
        ))}
      </Table.Tbody>
    </Table>
  );
}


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

  const [opened, { open, close }] = useDisclosure(false);

  return (
    <nav className={classes.navbar} style={{ height: "100vh" }}>
      <Center>
        <SideBarLogo />
      </Center>

      <div className={classes.navbarMain}>
        <Stack justify="center" gap={0}>
          {links}
        </Stack>
      </div>

      {/* <Modal
        opened={opened}
        onClose={close}
        title="Change Profile"
        overlayProps={{ backgroundOpacity: 0.55, blur: 3 }}
        centered
        size="lg"
      >
        <Table.ScrollContainer minWidth={200}>
          <UsersTable />
        </Table.ScrollContainer>
      </Modal> */}

      {/* <Stack justify="center" gap={0}>
        <NavbarLink
          icon={IconSwitchHorizontal}
          label="Change Profiles"
          onClick={open}
        />
        <NavbarLink
          icon={IconLogout}
          label="Logout"
          onClick={() => alert("Logout clicked")}
        />
      </Stack> */}
    </nav>
  );
}
