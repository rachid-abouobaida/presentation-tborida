import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Le Moussem de Tbourida — Art équestre & artisanat marocain | ENSIAS",
  description:
    "Exposé académique interactif sur le Moussem de Tbourida et l'artisanat marocain — Module Skills in Moroccan Culture and Art, ENSIAS, Université Mohammed V de Rabat.",
  authors: [{ name: "Rachid ABOUOBAIDA" }],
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
