import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Analytics } from "@vercel/analytics/react";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "Nishanth Kalluri - Software Engineer",
    template: "%s | Nishanth Kalluri",
  },
  description:
    "Software Engineer specializing in Backend, Distributed Systems, and AI. Previously at SpringWorks Therapeutics and Piramal Finance.",
  keywords: [
    "Nishanth Kalluri",
    "Software Engineer",
    "Backend",
    "Distributed Systems",
    "AI",
    "Machine Learning",
    "Full Stack",
  ],
  authors: [{ name: "Nishanth Kalluri" }],
  creator: "Nishanth Kalluri",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://nishanthkalluri.com",
    title: "Nishanth Kalluri - Software Engineer",
    description:
      "Software Engineer specializing in Backend, Distributed Systems, and AI",
    siteName: "Nishanth Kalluri",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nishanth Kalluri - Software Engineer",
    description:
      "Software Engineer specializing in Backend, Distributed Systems, and AI",
    creator: "@nishanth_kalluri",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <div className="flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
