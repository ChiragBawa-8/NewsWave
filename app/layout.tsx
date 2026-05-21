import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const siteName = "NewsWave";
const description =
  "Real-time news from around the world. Filter by country, category, language, and sentiment — powered by NewsData.io.";

export const metadata: Metadata = {
  metadataBase: new URL("https://newswave.example.com"),
  title: {
    default: `${siteName} · Real-time news, filtered your way`,
    template: `%s · ${siteName}`,
  },
  description,
  applicationName: siteName,
  keywords: [
    "news",
    "real-time news",
    "newsdata.io",
    "news api",
    "world news",
    "headlines",
  ],
  authors: [{ name: "NewsWave" }],
  creator: siteName,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName,
    title: `${siteName} · Real-time news, filtered your way`,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteName} · Real-time news`,
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#0f1115",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
