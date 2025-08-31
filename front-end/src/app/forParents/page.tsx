"use client";

import {
  Container,
  Grid,
  Button,
  Group,
  Text,
  SimpleGrid,
  Skeleton,
} from "@mantine/core";

import classes from "../css/HeroTitle.module.css";
import { SideBar } from "../components/sideMenu";
import { CardGradient } from "../components/cardGradient";
import { IconNews, IconGavel, IconSchool } from "@tabler/icons-react";

const mockNews = [
  {
    title: "Government launches AI literacy initiative in schools",
    url: "https://example.com/article-1",
  },
  {
    title: "How to help kids detect fake news and deepfakes",
    url: "https://example.com/article-2",
  },
  {
    title: "UNESCO pushes digital literacy globally",
    url: "https://example.com/article-3",
  },
  {
    title: "Top 5 AI-generated content red flags",
    url: "https://example.com/article-4",
  },
  {
    title: "UK schools introduce AI awareness week",
    url: "https://example.com/article-5",
  },
  {
    title: "Government launches AI literacy initiative in schools",
    url: "https://example.com/article-1",
  },
  {
    title: "Government launches AI literacy initiative in schools",
    url: "https://example.com/article-1",
  },
  {
    title: "Government launches AI literacy initiative in schools",
    url: "https://example.com/article-1",
  },
  {
    title: "Government launches AI literacy initiative in schools",
    url: "https://example.com/article-1",
  },
  {
    title: "Government launches AI literacy initiative in schools",
    url: "https://example.com/article-1",
  },
];

const governmentPolicies = [
  {
    title: "EU mandates AI content disclosure in education",
    url: "https://example.com/gov-policy-1",
  },
  {
    title: "US launches National AI Literacy program",
    url: "https://example.com/gov-policy-2",
  },
  {
    title: "Digital Safety Act for Schools now active",
    url: "https://example.com/gov-policy-3",
  },
  {
    title: "India integrates AI ethics into school curriculum",
    url: "https://example.com/gov-policy-4",
  },
  {
    title: "AI Transparency Bill passed in Australia",
    url: "https://example.com/gov-policy-5",
  },
];

const researchArticles = [
  {
    title: "Study: Teens struggle to identify deepfakes",
    url: "https://example.com/research-1",
  },
  {
    title: "AI literacy improves critical thinking in students",
    url: "https://example.com/research-2",
  },
  {
    title: "Oxford paper: AI in education – risks and rewards",
    url: "https://example.com/research-3",
  },
  {
    title: "Harvard study: Misinformation detection training effective",
    url: "https://example.com/research-4",
  },
  {
    title: "Report: Kids trust AI voices more than humans",
    url: "https://example.com/research-5",
  },
];

export default function forParents() {
  return (
    <>
      {/* Content area with sidebar and main side-by-side */}
      <div style={{ display: "flex", flex: 1 }}>
        <SideBar />
        <main style={{ flex: 1 }}>
          <div className={classes.wrapper}>
            <Container size={1400} className={classes.inner}>
              <h1 className={classes.title}>
                Welcome to the{" "}
                <Text
                  component="span"
                  variant="gradient"
                  gradient={{ from: "orange", to: "red" }}
                  inherit
                >
                  AI Awareness Zone
                </Text>{" "}
                — where young minds explore how to think critically, spot
                AI-generated content, and stay safe in a world of digital
                information and deepfakes.
              </h1>
            </Container>
            <Container size={1400} my="md">
              <Text ta="justify" className={classes.description} c="dimmed">
                Teaching children how to recognize real vs. AI-generated content
                is becoming essential in today’s digital world. With AI
                increasingly used to create text, images, and videos, it’s
                important for young people to develop critical thinking and
                media literacy skills. Governments and educators are emphasizing
                this need, with policies and curriculum updates focused on
                digital literacy. Research shows that early education on
                misinformation and AI awareness can protect children from online
                manipulation, improve their decision-making, and prepare them
                for a future where synthetic media is common.
              </Text>
              <Group className={classes.controls}>
                <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md">
                  <CardGradient
                    title="Latest News Articles"
                    description="Stay updated with the latest educational and AI news"
                    gradient={{ from: "pink", to: "orange" }}
                    IconComponent={IconNews}
                    newsItems={mockNews}
                    limit={10}
                  />
                  <Grid gutter="md">
                    <Grid.Col>
                      <CardGradient
                        title="Latest Government Policies"
                        description="Stay informed about how governments are shaping AI education"
                        gradient={{ from: "indigo", to: "violet" }}
                        IconComponent={IconGavel}
                        newsItems={governmentPolicies}
                      />
                    </Grid.Col>
                    <Grid.Col>
                      <CardGradient
                        title="Latest Research Articles"
                        description="Recent research on how children interact with AI and media"
                        gradient={{ from: "blue", to: "cyan" }}
                        IconComponent={IconSchool}
                        newsItems={researchArticles}
                      />
                    </Grid.Col>
                  </Grid>
                </SimpleGrid>
              </Group>
            </Container>
          </div>
        </main>
      </div>
    </>
  );
}
