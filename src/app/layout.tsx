import type { Metadata } from "next";
import { Space_Grotesk, Orbitron } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Elite Video Editors | Creative Visual Storytelling",
  description: "Two professional video editors creating extraordinary visual content. Specializing in reels, commercials, and creative video production with cutting-edge techniques.",
  keywords: "video editing, content creation, reels, commercials, visual effects, video production",
  authors: [{ name: "Elite Video Editors" }],
  openGraph: {
    title: "Elite Video Editors | Creative Visual Storytelling",
    description: "Professional video editing services for brands and creators",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${spaceGrotesk.variable} ${orbitron.variable} antialiased min-h-screen`}
      >
        <div className="relative">
          {children}
        </div>
      </body>
    </html>
  );
}
