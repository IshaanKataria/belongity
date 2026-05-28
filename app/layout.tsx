import type { Metadata, Viewport } from "next";
import { Fredoka, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const fredoka = Fredoka({
  variable: "--font-fredoka",
  subsets: ["latin"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Belongity — Belong before you land",
  description:
    "The day you accept your offer, Belongity matches you into a pod of 6 future students like you — then weekly quests build real connection before day one.",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Belongity",
  },
};

export const viewport: Viewport = {
  themeColor: "#ff6b5c",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fredoka.variable} ${jakarta.variable} antialiased`}
    >
      <body className="app-backdrop min-h-dvh font-sans text-ink">
        {children}
      </body>
    </html>
  );
}
