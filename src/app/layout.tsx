import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Thawan Thai Take-Away | Authentieke Thaise Keuken",
  description: "Bestel online bij Thawan Thai Take-Away in Ledeberg. Authentieke Thaise gerechten, vers bereid met de beste ingrediënten. Afhalen of bezorgen.",
  keywords: ["Thais restaurant", "take-away", "Ledeberg", "Gent", "Thaise keuken", "afhalen"],
  authors: [{ name: "Thawan Thai" }],
  creator: "Thawan Thai",
  publisher: "Thawan Thai",
  formatDetection: {
    telephone: true,
    email: true,
    address: true,
  },
  openGraph: {
    title: "Thawan Thai Take-Away | Authentieke Thaise Keuken",
    description: "Bestel online bij Thawan Thai Take-Away in Ledeberg. Authentieke Thaise gerechten, vers bereid met de beste ingrediënten.",
    url: "https://thawanthai-take-away.be",
    siteName: "Thawan Thai Take-Away",
    locale: "nl_BE",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Thawan Thai",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: "cover",
  themeColor: "#1A5653",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl" className={inter.variable}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" type="image/png" sizes="32x32" href="/appiconthai.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/appiconthai.png" />
        <link rel="apple-touch-icon" href="/appiconthai.png" />
        <link rel="apple-touch-icon" sizes="180x180" href="/appiconthai.png" />
        <link rel="apple-touch-icon" sizes="152x152" href="/appiconthai.png" />
        <link rel="apple-touch-icon" sizes="144x144" href="/appiconthai.png" />
        <link rel="apple-touch-icon" sizes="120x120" href="/appiconthai.png" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="Thawan Thai" />
        <meta name="mobile-web-app-capable" content="yes" />
      </head>
      <body className="font-sans antialiased bg-background text-primary">
        {children}
      </body>
    </html>
  );
}
