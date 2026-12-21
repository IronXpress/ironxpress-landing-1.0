import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { DEFAULT_IRON, DEFAULT_PALETTE, THEME_BOOT_SCRIPT } from "@/lib/theme";

const display = Space_Grotesk({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-display" });
const body = Inter({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  title: "IronXpress · Ironing pickup and delivery in Hyderabad",
  description:
    "IronXpress picks up your clothes, steam-presses every piece by hand and delivers them back the same day, with live tracking in the app.",
  icons: {
    icon: [{ url: "/favicon.ico", sizes: "48x48" }, { url: "/brand/navy-new.svg", type: "image/svg+xml" }],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
  openGraph: {
    title: "IronXpress · Crisp clothes. Zero effort.",
    description: "Ironing pickup and delivery in Hyderabad, back the same day.",
    images: ["/og.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0a1228",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable}`}
      data-palette={DEFAULT_PALETTE}
      data-iron={DEFAULT_IRON}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOT_SCRIPT }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
