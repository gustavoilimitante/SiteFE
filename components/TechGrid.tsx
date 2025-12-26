
import React from 'react';
import { motion } from 'framer-motion';

const techs = [
  { name: "Pantográficas", icon: "🔑" },
  { name: "Chaves Tetra", icon: "🔒" },
  { name: "Codificadas", icon: "💻" },
  { name: "Canivete", icon: "🚗" },
  { name: "Multiponto", icon: "🛡️" },
  { name: "Controles", icon: "📶" },
];

const TechGrid: React.FC = () => {
  return (
    <section className="py-20 bg-black">
      <div className="container mx-auto px-4">
        <div className="bg-[#0a0a0a] rounded-[48px] p-8 md:p-12 border border-white/5">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {techs.map((t, i) => (
              <div key={i} className="flex flex-col items-center gap-3 text-center">
                <div className="text-3xl bg-white/5 w-16 h-16 rounded-2xl flex items-center justify-center border border-white/5 hover:border-amber-500/40 transition-all">
                  {t.icon}
                </div>
                <span className="text-gray-500 font-bold text-[10px] uppercase tracking-widest">{t.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechGrid;
