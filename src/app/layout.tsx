import type { Metadata, Viewport } from "next";
import { Figtree, Gilda_Display } from "next/font/google";
import "./globals.css";

const figtree = Figtree({ variable: "--font-figtree", subsets: ["latin"] });
const gilda = Gilda_Display({
  variable: "--font-gilda",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: { default: "Scents | Feel it before you smell it", template: "%s | Scents" },
  description:
    "Perfumes you can feel before you smell. Pick a mood and find the scent that matches it.",
};

export const viewport: Viewport = { themeColor: "#130d0f" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // data-scroll-behavior lets Next.js jump to the top instantly when the page changes.
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${figtree.variable} ${gilda.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
