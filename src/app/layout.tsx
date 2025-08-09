import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "FIFA World Cup 2026 Host Cities | Official Local Guide",
  description: "Discover the 16 official FIFA World Cup 2026 host cities. Your complete guide to stadiums, local businesses, restaurants, hotels, and authentic experiences.",
  keywords: [
    "FIFA World Cup 2026",
    "host cities",
    "soccer",
    "football",
    "stadiums",
    "local guide",
    "restaurants",
    "hotels",
    "travel",
    "tourism"
  ],
  authors: [{ name: "World Cup Host Cities Guide" }],
  creator: "World Cup Host Cities",
  publisher: "World Cup Host Cities",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://worldcuphostcities.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://worldcuphostcities.com",
    title: "FIFA World Cup 2026 Host Cities | Official Local Guide",
    description: "Discover the 16 official FIFA World Cup 2026 host cities. Your complete guide to stadiums, local businesses, and authentic experiences.",
    siteName: "World Cup Host Cities",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "FIFA World Cup 2026 Host Cities Guide",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "FIFA World Cup 2026 Host Cities | Official Local Guide",
    description: "Discover the 16 official FIFA World Cup 2026 host cities. Your complete guide to stadiums, local businesses, and authentic experiences.",
    images: ["/og-image.jpg"],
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
  verification: {
    google: "your-google-verification-code",
    yandex: "your-yandex-verification-code",
    yahoo: "your-yahoo-verification-code",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#00AA6C" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "name": "World Cup Host Cities",
              "description": "Official guide to FIFA World Cup 2026 host cities, stadiums, and local businesses.",
              "url": "https://worldcuphostcities.com",
              "potentialAction": {
                "@type": "SearchAction",
                "target": {
                  "@type": "EntryPoint",
                  "urlTemplate": "https://worldcuphostcities.com/search?q={search_term_string}"
                },
                "query-input": "required name=search_term_string"
              },
              "publisher": {
                "@type": "Organization",
                "name": "World Cup Host Cities",
                "url": "https://worldcuphostcities.com"
              }
            })
          }}
        />
      </head>
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
