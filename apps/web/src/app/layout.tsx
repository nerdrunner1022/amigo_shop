import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Playfair_Display } from "next/font/google";
import "./globals.css";

// Editorial serif + clean UI sans — the "Classic Elegant" pairing from the
// project's UI/UX design system.
const display = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-code",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Amigo’s Cafe — Trincomalee | Good Coffee • Great Food • Good Times",
  description:
    "Your everyday coffee stop at 280 Main St, Trincomalee. Handcrafted iced lattes, Sri Lankan devilled chicken sandwiches, creamy pasta, sizzling shakshuka, and brownies — open daily 11 AM to 11 PM.",
  openGraph: {
    title: "Amigo’s Cafe — Trincomalee",
    description:
      "Good Coffee • Great Food • Good Times. Modern industrial-minimalist café on Main Street, Trincomalee.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} ${mono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-wheat text-granite">{children}</body>
    </html>
  );
}
