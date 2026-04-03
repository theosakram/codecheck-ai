import type { Metadata } from "next";
import { Geist, Geist_Mono, Roboto, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/theme-provider";

const ibmPlexSansHeading = IBM_Plex_Sans({
  subsets: ["latin"],
  variable: "--font-heading",
});

const roboto = Roboto({ subsets: ["latin"], variable: "--font-sans" });

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Codecheck — AI Code Review",
  description:
    "Paste your code, get instant structured AI feedback on bugs, performance, readability, and security. Powered by OpenRouter. BYOK.",
  authors: [
    { name: "Theophany Sakra Muhammad", url: "https://theosakram.vercel.app" },
  ],
  keywords: [
    "code review",
    "AI",
    "OpenRouter",
    "developer tools",
    "TypeScript",
  ],
  openGraph: {
    title: "Codecheck — AI Code Review",
    description:
      "Instant AI-powered code review. Bugs, performance, readability — all scored.",
    url: "https://codecheck-ai.vercel.app",
    siteName: "Codecheck",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Codecheck — AI Code Review",
    description:
      "Instant AI-powered code review. Bugs, performance, readability — all scored.",
    creator: "@theosakram",
  },
  icons: {
    icon: "/favicon.svg",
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
      suppressHydrationWarning
      className={cn(
        "h-full",
        "antialiased",
        geistSans.variable,
        geistMono.variable,
        "font-sans",
        roboto.variable,
        ibmPlexSansHeading.variable,
      )}
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <TooltipProvider>{children}</TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
