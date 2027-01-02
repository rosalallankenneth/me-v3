import type { Metadata, Viewport } from "next";
import "@fontsource-variable/saira";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "./globals.css";
import "./environment.css";
import "./views.css";
import "./compact.css";
import "./phase-two.css";
import "./projects.css";
import "./navigation.css";
import "./contact.css";
import "./reflow.css";
import { profile } from "@/content/profile";

export const metadata: Metadata = {
  title: profile.name + " | " + profile.role,
  description:
    "Explore " +
    profile.name +
    "’s software development experience, education, projects and technical skills.",
};
export const viewport: Viewport = {
  viewportFit: "cover",
  themeColor: "#020a13",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
