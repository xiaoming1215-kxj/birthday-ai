import type { Metadata } from "next";
import "./globals.css";
import Navigation from "@/components/Navigation";
import StarBackground from "@/components/StarBackground";
import MusicPlayer from "@/components/MusicPlayer";
import { MusicProvider } from "@/components/MusicContext";

export const metadata: Metadata = {
  title: "关于 熊羽女孩 的一切",
  description: "有些故事值得被重新讲一遍。—— 一份特别的生日礼物",
  viewport: "width=device-width, initial-scale=1",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        <MusicProvider>
          <StarBackground />
          <Navigation />
          <MusicPlayer />
          <main className="relative z-10 min-h-screen">{children}</main>
        </MusicProvider>
      </body>
    </html>
  );
}
