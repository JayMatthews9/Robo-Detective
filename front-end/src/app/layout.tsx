// Import styles of packages that you've installed.
// All packages except `@mantine/hooks` require styles imports

import "@mantine/core/styles.css";
// ‼️ import carousel styles after core package styles
import "@mantine/carousel/styles.css";

import "@mantine/charts/styles.css";

import {
  ColorSchemeScript,
  MantineProvider,
  mantineHtmlProps,
  createTheme,
} from "@mantine/core";
import { ChildProvider } from "./context/ChildContext";

export const metadata = {
  title: "RoboDetective",
  description: "I have followed setup instructions carefully",
};

const theme = createTheme({
  colors: {
    // Add your color
    roboTurquoise: [
      "#ecfbf9",
      "#c7f2ee",
      "#a1e9e2",
      "#7ce0d6",
      "#56d7cb",
      "#31cebf",
      "#28a99c",
      "#1f8379",
      "#165e57",
      "#0d3834",
    ],
    roboBlue: [
      "#e8f6ff",
      "#b9e4ff",
      "#8bd2ff",
      "#5dc0ff",
      "#2eaeff",
      "#009dff",
      "#0080d1",
      "#0064a2",
      "#004774",
      "#002b46",
    ],
  },
  primaryShade: 4,
  primaryColor: "roboTurquoise",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" {...mantineHtmlProps}>
      <head>
        <ColorSchemeScript defaultColorScheme="light" />
      </head>
      <body>
        <MantineProvider theme={theme} forceColorScheme="light">
          <ChildProvider>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                minHeight: "100vh",
              }}
            >
              {children}
            </div>
          </ChildProvider>
        </MantineProvider>
      </body>
    </html>
  );
}
