import type { Metadata, Viewport } from "next";
import { Martian_Mono } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";
import "./globals.css"; // pastikan ini diimpor hanya sekali di root layout
import TopNav from "@/components/nav/TopNav";
import { CreditProvider } from "./_contexts/CreditContext";
import { LanguageProvider } from "./_contexts/LanguageContext";
import { ThemeProvider } from "@/components/ui/theme-provider";
import { SITE_NAME, SITE_URL } from "@/lib/seo";

// Label mono: Martian Mono (jarang dipakai dibanding Geist/IBM Plex/JetBrains).
// Cabinet Grotesk + Satoshi dimuat dari Fontshare (lihat <head> di bawah).
const martian = Martian_Mono({
  variable: "--font-martian",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const FONTSHARE =
  "https://api.fontshare.com/v2/css?f[]=cabinet-grotesk@400,500,700&f[]=satoshi@300,400,500,700&display=swap";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#eaf0f6" },
    { media: "(prefers-color-scheme: dark)", color: "#0a1b2b" },
  ],
  colorScheme: "light dark",
};

// Metadata dasar untuk seluruh situs. Tiap halaman menimpa title/description
// dan menambah canonical + hreflang lewat helper di lib/seo.ts.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  title: {
    default: "AIGen: AI writing tools for blogs, captions, emails and more",
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Pick a tool, type a few words, get a finished draft in seconds. Pilih alat, ketik beberapa kata, dapatkan draf jadi dalam hitungan detik.",
  keywords: [
    "AI writing tools",
    "AI content generator",
    "AI blog writer",
    "Instagram caption generator",
    "email reply generator",
    "alat tulis AI",
    "generator konten AI",
  ],
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "technology",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  formatDetection: { telephone: false, email: false, address: false },
  openGraph: { type: "website", siteName: SITE_NAME, locale: "en_US" },
  twitter: { card: "summary_large_image" },
  // Isi NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION untuk verifikasi Search Console
  verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // Komponen Clerk mengikuti tema lewat CSS variable (berganti otomatis dark/light)
    <ClerkProvider
      appearance={{
        variables: {
          colorPrimary: "var(--primary)",
          colorTextOnPrimaryBackground: "var(--primary-foreground)",
          colorBackground: "var(--card)",
          colorText: "var(--foreground)",
          colorTextSecondary: "var(--muted-foreground)",
          colorInputBackground: "var(--background)",
          colorInputText: "var(--foreground)",
          colorNeutral: "var(--foreground)",
          colorDanger: "var(--destructive)",
          borderRadius: "8px",
          fontFamily: "var(--font-body)",
        },
      }}>
      <LanguageProvider>
        <CreditProvider>
          <html lang="en" className={martian.variable} suppressHydrationWarning>
            <head>
              <link rel="preconnect" href="https://api.fontshare.com" />
              <link
                rel="preconnect"
                href="https://cdn.fontshare.com"
                crossOrigin="anonymous"
              />
              <link rel="stylesheet" href={FONTSHARE} />
            </head>
            <body className="antialiased">
              <ThemeProvider
                attribute="class"
                defaultTheme="system"
                enableSystem
                disableTransitionOnChange>
                {/* Tautan lompat untuk pengguna keyboard dan pembaca layar */}
                <a
                  href="#content"
                  className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-kunyit focus:px-4 focus:py-2 focus:text-kunyit-ink">
                  Skip to content
                </a>
                <header className="fixed inset-x-2 top-2 z-50">
                  <TopNav />
                </header>
                {/* Zona navigasi 64px: panggung dan halaman dimulai di bawahnya */}
                <div id="content" className="pt-16">
                  {children}
                </div>
              </ThemeProvider>
            </body>
          </html>
        </CreditProvider>
      </LanguageProvider>
    </ClerkProvider>
  );
}
