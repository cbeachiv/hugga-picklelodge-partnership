import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

export const metadata: Metadata = {
  title: "Play Hard. Recover Harder. — Hugga × The Pickle Lodge",
  description:
    "A weekend made for pickleball players. Friday at The Pickle Lodge in Cincinnati. Saturday–Sunday recovering at Hugga in Hocking Hills — private sauna, cold plunge, and 42 acres of forest.",
  openGraph: {
    title: "Play Hard. Recover Harder. — Hugga × The Pickle Lodge",
    description:
      "Friday on the courts. Saturday in the forest. A weekend package from Hugga Retreats and The Pickle Lodge.",
    siteName: "Hugga × The Pickle Lodge",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
