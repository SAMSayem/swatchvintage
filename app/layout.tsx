import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Used Swatches | SwatchVintage",
  description: "Explore authentic pre-owned vintage Swatch watches, curated by mood, color and year."
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
