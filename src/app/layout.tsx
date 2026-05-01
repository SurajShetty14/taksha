import type { Metadata } from "next";
import "./globals.css";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import CustomCursor from "@/components/ui/CustomCursor";
import PageTransition from "@/components/ui/PageTransition";
import SmoothScroll from "@/components/ui/SmoothScroll";
import { Inter } from "next/font/google";
import Script from "next/script";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});
const gaId = process.env.NEXT_PUBLIC_GA_ID;

export const metadata: Metadata = {
  metadataBase: new URL("https://taaksha.com"),
  title: "Taksha — We Shape. You Grow.",
  description:
    "Full-service technology and creative agency in Bengaluru. AI, SaaS, Web, Data, Design, Marketing.",
  keywords: [
    "Taksha",
    "technology agency",
    "creative agency",
    "Bengaluru",
    "AI automation",
    "SaaS development",
    "web development",
    "data analytics",
    "UI UX design",
    "digital marketing",
  ],
  openGraph: {
    title: "Taksha — We Shape. You Grow.",
    description:
      "Full-service technology and creative agency in Bengaluru. AI, SaaS, Web, Data, Design, Marketing.",
    type: "website",
    locale: "en_IN",
    siteName: "Taksha",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Taksha — We Shape. You Grow.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Taksha — We Shape. You Grow.",
    description:
      "Full-service technology and creative agency in Bengaluru. AI, SaaS, Web, Data, Design, Marketing.",
    images: ["/opengraph-image"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} bg-[#0A0A0A] antialiased`}>
        {gaId ? (
          <>
            <Script
              id="google-analytics"
              strategy="afterInteractive"
              src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
            />
            <Script id="google-analytics-init" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${gaId}');
              `}
            </Script>
          </>
        ) : null}
        <SmoothScroll>
          <CustomCursor />
          <Navbar />
          <PageTransition>{children}</PageTransition>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
