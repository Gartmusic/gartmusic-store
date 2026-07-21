import type { Metadata } from "next";
import "./globals.css";

import { CartProvider } from "@/context/CartContext";

export const metadata: Metadata = {
  title: "VS G.artmusic | Os Melhores VS Multitracks",
  description:
    "VS Multitracks profissionais para bandas, igrejas e artistas. Forró, Piseiro, Gospel, Sertanejo, Pop e muito mais.",
  keywords: [
    "VS",
    "Multitracks",
    "Playback",
    "Forró",
    "Piseiro",
    "Gospel",
    "G.artmusic",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className="bg-slate-950 text-white antialiased">
        <CartProvider>
          {children}
        </CartProvider>
      </body>
    </html>
  );
}