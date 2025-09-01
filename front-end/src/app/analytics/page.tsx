import { Button, Container, Group, Text } from '@mantine/core';
import classes from '../css/HeroTitle.module.css';
import { SideBar } from '../components/sideMenu';
import { ExampleLineChart } from '../components/LineGraph';

export default function Home() {
  return (
    <>
        {/* Content area with sidebar and main side-by-side */}
        <div style={{ display: 'flex', flex: 1 }}>
          <SideBar />
          <main style={{ flex: 1 }}>
            <div className={classes.wrapper}>
              <Container size={700} className={classes.inner}>
                <ExampleLineChart/>
              </Container>
            </div>
          </main>
      </div>
    </>
  );
}
