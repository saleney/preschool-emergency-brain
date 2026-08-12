import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Preschool Teacher’s Emergency Brain",
  description: "Instant stories, songs, transitions, and classroom rescues for the moment your teacher brain goes blank.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
