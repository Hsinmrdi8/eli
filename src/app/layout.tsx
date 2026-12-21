import type { Metadata, Viewport } from "next";
import {
  Alex_Brush,
  Amiri,
  Cormorant_Garamond,
  Vazirmatn,
} from "next/font/google";
import "./globals.css";

const vazirmatn = Vazirmatn({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-vazirmatn",
  display: "swap",
});

const amiri = Amiri({
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-amiri",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const alexBrush = Alex_Brush({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-alex-brush",
  display: "swap",
});

export const metadata: Metadata = {
  title: "h·e",
  description: "فضای خصوصی دونفره",
  robots: {
    index: false,
    follow: false,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#5C0912",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={`${vazirmatn.variable} ${amiri.variable} ${cormorant.variable} ${alexBrush.variable}`}
    >
      <body className="font-sans text-[#FAF3E6] antialiased relative">
        <div
          aria-hidden="true"
          className="cherry-cardstock-grain pointer-events-none fixed inset-0 z-50"
        />
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  );
}
