"use client";

import { Box, Title, Text} from "@mantine/core";
import { Jua } from "next/font/google";
import classes from "../css/AboutUs.module.css";
import { HeaderMegaMenu } from "../components/navbar";
import TeamSection from "../components/teamSection";
import GoalsSection from "../components/goalsSection";
import { FooterCentered } from '../components/footer';


const jua = Jua({ subsets: ["latin"], weight: "400", display: "swap" });

export default function AboutUsPage() {
  return (
    <section style={{background:"white"}}>
        <HeaderMegaMenu />
      <main className={classes.page}>
        
        {/* Title + quote */}
        <Box className={classes.header}>
          <Title order={1} className={`${jua.className} ${classes.title}`}>
            About Robo Detective
          </Title>
          <Text className={classes.quote} c="turquoise">
            "Staying safe online shouldn't be boring, nor hard."
          </Text>
          <Text className={classes.description}>
            Robo Detective is an educational platform designed for primary school aged children aged
            and their parents. Through interactive games, practical
            lessons, and clear parental dashboards, we make online safety
            approachable, engaging, and effective.
          </Text>
        </Box>

        {/* Goals section */}
        <GoalsSection />

        <div className={classes.teamDiv}>
        <TeamSection />
        </div>
      </main>
      <FooterCentered />
      
    </section>
  );
}
