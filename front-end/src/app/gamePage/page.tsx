import { Button, Container, Group, Text } from '@mantine/core';
import { GithubIcon } from '@mantinex/dev-icons';
import classes from '../css/HeroTitle.module.css';
import { SideBar } from '../components/sideMenu';
import { TextGamePanel } from '../components/TextGame';

export default function Home() {
  return (
    <>
        {/* Content area with sidebar and main side-by-side */}
        <div style={{ display: 'flex', flex: 1 }}>
          <SideBar />
          <main style={{ flex: 1 }}>
            <div className={classes.wrapper}>
              <Container size={1400} className={classes.inner}>
                <h1 className={classes.title}>
                  Welcome to the{' '}
                  <Text
                    component="span"
                    variant="gradient"
                    gradient={{ from: 'orange', to: 'red' }}
                    inherit
                  >
                    ultimate game hub
                  </Text>{' '}
                  — where you can play, compete, and level up with dynamic challenges and interactive features
                </h1>


                <Text className={classes.description} c="dimmed">
                  Build fully functional accessible web applications with ease – Mantine includes more
                  than 100 customizable components and hooks to cover you in any situation
                </Text>

                <TextGamePanel/>
              </Container>
            </div>
          </main>

      </div>
    </>
  );
}
