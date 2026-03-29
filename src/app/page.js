import React from "react";

export default function Home() {
  return (
    <main className="min-h-screen font-sans">
      {/* Landing Page Section */}
      <section className="h-screen flex flex-col items-center justify-center p-8 text-center bg-gradient-to-b from-yellow-950 to-black overflow-hidden relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-yellow-500/10 blur-[120px] rounded-full"></div>
        
        <div className="w-24 h-24 bg-yellow-500 rounded-3xl mb-10 flex items-center justify-center text-5xl shadow-2xl shadow-yellow-500/20 z-10 animate-bounce">
          🍌
        </div>
        
        <h1 className="text-7xl font-black mb-6 tracking-tighter z-10 bg-gradient-to-r from-yellow-400 to-yellow-100 bg-clip-text text-transparent">
          Zakat Master Pro
        </h1>
        
        <p className="text-2xl text-white/70 max-w-3xl mb-16 leading-relaxed z-10">
          Calculateur avancé incluant Cryptos, Or et Immobilier. 
          Historique des prix et rappels annuels automatisés.
        </p>
        
        <div className="flex gap-4 z-10">
          <button className="px-10 py-5 bg-yellow-500 text-black font-extrabold rounded-2xl hover:scale-105 active:scale-95 transition-all shadow-xl shadow-yellow-500/10">
            Lancer le Calcul
          </button>
          <button className="px-10 py-5 bg-white/5 border border-white/10 text-white font-bold rounded-2xl hover:bg-white/10 transition-all">
            Voir la démo
          </button>
        </div>
      </section>

      {/* Basic App Structure */}
      <section id="app" className="py-32 px-10 bg-black border-t border-white/5">
        <div className="max-w-6xl mx-auto">
          <header className="mb-20">
            <h2 className="text-4xl font-bold mb-4">Votre Dashboard Zakat</h2>
            <div className="h-1 w-20 bg-yellow-500 rounded-full"></div>
          </header>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-10 bg-white/5 border border-white/10 rounded-3xl hover:border-yellow-500/30 transition-colors">
              <div className="text-yellow-500 text-sm font-bold mb-2 uppercase tracking-widest">Actifs</div>
              <div className="text-4xl font-black mb-4">45,000 €</div>
              <p className="text-white/40 text-sm">Or, Espèces et Investissements</p>
            </div>
            
            <div className="p-10 bg-white/5 border border-white/10 rounded-3xl hover:border-yellow-500/30 transition-colors">
              <div className="text-yellow-500 text-sm font-bold mb-2 uppercase tracking-widest">Zakat Estimée</div>
              <div className="text-4xl font-black mb-4">1,125 €</div>
              <p className="text-white/40 text-sm">Calculée à 2.5% du Nisab</p>
            </div>
            
            <div className="p-10 bg-yellow-500 text-black rounded-3xl shadow-2xl shadow-yellow-500/20">
              <div className="text-black/50 text-sm font-bold mb-2 uppercase tracking-widest">Prochain Rappel</div>
              <div className="text-4xl font-black mb-4">J-12</div>
              <p className="text-black/60 text-sm font-medium">Fin du cycle lunaire</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
