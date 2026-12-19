import type { Metadata } from "next";
import "./style.css";
export const metadata: Metadata = {
  title: "Ayoub OUAHIDI — Software Developer",
  description:
    "Selected work in full-stack engineering, artificial intelligence and systems by Ayoub OUAHIDI.",
  openGraph: {
    title: "Ayoub OUAHIDI | Engineering Portfolio",
    description:
      "From campus applications to container networks. Explore the projects and engineering behind them.",
    type: "website",
  },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
