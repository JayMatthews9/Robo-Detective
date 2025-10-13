/**
 * @fileoverview Content card for game slides that renders either text (with inline tips) or an image (with optional magnifier).
 *
 * @remarks
 * - Text mode: optional highlightable tips with tooltips and a toggle badge.
 * - Image mode: uses {@link ImageMagnifier} for `M-IMAGES`; otherwise a single tips badge tooltip.
 * - Designed for use inside carousel-based game panels.
 */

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
import { JSX, useState } from "react";
import { IconInfoCircle } from "@tabler/icons-react";
import { ImageMagnifier } from "./ImageMagnifier";

interface TipData {
  text: string;
  highlight?: string;
  position?: string;
}

interface CardProps {
  imageOrText: string;
  isTutorial?: boolean;
  tips?: TipData[];
  gameModule?: string;
}

/**
 * Game slide card that displays text with inline tip highlights or an image (with magnifier for M-IMAGES).
 *
 * @remarks
 * - Detects URL via `startsWith("http")` to switch between text/image modes.
 * - Text mode: "Tips" badge toggles inline highlight rendering; each highlight shows a tooltip on hover.
 * - Image mode: `M-IMAGES` → {@link ImageMagnifier}; otherwise a single badge tooltip listing all tips.
 * - Hover state tracked per tip for subtle highlight emphasis.
 *
 * @param props - {@link CardProps}
 * @returns A centered card with responsive text or image and contextual tips UI.
 */
export function TextGameCard({
  imageOrText,
  isTutorial = false,
  tips = [],
  gameModule = "",
}: CardProps) {
  const isUrl = imageOrText.startsWith("http");
  const [hoveredTip, setHoveredTip] = useState<number | null>(null);
  const [showTips, setShowTips] = useState(false); // New state to control tip visibility

  /**
  * Render the given text with inline highlighted spans for each tip highlight.
  *
  * @remarks
  * - No-op if there are no tips or tips are hidden (badge toggle).
  * - Splits by exact `tip.highlight` substrings; wraps matches with a tooltip and styled span.
  *
  * @param text - Source text to annotate.
  * @returns Array of strings/elements with highlighted tip spans inserted.
  */
  const renderTextWithTips = (text: string) => {
    // Only show highlights if showTips is true
    if (tips.length === 0 || !showTips) {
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
                  w={220}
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
                      fontSize: "inherit",
                      lineHeight: "inherit",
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
      {/* Tips Badge - Always in top right corner FOR TEXT ONLY */}
      {tips.length > 0 && !isUrl && (
        <Box
          style={{
            position: "absolute",
            top: gameModule === "M-PASS" ? -25 : 4,
            right: 8,
            zIndex: 10,
          }}
        >
          <Badge
            size="sm"
            radius="md"
            variant="gradient"
            gradient={{ from: "#3B82F6", to: "#8B5CF6", deg: 135 }}
            leftSection={<IconInfoCircle size={14} />}
            onClick={() => setShowTips(!showTips)} // Toggle tips on click
            style={{
              boxShadow: "0 2px 8px rgba(59, 130, 246, 0.3)",
              cursor: "pointer",
              opacity: showTips ? 1 : 0.8,
              transition: "all 0.2s ease",
            }}
          >
            {showTips
              ? "Hide Tips"
              : `${tips.length} ${tips.length === 1 ? "Tip" : "Tips"}`}
          </Badge>
        </Box>
      )}

      {isUrl ? (
        <Box style={{ position: "relative", width: "100%" }}>
          {/* Only show magnifier for M-IMAGES module */}
          {gameModule === "M-IMAGES" ? (
            <ImageMagnifier
              src={imageOrText}
              magnifierSize={160}
              zoomLevel={2.5}
              isTutorial={isTutorial}
              tips={tips}
            />
          ) : (
            <>
              <Image src={imageOrText} height={400} fit="contain" />

              {/* Single Tips Badge for OTHER image modules (not M-IMAGES) */}
              {isTutorial && tips.length > 0 && (
                <Box
                  style={{
                    position: "absolute",
                    top: 8,
                    right: 8,
                    zIndex: 10,
                  }}
                >
                  <Tooltip
                    label={
                      <Stack gap={8}>
                        {tips.map((tip, index) => (
                          <Box key={index}>
                            <Text size="sm" fw={600} c="#FCD34D">
                              💡 Tip {index + 1}:
                            </Text>
                            <Text size="sm" style={{ marginTop: 4 }}>
                              {tip.text}
                            </Text>
                            {index < tips.length - 1 && (
                              <Box
                                style={{
                                  height: 1,
                                  backgroundColor: "rgba(255,255,255,0.2)",
                                  marginTop: 8,
                                }}
                              />
                            )}
                          </Box>
                        ))}
                      </Stack>
                    }
                    multiline
                    w={280}
                    withArrow
                    position="left"
                    transitionProps={{ duration: 200 }}
                    styles={{
                      tooltip: {
                        backgroundColor: "#1e293b",
                        padding: "16px",
                        borderRadius: "8px",
                      },
                    }}
                  >
                    <Badge
                      size="lg"
                      radius="md"
                      variant="gradient"
                      gradient={{ from: "#3B82F6", to: "#8B5CF6", deg: 135 }}
                      leftSection={<IconInfoCircle size={16} />}
                      style={{
                        boxShadow: "0 2px 8px rgba(59, 130, 246, 0.3)",
                        cursor: "help",
                        transition: "all 0.2s ease",
                      }}
                      onMouseEnter={() => setHoveredTip(0)}
                      onMouseLeave={() => setHoveredTip(null)}
                    >
                      {tips.length} {tips.length === 1 ? "Tip" : "Tips"}
                    </Badge>
                  </Tooltip>
                </Box>
              )}
            </>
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
              minHeight: "120px",
              maxWidth: "80%",
              margin: "0 auto",
              transition: "all 0.3s ease",
              paddingRight: tips.length > 0 ? "60px" : "0",
            }}
          >
            {renderTextWithTips(imageOrText)}
          </Text>
        </Box>
      )}
    </Center>
  );
}
