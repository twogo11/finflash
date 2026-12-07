import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TWOGO — FIN122 Flashcards",
  description: "Санхүүгийн 238 нэр томьёог тоглонгоо цээжил.",
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#fafafa" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="mn"><body>{children}</body></html>;
}



