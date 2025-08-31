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
[
  {
    "title": "AI Images vs Real Photography: Can You Tell the Difference?",
    "author": "Tech Insights Magazine",
    "date": "2025-07-15",
    "summary": "With tools like MidJourney and Stable Diffusion, AI-generated photos are nearly indistinguishable from real images. Experts share how subtle details reveal authenticity.",
    "content_link": "https://example.com/articles/ai-vs-real-photos",
    "content": "AI-powered tools like MidJourney and Stable Diffusion have revolutionized visual creativity. With a simple prompt, anyone can generate images that mimic the precision and beauty of professional photography. This democratization of image creation has sparked new artistic movements and provided advertisers and creators with cost-effective solutions.\n\nYet, the line between authentic and synthetic images is becoming increasingly difficult to draw. Experts often point to irregularities such as warped hands, unnatural shadows, or unrealistic reflections as indicators of AI manipulation. But as algorithms improve, even these cues are fading, leaving audiences questioning what can be trusted.\n\nThe debate goes beyond aesthetics—it touches on ethics and authenticity. If AI can generate flawless portraits or landscapes, what does this mean for professional photographers? And more importantly, how will society adapt to a world where seeing is no longer believing?"
  },
  {
    "title": "The Rise of AI-Generated News: What It Means for Readers",
    "author": "Digital Ethics Today",
    "date": "2025-08-02",
    "summary": "News agencies are experimenting with AI-written reports. While efficient, this raises questions about bias, fact-checking, and the erosion of human journalism.",
    "content_link": "https://example.com/articles/ai-generated-news",
    "content": "Many newsrooms are turning to artificial intelligence to handle the growing demand for content. AI can draft financial reports, summarize sports events, and even write short local news updates in seconds. For media organizations under pressure to cut costs, this promises efficiency and scale like never before.\n\nBut critics argue that speed often comes at the expense of accuracy. AI systems learn from existing data, which means they can amplify biases or replicate misinformation if not carefully monitored. Without strong editorial oversight, errors may slip through, and subtle nuances in storytelling may be lost.\n\nFor readers, this shift introduces new challenges. While AI may make information more accessible, it could also erode trust if audiences cannot distinguish between human judgment and machine output. The future of journalism may lie in a hybrid approach where AI handles routine stories, but humans remain guardians of depth and integrity."
  },
  {
    "title": "Deepfake Videos: Entertainment or Misinformation?",
    "author": "Future Media Review",
    "date": "2025-06-29",
    "summary": "Deepfake technology blurs the line between authentic and synthetic video content. Researchers warn of risks in politics and online trust.",
    "content_link": "https://example.com/articles/deepfake-entertainment-vs-misinformation",
    "content": "Deepfake technology uses AI to superimpose faces and voices in a way that makes fabricated videos look convincingly real. In the entertainment industry, this has opened up creative opportunities such as realistic special effects and resurrecting historical figures on screen.\n\nHowever, the same technology has been weaponized to mislead audiences. Deepfakes have appeared in political campaigns, misinformation campaigns, and malicious hoaxes. The ability to manipulate reality so convincingly threatens public trust in video evidence, a medium once considered the gold standard of authenticity.\n\nResearchers and policymakers are racing to keep up. Some advocate for advanced detection tools, while others push for stricter regulations. In the meantime, consumers must learn to question even the most convincing footage, making digital literacy more important than ever."
  },
  {
    "title": "AI-Generated Text vs Human Writing: Spotting the Subtle Clues",
    "author": "AI Literacy Hub",
    "date": "2025-05-20",
    "summary": "From essays to social posts, AI text is harder to identify. Linguists explain recurring patterns in word choice, tone, and coherence that differentiate AI writing.",
    "content_link": "https://example.com/articles/ai-vs-human-writing",
    "content": "Artificial intelligence has reached a point where it can produce essays, blog posts, and even creative stories that read like they were written by a person. For many, this blurring of authorship raises questions about originality, authenticity, and intellectual property.\n\nLinguists, however, point to subtle differences that reveal AI's hand. Machines often write with excessive fluency, avoid personal anecdotes, and display repetitive sentence structures. Emotional depth and contextual awareness—hallmarks of human writing—are harder for AI to replicate convincingly.\n\nAs these tools become more widespread, educators, businesses, and policymakers must adapt. The challenge is not only in spotting AI writing but also in deciding how society should embrace or regulate its use."
  },
  {
    "title": "How Schools Are Teaching Kids to Identify AI-Generated Content",
    "author": "EdTech Journal",
    "date": "2025-07-05",
    "summary": "Classrooms worldwide are introducing lessons on AI literacy. Students practice spotting AI-generated images, essays, and even music tracks.",
    "content_link": "https://example.com/articles/ai-literacy-in-schools",
    "content": "Schools are starting to integrate AI literacy into their curricula, recognizing that future generations will grow up in a world full of synthetic media. Teachers are designing interactive lessons that expose students to AI-generated essays, altered photos, and even fabricated audio clips.\n\nThese lessons are not just about technical skills but also critical thinking. By comparing real and AI-generated content, students learn to question sources, evaluate credibility, and recognize common red flags. Discussions also cover the ethical side of AI, including plagiarism, consent, and the risks of spreading misinformation.\n\nThe goal is to empower students to become discerning digital citizens. Understanding how AI works, and its potential pitfalls, ensures that young people are not passive consumers but active participants in shaping a responsible digital future."
  }
]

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
