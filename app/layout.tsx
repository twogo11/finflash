import type { Metadata, Viewport } from "next";
import "./globals.css";

const title = "TWOGO — FIN122 Flashcards";
const description = "Санхүүгийн 238 нэр томьёог тоглонгоо цээжил. 4 сэдэв, англи үг, 4 монгол сонголт. Бага багаар, баттай цээжил.";
export const metadata: Metadata = {
  metadataBase: new URL("https://flashcard-fin122.vercel.app"),
  title,
  description,
  applicationName: "TWOGO",
  openGraph: { title, description, siteName: "TWOGO", url: "/", type: "website", locale: "mn_MN" },
  twitter: { card: "summary_large_image", title, description, images: [{ url: "/opengraph-image", alt: "TWOGO — FIN122 flashcard тоглоом" }] },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#fafafa" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="mn"><body>{children}</body></html>;
}
