import type { Metadata } from "next";
import { Cormorant_Garamond, Poppins, Great_Vibes, Tiro_Devanagari_Hindi } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const greatVibes = Great_Vibes({
  variable: "--font-great-vibes",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

const tiro = Tiro_Devanagari_Hindi({
  variable: "--font-tiro",
  subsets: ["devanagari"],
  weight: ["400"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Madhu & Lokesh — Wedding Invitation | July 2026",
  description:
    "You're cordially invited to celebrate the wedding of Madhu Nandwani & Lokesh Totlani. July 10-12, 2026 | Indore & Bhopal",
  openGraph: {
    title: "Madhu & Lokesh — Wedding Invitation",
    description:
      "Join us in celebrating the union of Madhu & Lokesh. July 10-12, 2026 | Indore & Bhopal",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${poppins.variable} ${greatVibes.variable} ${tiro.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
