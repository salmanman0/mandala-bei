import type { Metadata, Viewport } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";

// Montserrat konsisten dengan --font-sans di globals.css
const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

// Viewport terpisah dari Metadata (Next.js 14+ best practice)
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1F1C15",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://building-emotions.com"),
  title: {
    template: "%s | Building Emotions",
    default: "Building Emotions | Luxury Real Estate Developer Indonesia",
  },
  description:
    "Boutique luxury villa developer in South Lombok specializing in premium off-plan real estate investments.",
  // Explicit robots default untuk seluruh site
  robots: {
    index: true,
    follow: true,
    googleBot: { "max-image-preview": "large" },
  },
  icons: {
    icon: [
      {
        url: "https://static.wixstatic.com/media/9b27a6_2e1fb9d7a2b241d6bb576c4f543ddeb4~mv2.png/v1/fill/w_192%2Ch_192%2Clg_1%2Cusm_0.66_1.00_0.01/9b27a6_2e1fb9d7a2b241d6bb576c4f543ddeb4~mv2.png",
        sizes: "192x192",
        type: "image/png",
      },
    ],
    shortcut:
      "https://static.wixstatic.com/media/9b27a6_2e1fb9d7a2b241d6bb576c4f543ddeb4~mv2.png/v1/fill/w_192%2Ch_192%2Clg_1%2Cusm_0.66_1.00_0.01/9b27a6_2e1fb9d7a2b241d6bb576c4f543ddeb4~mv2.png",
    apple: [
      {
        url: "https://static.wixstatic.com/media/9b27a6_2e1fb9d7a2b241d6bb576c4f543ddeb4~mv2.png/v1/fill/w_192%2Ch_192%2Clg_1%2Cusm_0.66_1.00_0.01/9b27a6_2e1fb9d7a2b241d6bb576c4f543ddeb4~mv2.png",
        type: "image/png",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${montserrat.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}