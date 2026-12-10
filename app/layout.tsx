import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "La Tbourida Marocaine — Art équestre & artisanat marocain | ENSIAS",
  description:
    "Exposé académique interactif sur La Tbourida Marocaine et l'artisanat marocain — Module Skills in Moroccan Culture and Art, ENSIAS, Université Mohammed V de Rabat.",
  authors: [{ name: "Rachid ABOUOBAIDA" }],
  icons: {
    icon: [{ url: "/images/logo.png", type: "image/png" }],
    shortcut: "/images/logo.png",
    apple: "/images/logo.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#FAF8F5",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className="h-full antialiased">
      <body className="h-full font-serif">{children}</body>
    </html>
  );
}
