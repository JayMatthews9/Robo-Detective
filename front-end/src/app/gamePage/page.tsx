import { Button, Container, Group, Text } from "@mantine/core";
import { GithubIcon } from "@mantinex/dev-icons";
import classes from "../css/HeroTitle.module.css";
import { SideBar } from "../components/sideMenu";
import { TextGamePanel } from "../components/TextGame";

export default function Home() {
  return (
    <>
      {/* Content area with sidebar and main side-by-side */}
      <div style={{ display: "flex", flex: 1 }}>
        <SideBar />
        <main style={{ flex: 1 }}>
          <div className={classes.wrapper}>
            <Container size={1400} className={classes.inner}>
              <h1 className={classes.title}>
                
                <Text
                  component="span"
                  variant="gradient"
                  gradient={{ from: "orange", to: "red" }}
                  inherit
                >
                  404
                </Text>{" "}
                
              </h1>

              <Text className={classes.description} c="dimmed">
                
              </Text>

              {/* <TextGamePanel /> */}
            </Container>
          </div>
        </main>
      </div>
    </>
  );
}
