import { type PropsWithChildren } from "react";
import { Montserrat } from "next/font/google";
import { SpeedInsights } from "@vercel/speed-insights/next";

import { SiteChrome } from "@/app/_components/SiteChrome";
import { SiteFooter } from "@/app/_components/SiteFooter";
import "@/styles/globals.css";

// Optimize font loading by only including the weights we actually use
const montserrat = Montserrat({
  subsets: ["latin"],
  // Only include the weights we actually use in the site
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-montserrat",
  display: "swap", // Optimize font loading
  preload: true,
  adjustFontFallback: true,
});

export const metadata = {
  title: "Filaments",
  description: "Don't copy; Iterate",
  icons: [{ rel: "icon", url: "/favicon.ico" }],
};

export default function RootLayout({ children }: PropsWithChildren) {
  return (
    <html lang="en" className={montserrat.variable}>
      <head>
        {/* Preload critical resources */}
        <link rel="preload" href="/images/filaments-logo.png" as="image" />
        <link rel="preload" href="/images/filaments-logo-text.png" as="image" />

        {/* Prefetch critical routes for faster navigation */}
        <link rel="prefetch" href="/about" />
      </head>
      <body className="font-montserrat bg-[#071e3d]">
        <main>{children}</main>
        <SpeedInsights />
        <SiteChrome footer={<SiteFooter />} />
      </body>
    </html>
  );
}
