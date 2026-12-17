import type { Metadata, Viewport } from "next";
import "./globals.css";

const SITE = "https://chirag-portfolio-2.onrender.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: "Chirag Kamariya — Software Developer | B.Tech CSE (Cyber Security)",
  description:
    "Portfolio of Chirag Kamariya, a software developer and B.Tech CSE (Cyber Security) undergraduate at AITR, Indore. Frontend and software engineering, RapidResQ, certifications and results.",
  keywords: ["Chirag Kamariya", "Software Developer", "Frontend Developer", "Portfolio", "React", "Next.js", "RapidResQ", "AITR Indore"],
  authors: [{ name: "Chirag Kamariya" }],
  openGraph: {
    title: "Chirag Kamariya — Software Developer",
    description: "B.Tech CSE (Cyber Security) · Frontend & Software Engineering · AITR, Indore",
    url: SITE,
    type: "website",
    images: ["/images/chirag-portrait.jpg"],
  },
};

export const viewport: Viewport = { themeColor: "#EFE8DC" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      </head>
      <body>{children}</body>
    </html>
  );
}
