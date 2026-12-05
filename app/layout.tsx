import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://lankaread-web.netlify.app"),
  title: {
    default: "LankaReads: Sri Lankan books and reviews",
    template: "%s · LankaReads",
  },
  description: "Discover Sri Lankan books, read honest reviews and ask an AI book assistant.",
  openGraph: { siteName: "LankaReads", type: "website" },
  verification: { google: "qFUX4pKh95yq5L4gYh_8sPocEVJlasrYy810O-OX6Lw" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
