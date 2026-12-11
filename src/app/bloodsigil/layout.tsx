import { JetBrains_Mono, Poppins, Special_Elite } from "next/font/google";
import { type PropsWithChildren } from "react";

// Special Elite is the typeface Bloodsigil's own HUD, shop and menus use.
const specialElite = Special_Elite({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-special",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-poppins",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

/**
 * Everything under /bloodsigil — the landing page and the wiki — is set in the
 * game's own type. The Filaments lockup is the one exception and stays
 * Montserrat in its blue gradient.
 */
export default function BloodsigilLayout({ children }: PropsWithChildren) {
  return (
    <div
      className={`${specialElite.variable} ${poppins.variable} ${jetbrainsMono.variable} bg-wiki-bg text-wiki-body selection:bg-wiki-red selection:text-wiki-parchment font-poppins min-h-screen antialiased`}
    >
      {children}
    </div>
  );
}
