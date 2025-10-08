import {
  Card,
  Center,
  Image,
  Text,
  Tooltip,
  Badge,
  Box,
  Stack,
} from "@mantine/core";
import { useState } from "react";
import { IconInfoCircle } from "@tabler/icons-react";

interface TipData {
  text: string;
  highlight?: string;
  position?: string;
}

interface CardProps {
  imageOrText: string;
  isTutorial?: boolean;
  tips?: TipData[];
}

export function TextGameCard({
  imageOrText,
  isTutorial = false,
  tips = [],
}: CardProps) {
  const isUrl = imageOrText.startsWith("http");
  const [hoveredTip, setHoveredTip] = useState<number | null>(null);

  // Function to highlight text with tips
  const renderTextWithTips = (text: string) => {
    if (!isTutorial || tips.length === 0) {
      return text;
    }

    let parts: (string | JSX.Element)[] = [text];

    tips.forEach((tip, index) => {
      if (!tip.highlight) return;

      const newParts: (string | JSX.Element)[] = [];

      parts.forEach((part) => {
        if (typeof part === "string") {
          const splitParts = part.split(tip.highlight!);
          splitParts.forEach((splitPart, i) => {
            newParts.push(splitPart);
            if (i < splitParts.length - 1) {
              newParts.push(
                <Tooltip
                  key={`tip-${index}-${i}`}
                  label={
                    <Stack gap={4}>
                      <Text size="sm" fw={600}>
                        💡 Tip:
                      </Text>
                      <Text size="sm">{tip.text}</Text>
                    </Stack>
                  }
                  multiline
                  width={220}
                  withArrow
                  position="top"
                  transitionProps={{ duration: 200 }}
                  styles={{
                    tooltip: {
                      backgroundColor: "#1e293b",
                      padding: "12px",
                      borderRadius: "8px",
                    },
                  }}
                >
                  <Text
                    component="span"
                    style={{
                      backgroundColor:
                        hoveredTip === index ? "#FCD34D" : "#FEF3C7",
                      padding: "2px 6px",
                      borderRadius: "4px",
                      cursor: "help",
                      fontWeight: 700,
                      transition: "all 0.2s ease",
                      borderBottom: "2px dashed #F59E0B",
                    }}
                    onMouseEnter={() => setHoveredTip(index)}
                    onMouseLeave={() => setHoveredTip(null)}
                  >
                    {tip.highlight}
                  </Text>
                </Tooltip>
              );
            }
          });
        } else {
          newParts.push(part);
        }
      });

      parts = newParts;
    });

    return parts;
  };

  return (
    <Center style={{ width: "100%", padding: "16px", position: "relative" }}>
      {isUrl ? (
        <Box style={{ position: "relative", width: "100%" }}>
          <Image src={imageOrText} height={400} fit="contain" />
          {isTutorial && tips.length > 0 && (
            <Box
              style={{
                position: "absolute",
                top: 8,
                right: 8,
                display: "flex",
                gap: 8,
                flexWrap: "wrap",
                maxWidth: "200px",
              }}
            >
              {tips.map((tip, index) => (
                <Tooltip
                  key={index}
                  label={
                    <Stack gap={4}>
                      <Text size="sm" fw={600}>
                        💡 Tip:
                      </Text>
                      <Text size="sm">{tip.text}</Text>
                    </Stack>
                  }
                  multiline
                  width={220}
                  withArrow
                  transitionProps={{ duration: 200 }}
                  styles={{
                    tooltip: {
                      backgroundColor: "#1e293b",
                      padding: "12px",
                      borderRadius: "8px",
                    },
                  }}
                >
                  <Badge
                    size="lg"
                    radius="md"
                    variant="filled"
                    style={{
                      backgroundColor:
                        hoveredTip === index ? "#3B82F6" : "#60A5FA",
                      cursor: "help",
                      transition: "all 0.2s ease",
                    }}
                    onMouseEnter={() => setHoveredTip(index)}
                    onMouseLeave={() => setHoveredTip(null)}
                    leftSection={<IconInfoCircle size={16} />}
                  >
                    Tip {index + 1}
                  </Badge>
                </Tooltip>
              ))}
            </Box>
          )}
        </Box>
      ) : (
        <Box style={{ width: "100%", position: "relative" }}>
          <Text
            size="xl"
            fw={700}
            c="#1e293b"
            ta="center"
            style={{
              fontSize: "clamp(1.5rem, 4vw, 2rem)",
              lineHeight: 1.4,
              letterSpacing: "0.5px",
              minHeight: 80,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexDirection: "column",
            }}
          >
            {renderTextWithTips(imageOrText)}
          </Text>

          {isTutorial && tips.length > 0 && (
            <Box
              style={{
                position: "absolute",
                top: -8,
                right: -8,
              }}
            >
              <Badge
                size="sm"
                radius="md"
                variant="gradient"
                gradient={{ from: "#3B82F6", to: "#8B5CF6", deg: 135 }}
                leftSection={<IconInfoCircle size={14} />}
              >
                {tips.length} {tips.length === 1 ? "Tip" : "Tips"} Available
              </Badge>
            </Box>
          )}
        </Box>
      )}
    </Center>
  );
}
