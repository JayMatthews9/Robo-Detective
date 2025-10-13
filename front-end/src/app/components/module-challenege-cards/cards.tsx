/**
 * @fileoverview Responsive grid of module challenge cards.
 *
 * @remarks
 * Displays lesson/module tiles with image, title, description, and a primary CTA.
 * Completed items show a check badge and green styling. Cards are clickable and
 * also include a button that navigates to the same route.
 */

"use client";

import {
  AspectRatio,
  Button,
  Card,
  Container,
  Group,
  Image,
  SimpleGrid,
  Text,
  Box,
  Badge,
} from "@mantine/core";
import { Jua } from "next/font/google";
import { IconArrowRight, IconCheck } from "@tabler/icons-react";
import { useMediaQuery } from "@mantine/hooks";
import { useRouter } from "next/navigation";

const jua = Jua({ subsets: ["latin"], weight: "400", display: "swap" });

/**
 * Card data for a module/lesson tile.
 *
 * @property title  - Card heading.
 * @property image  - Preview image URL.
 * @property desc   - Short description shown under the title.
 * @property href   - Route to navigate to when the card/button is clicked.
 * @property status - Optional status flag (e.g., `"completed"`).
 */
type Article = {
  title: string;
  image: string;
  desc: string;
  href: string;
  status?: string;
};

type ArticlesCardsGridProps = {
  data: Article[];
};

/**
 * Grid of interactive module challenge cards.
 *
 * @remarks
 * - Each card navigates to its `href` on click via Next.js router.
 * - When `status === "completed"`, shows a floating check icon and green CTA.
 * - The internal CTA button stops event propagation to avoid double navigation.
 * - Uses Mantine `SimpleGrid` for responsive layout (1/2/3 columns).
 * - Special-case badge: shows “⚠️ Advanced Module” for the `"Text: Real vs AI"` title.
 *
 * @param props - Component props.
 * @param props.data - Cards to display.
 * @returns A responsive grid of lesson/module cards.
 */
export function ArticlesCardsGrid({ data }: ArticlesCardsGridProps) {
  const mobile = useMediaQuery("(max-width: 768px)");
  const router = useRouter();

  const cards = data.map((article) => {
    const isCompleted = article.status === "completed";

    const handleCardClick = () => {
      router.push(article.href);
    };

    return (
      <Card
        key={article.title}
        p={mobile ? "xl" : 32}
        radius="xl"
        withBorder
        shadow="lg"
        onClick={handleCardClick}
        style={{
          backgroundColor: "white",
          border: "3px solid #E0F2FE",
          transition: "all 0.3s ease",
          cursor: "pointer",
          position: "relative",
          overflow: "visible",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "translateY(-8px)";
          e.currentTarget.style.boxShadow =
            "0 16px 40px rgba(59, 130, 246, 0.25)";
          e.currentTarget.style.borderColor = "#3B82F6";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "translateY(0)";
          e.currentTarget.style.boxShadow = "0 8px 24px rgba(0, 0, 0, 0.1)";
          e.currentTarget.style.borderColor = "#E0F2FE";
        }}
      >
        {isCompleted && (
          <Box
            style={{
              position: "absolute",
              top: 20,
              right: 20,
              zIndex: 10,
              backgroundColor: "#10B981",
              borderRadius: "50%",
              padding: 12,
              boxShadow: "0 4px 12px rgba(16, 185, 129, 0.4)",
            }}
          >
            <IconCheck size={32} color="white" stroke={3} />
          </Box>
        )}

        <AspectRatio
          ratio={16 / 9}
          style={{
            borderRadius: 16,
            overflow: "hidden",
            marginBottom: 20,
          }}
        >
          <Image
            src={article.image}
            alt={article.title}
            style={{
              objectFit: "cover",
              filter: isCompleted ? "none" : "brightness(1.05)",
            }}
          />
        </AspectRatio>

        <Text
          className={jua.className}
          component="h3"
          style={{
            fontSize: mobile ? "1.8rem" : "2rem",
            fontWeight: 400,
            color: "#1E293B",
            margin: 0,
            marginBottom: 16,
            lineHeight: 1.3,
          }}
        >
          {article.title}
        </Text>

        {article.title === "Text: Real vs AI" && (
          <Badge
            size="lg" // bigger size
            radius="xl"
            variant="gradient"
            gradient={{ from: "#EF4444", to: "#B91C1C", deg: 135 }} // red gradient
            style={{
              paddingLeft: 16,
              paddingRight: 16,
              fontWeight: 700, // bold text
              fontSize: 12, // bigger font
              paddingBottom: 2,
              textTransform: "uppercase", // optional: to make it more "important"
            }}
          >
            ⚠️ Advanced Module
          </Badge>
        )}

        <Text
          size={mobile ? "md" : "lg"}
          c="#64748B"
          style={{
            lineHeight: 1.7,
            marginBottom: "1.5rem",
            fontSize: mobile ? "1rem" : "1.1rem",
          }}
        >
          {article.desc}
        </Text>

        <Button
          fullWidth
          mt="md"
          radius="xl"
          size="xl"
          rightSection={<IconArrowRight size={24} />}
          className={jua.className}
          onClick={(e) => {
            e.stopPropagation();
            router.push(article.href);
          }}
          style={{
            background: isCompleted
              ? "linear-gradient(135deg, #10B981 0%, #059669 100%)"
              : "linear-gradient(135deg, #3B82F6 0%, #2563EB 100%)",
            fontSize: mobile ? "1.2rem" : "1.3rem",
            fontWeight: 400,
            height: mobile ? 56 : 64,
            boxShadow: isCompleted
              ? "0 6px 16px rgba(16, 185, 129, 0.35)"
              : "0 6px 16px rgba(59, 130, 246, 0.35)",
            transition: "all 0.2s ease",
            border: "none",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-2px)";
            e.currentTarget.style.boxShadow = isCompleted
              ? "0 8px 24px rgba(16, 185, 129, 0.5)"
              : "0 8px 24px rgba(59, 130, 246, 0.5)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = isCompleted
              ? "0 6px 16px rgba(16, 185, 129, 0.35)"
              : "0 6px 16px rgba(59, 130, 246, 0.35)";
          }}
        >
          {isCompleted ? "Play Again" : "Let's Go!"}
        </Button>
      </Card>
    );
  });

  return (
    <Container py="xl" px={mobile ? "md" : 0} size="100%">
      <SimpleGrid
        cols={{ base: 1, sm: 2, lg: 3 }}
        spacing={{ base: "xl", sm: 32, lg: 40 }}
      >
        {cards}
      </SimpleGrid>
    </Container>
  );
}
