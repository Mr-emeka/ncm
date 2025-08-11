import type { Metadata } from "next";
import { Geist, Geist_Mono, Montserrat } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const getMonserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "New Chapter Media — Creative Brand & Digital Marketing",
  description:
    "We help forward-thinking brands grow through digital marketing, content strategy, paid social, and original media. Trusted by Dub and other leading innovators.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${getMonserrat.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
