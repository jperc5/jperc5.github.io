import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { headers } from "next/headers";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host =
    requestHeaders.get("x-forwarded-host") ??
    requestHeaders.get("host") ??
    "jperc.org";
  const protocol =
    requestHeaders.get("x-forwarded-proto") ??
    (host.includes("localhost") ? "http" : "https");
  const origin = `${protocol}://${host}`;
  const socialImage = new URL("/og.png", origin).toString();
  const description =
    "Electrical engineering, power, and energy systems explained through clear lessons and practical projects.";

  return {
    title: {
      default: "jperc — Building knowledge brick by brick",
      template: "%s · jperc",
    },
    description,
    openGraph: {
      type: "website",
      url: origin,
      siteName: "jperc",
      title: "jperc — Building knowledge brick by brick",
      description,
      images: [
        {
          url: socialImage,
          width: 1731,
          height: 909,
          alt: "jperc — Building knowledge brick by brick",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "jperc — Building knowledge brick by brick",
      description,
      images: [socialImage],
    },
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        {children}
      </body>
    </html>
  );
}
