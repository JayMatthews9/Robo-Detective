/**
 * @fileoverview Interactive image magnifier component with optional learning tips.
 *
 * @remarks
 * Provides a zoom-in magnifying glass effect when hovering over an image.  
 * Commonly used in tutorial or game modules to let users explore detailed content closely.
 * Optionally displays a tips badge that reveals contextual guidance when hovered.
 * Built using Mantine {@link https://mantine.dev/core/tooltip/ | Tooltip}, `Badge`, and `Box` components for interactivity and accessibility.
 */

import React, { useState, useRef, useEffect } from "react";
import { Box, Tooltip, Badge, Stack, Text } from "@mantine/core";
import { IconInfoCircle } from "@tabler/icons-react";

interface TipData {
  text: string;
  highlight?: string;
  position?: string;
}

interface ImageMagnifierProps {
  src: string;
  alt?: string;
  magnifierSize?: number;
  zoomLevel?: number;
  isTutorial?: boolean;
  tips?: TipData[];
}


/**
 * Interactive image magnifier with optional tutorial tips.
 *
 * @remarks
 * - Uses a circular “magnifier lens” to enlarge part of the image under the cursor.  
 * - Zoom level and lens size can be customized through props.  
 * - Image size is dynamically tracked to ensure correct zoom scaling across responsive layouts.  
 * - Includes optional tooltip-based tips for tutorial or lesson contexts.  
 * - Uses Mantine’s `Tooltip` and `Badge` components to show contextual hints about the image.  
 * - Designed for use in interactive lessons (e.g., M-IMAGES module) where users learn to identify visual details.
 *
 * @param props - Component props.
 * @param props.src - Source URL for the image to magnify.
 * @param props.alt - Alternative text for accessibility (default: `"Game image"`).
 * @param props.magnifierSize - Diameter of the magnifier lens in pixels (default: `150`).
 * @param props.zoomLevel - Magnification factor applied to the image (default: `2.5`).
 * @param props.isTutorial - Whether the component is used in a tutorial context (default: `false`).
 * @param props.tips - Optional array of tip objects containing `text`, `highlight`, and `position` fields.
 *
 * @returns An image viewer with a hover-based magnifier lens and optional contextual tips.
 *
 * @example
 * ```tsx
 * <ImageMagnifier
 *   src="/lesson-images/example.png"
 *   magnifierSize={180}
 *   zoomLevel={3}
 *   tips={[
 *     { text: "Look for mismatched shadows or reflections." },
 *     { text: "AI images often have warped hands or patterns." },
 *   ]}
 * />
 * ```
 */
export function ImageMagnifier({
  src,
  alt = "Challenge Question image",
  magnifierSize = 150,
  zoomLevel = 2.5,
  isTutorial = false,
  tips = [],
}: ImageMagnifierProps) {
  const [hoveredTip, setHoveredTip] = useState<number | null>(null);
  const [showMagnifier, setShowMagnifier] = useState(false);
  const [magnifierPosition, setMagnifierPosition] = useState({ x: 0, y: 0 });
  const [imageSize, setImageSize] = useState({ width: 0, height: 0 });
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (imgRef.current) {
      const updateSize = () => {
        if (imgRef.current) {
          setImageSize({
            width: imgRef.current.offsetWidth,
            height: imgRef.current.offsetHeight,
          });
        }
      };

      updateSize();
      window.addEventListener("resize", updateSize);
      return () => window.removeEventListener("resize", updateSize);
    }
  }, [src]);

  const handleMouseMove = (e: React.MouseEvent<HTMLImageElement>) => {
    if (!imgRef.current) return;

    const rect = imgRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Check if mouse is within image bounds
    if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height) {
      setMagnifierPosition({ x, y });
      setShowMagnifier(true);
    } else {
      setShowMagnifier(false);
    }
  };

  const handleMouseLeave = () => {
    setShowMagnifier(false);
  };

  return (
    <Box
      style={{
        position: "relative",
        display: "inline-block",
        width: "100%",
        height: "400px",
        overflow: "hidden",
      }}
    >
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "contain",
          display: "block",
          cursor: "none",
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onLoad={() => {
          if (imgRef.current) {
            setImageSize({
              width: imgRef.current.offsetWidth,
              height: imgRef.current.offsetHeight,
            });
          }
        }}
      />

      {/* Magnifying Glass */}
      {showMagnifier && (
        <div
          style={{
            position: "absolute",
            left: `${magnifierPosition.x - magnifierSize / 2}px`,
            top: `${magnifierPosition.y - magnifierSize / 2}px`,
            width: `${magnifierSize}px`,
            height: `${magnifierSize}px`,
            borderRadius: "50%",
            border: "4px solid rgba(255, 255, 255, 0.9)",
            boxShadow:
              "0 8px 32px rgba(0, 0, 0, 0.25), inset 0 2px 8px rgba(255, 255, 255, 0.4)",
            pointerEvents: "none",
            backgroundImage: `url(${src})`,
            backgroundRepeat: "no-repeat",
            backgroundSize: `${imageSize.width * zoomLevel}px ${
              imageSize.height * zoomLevel
            }px`,
            backgroundPosition: `${
              -magnifierPosition.x * zoomLevel + magnifierSize / 2
            }px ${-magnifierPosition.y * zoomLevel + magnifierSize / 2}px`,
            backdropFilter: "blur(0px)",
            zIndex: 100,
            transition: "border-color 0.15s ease",
            overflow: "hidden",
          }}
        >
          {/* Glass reflection effect */}
          <div
            style={{
              position: "absolute",
              top: "10%",
              left: "15%",
              width: "40%",
              height: "40%",
              background:
                "linear-gradient(135deg, rgba(255, 255, 255, 0.4) 0%, rgba(255, 255, 255, 0) 60%)",
              borderRadius: "50%",
              pointerEvents: "none",
            }}
          />

          {/* Outer ring glow */}
          <div
            style={{
              position: "absolute",
              inset: "-6px",
              borderRadius: "50%",
              background:
                "linear-gradient(135deg, rgba(59, 130, 246, 0.3), rgba(147, 51, 234, 0.3))",
              filter: "blur(8px)",
              zIndex: -1,
            }}
          />
        </div>
      )}

      {/* Single Tips Badge for M-IMAGES module */}
      {tips.length > 0 && (
        <Box
          style={{
            position: "absolute",
            top: 8,
            right: 8,
            zIndex: 50,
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
    </Box>
  );
}
