
import React from 'react';
import { Star } from 'lucide-react';

const reviews = [
  {
    name: "Ricardo Silva",
    text: "Precisei de um chaveiro às 3 da manhã no domingo. O Eric chegou em 15 minutos e resolveu a abertura do meu carro sem arranhar nada. Sensacional!",
    loc: "Vila Prudente"
  },
  {
    name: "Juliana Mendes",
    text: "Trocaram as fechaduras do meu apartamento novo. Preço justo e serviço muito limpo. Recomendo muito o Chaveiro F&E.",
    loc: "Parque São Lucas"
  }
];

const Testimonials: React.FC = () => {
  return (
    <section className="py-24 bg-white/5">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-black text-center text-white mb-16">O que dizem nossos clientes</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {reviews.map((r, i) => (
            <div key={i} className="glass p-8 rounded-[32px] border-l-4 border-amber-500">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />)}
              </div>
              <p className="text-gray-300 italic mb-6 leading-relaxed text-lg">"{r.text}"</p>
              <div>
                <p className="text-white font-black">{r.name}</p>
                <p className="text-amber-500 text-xs font-bold uppercase tracking-wider">{r.loc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
