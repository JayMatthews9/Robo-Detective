"use client";

import {BrandButton} from './brandButton'
import {
  Box,
  Group,
  useMantineTheme,
  Burger,
  Drawer,
  Stack,
  Text,
  Divider,
  ScrollArea
} from '@mantine/core';

import { useDisclosure } from "@mantine/hooks";

import classes from '../css/HeaderMegaMenu.module.css';
import Link from 'next/link';
import { Jua } from "next/font/google";


const jua = Jua({ subsets: ["latin"], weight: "400" });


export function HeaderMegaMenu() {
  const theme = useMantineTheme();
  const [opened, { toggle, close }] = useDisclosure(false);

  const links = [
    { href: "/forParents", label: "Parents" },
    { href: "/learn", label: "Learn" },
    { href: "/aboutUs", label: "About us" },
  ];

  return (
    <Box pb={120}>
      <header className={classes.header}>
        <Group justify="space-between" align="center" h="100%">
          <BrandButton />          

          <Group h="100%" gap={24} visibleFrom="sm" className={jua.className}>
            <a href="/forParents" className={classes.link}>
              Parents
            </a>

            <a href="/gamePage" className={classes.link}>
              Learn
            </a>

            <a href="/aboutUs" className={classes.link}>
              About us
            </a>
          </Group>

          {/* ------- Login menu aligned right ------- */}
          {/* <Group visibleFrom="sm">
            <ActionToggle></ActionToggle>
            <Button component="a" href="/authenticationForm" variant="default">Log in</Button>
            <Button component="a" href="/signUpForm">Sign up</Button>
            
          </Group> */}

          <Burger
            opened={opened}
            onClick={toggle}
            aria-label="Toggle navigation"
            hiddenFrom="sm"
            color="white"
          />
        </Group>
      </header>

      <Drawer
        opened={opened}
        onClose={close}
        padding="md"
        size="xs"
        title={<Text className={jua.className} c="white" fz="lg">Menu</Text>}
        hiddenFrom="sm"
        overlayProps={{ opacity: 0.4, blur: 2 }}
        styles={{
          content: {
          backgroundColor: "rgba(84, 189, 255, 1)"},
          header: {
            backgroundColor: "rgba(84, 189, 255, 1)"},
          body:{
            backgroundColor: "rgba(84, 189, 255, 1)"}}}
      >
        <Divider mb="sm" color="white"/>
        <ScrollArea.Autosize mah="70vh" type="auto">
          <Stack gap="xs" className={jua.className}>
            {links.map((l) => (
              <Link key={l.href} href={l.href} className={classes.drawerLink} onClick={close}>
                {l.label}
              </Link>
            ))}
          </Stack>
        </ScrollArea.Autosize>
      </Drawer>
    </Box>
  );
}