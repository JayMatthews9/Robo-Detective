// Child Page

import {
  Container,
  AspectRatio,
  Card,
  Image,
  SimpleGrid,
  Text,
} from "@mantine/core";

import classes from "../css/HeroTitle.module.css";
import { ArticlesCardsGrid } from "../components/module-challenege-cards/cards";

const mockdata = [
  // {
  //   title: "Passwords Module",
  //   image:
  //     "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNYCa7NFdnN3h1t9otxc2jU9fhUfQP4Iwpug&s",
  //   desc: "Learn how to create and evaluate secure passwords through hands-on activities.",
  //   href: "/challenge/passwords",
  // },
  {
    title: "Image Module",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQXZUplQ3k-cxMQa6qpTNDG9u-UiS5OQt7oTg&s",
    desc: "Explore visual content and interact with image-based lessons and exercises.",
    href: "/challenges/image",
  },
  {
    title: "Text Module",
    image:
      "https://helios-i.mashable.com/imagery/articles/05ysPoZ4XsaTphnWgwY0g4v/hero-image.fill.size_1248x702.v1729539125.jpg",
    desc: "Dive into text-based modules focusing on AI vs real text.",
    href: "/challenges/text",
  },
];

export default function Home() {
  return (
    <>
      {/* Content area with sidebar and main side-by-side */}
      <div style={{ display: "flex", flex: 1 }}>
        <main style={{ flex: 1 }}>
          <Container size={1400} className={classes.inner}>
            <h1 className={classes.title}>
              <Text
                component="span"
                variant="gradient"
                gradient={{ from: "orange", to: "red" }}
                inherit
              >
                Modules
              </Text>{" "}
              <Text className={classes.description} c="dimmed">
                Choose from a variety of modules and engage with interactive
                lessons featuring images, text, and password-based activities.
              </Text>
            </h1>
            <ArticlesCardsGrid data={mockdata} />
          </Container>
        </main>
      </div>
    </>
  );
}
