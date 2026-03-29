import "./globals.css";

export const metadata = {
  title: "Zakat Master Pro | Powered by Nano Banana",
  description: "Calculateur avancé incluant Cryptos, Or et Immobilier. Historique des prix et rappels annuels automatisés.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr">
      <body className="antialiased bg-black text-white">
        {children}
        <footer className="p-8 border-t border-white/10 text-center opacity-50 text-sm">
          A product from 🍌 **Nano Banana** Studio
        </footer>
      </body>
    </html>
  );
}
