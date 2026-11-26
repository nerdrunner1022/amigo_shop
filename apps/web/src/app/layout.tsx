import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Basilico — Italian dining, thoughtfully reimagined",
  description:
    "A modern expression of Italian dining in the heart of the city. Seasonal ingredients, considered wines, and a table waiting for you.",
  openGraph: {
    title: "Basilico — Italian dining, thoughtfully reimagined",
    description: "Seasonal Italian cooking, gathered around the table.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
