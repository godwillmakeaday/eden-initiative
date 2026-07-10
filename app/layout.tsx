import type { Metadata } from "next";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/figtree";
import "./globals.css";

export const metadata: Metadata = {
  title: "EDEN INITIATIVE — Dedicated to Greening Our World",
  description:
    "EDEN INITIATIVE is an environmental and ecological organization dedicated to greening our world through ecological restoration, environmental awareness, climate-conscious action, and community-based sustainability.",
  openGraph: {
    title: "EDEN INITIATIVE",
    description:
      "Dedicated to Greening Our World — restoring the earth, one community at a time.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
