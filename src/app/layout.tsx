import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "profilballers.ci - Annuaire du Basketball Ivoirien",
  description: "Découvrez les talents du basketball ivoirien. Plateforme de recrutement et de mise en valeur des joueurs N1, N2, N3 de Côte d'Ivoire.",
  keywords: ["basketball", "Côte d'Ivoire", "joueur", "recrutement", "N1", "N2", "N3", "profil"],
  authors: [{ name: "profilballers.ci" }],
  openGraph: {
    title: "profilballers.ci - Annuaire du Basketball Ivoirien",
    description: "Découvrez les talents du basketball ivoirien",
    type: "website",
    locale: "fr_CI",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body className={`${inter.className} antialiased`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
