import type { Metadata, Viewport } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ScrollProgress } from "@/components/ScrollProgress";
import { BackToTop } from "@/components/BackToTop";
import { StartupLoader } from "@/components/loading/StartupLoader";
import { SectionAmbience } from "@/components/three/SectionAmbience";
import { personalInfo } from "@/lib/data";
import { isDeployPreview, siteUrl } from "@/lib/site";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jbMono = JetBrains_Mono({
  variable: "--font-jbmono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

const siteTitle = `${personalInfo.fullName} — Software Engineer`;
const siteDescription = personalInfo.tagline;

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: siteTitle,
    template: `%s · ${personalInfo.fullName}`,
  },
  description: siteDescription,
  keywords: [
    "Python Developer",
    "Backend Developer",
    "React Developer",
    "Full Stack Developer",
    "Cloud Engineer",
    "AI/ML Engineer",
    "Next.js Portfolio",
    personalInfo.fullName,
  ],
  authors: [{ name: personalInfo.fullName, url: personalInfo.socials.github }],
  creator: personalInfo.fullName,
  applicationName: `${personalInfo.fullName} Portfolio`,
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    type: "website",
    url: siteUrl?.href,
    title: siteTitle,
    description: siteDescription,
    siteName: `${personalInfo.fullName} Portfolio`,
    images: siteUrl ? [
      {
        url: "/linkedin-preview.png",
        width: 1200,
        height: 627,
        alt: "Milen Antony | Python Backend & Applied AI",
      },
    ] : undefined,
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: siteUrl ? ["/linkedin-preview.png"] : undefined,
  },
  robots: {
    index: !isDeployPreview,
    follow: !isDeployPreview,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f7fb" },
    { media: "(prefers-color-scheme: dark)", color: "#090c13" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${spaceGrotesk.variable} ${inter.variable} ${jbMono.variable}`}
    >
      <body className="min-h-screen antialiased" suppressHydrationWarning>
        <ThemeProvider>
          <StartupLoader />
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-[var(--color-accent)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#0a0a0a]"
          >
            Skip to content
          </a>
          <ScrollProgress />
          <Navbar />
          <main id="main-content" tabIndex={-1}>
            <SectionAmbience />
            {children}
          </main>
          <Footer />
          <BackToTop />
        </ThemeProvider>
      </body>
    </html>
  );
}
