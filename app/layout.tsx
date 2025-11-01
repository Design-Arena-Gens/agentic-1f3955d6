import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "next-themes";
import { Navbar } from "@/components/Navbar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "World-Class Frontend Developer | Portfolio",
  description: "Senior frontend engineer portfolio showcasing full-stack mastery: React, Next.js, Node.js, Go, MongoDB, and WordPress.",
  metadataBase: new URL("https://agentic-1f3955d6.vercel.app"),
  openGraph: {
    title: "World-Class Frontend Developer | Portfolio",
    description: "Senior frontend engineer portfolio showcasing full-stack mastery.",
    url: "https://agentic-1f3955d6.vercel.app",
    images: [
      { url: "/og.svg", width: 1200, height: 630, alt: "Portfolio OG" },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "World-Class Frontend Developer | Portfolio",
    description: "Senior frontend engineer portfolio showcasing full-stack mastery.",
    images: ["/og.svg"],
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <Navbar />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
