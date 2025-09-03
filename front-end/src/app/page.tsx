import { Button, Container, Group, Text } from '@mantine/core';
import { GithubIcon } from '@mantinex/dev-icons';
import classes from './css/HeroTitle.module.css';
import { FooterCentered } from './components/footer';
import { HeaderMegaMenu } from './components/navbar';
import Hero from './components/mainHero'; 

export default function Home() {
  return (
    <>
      <HeaderMegaMenu />

      {/* Main content area that expands */}
      <main style={{ flex: 1 }}>
        <div className={classes.wrapper}>
          <Hero />
        </div>
      </main>

      <FooterCentered />
    </>
  );
}
