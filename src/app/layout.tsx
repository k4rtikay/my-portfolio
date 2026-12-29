import type { Metadata } from "next";
import localFont from "next/font/local";
import { ThemeProvider } from "@/components/theme-provider";
import { Analytics } from "@vercel/analytics/next";
import { authorName, siteUrl } from "@/lib/site";
import { homeDescription, homeTitle } from "@/lib/metadata";
import "./globals.css";

const inter = localFont({
  src: "../../public/fonts/inter-latin.woff2",
  weight: "100 900",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: homeTitle,
    template: `%s | ${authorName}`,
  },
  description: homeDescription,
  authors: [{ name: authorName, url: siteUrl }],
  creator: authorName,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // Keep the root crossfade active alongside React's shared title transitions.
    <html lang="en" style={{ viewTransitionName: "root" }} data-scroll-behavior="smooth" suppressHydrationWarning>
      <body className={inter.variable}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          {children}
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
