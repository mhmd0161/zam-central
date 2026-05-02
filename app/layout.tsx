import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ZAM Central — Stay in the Heart of the City",
  description:
    "ZAM Central — boutique short-stay apartments designed for travellers who want comfort, style and a perfect city-centre location.",
  openGraph: {
    title: "ZAM Central — Stay in the Heart of the City",
    description:
      "Boutique short-stay apartments. Modern interiors, central location, seamless booking.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Playfair+Display:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans">{children}</body>
    </html>
  );
}
