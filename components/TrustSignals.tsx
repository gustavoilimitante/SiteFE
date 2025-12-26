
import React from 'react';
import { ShieldCheck, Clock, Award, Key } from 'lucide-react';

const TrustSignals: React.FC = () => {
  const signals = [
    {
      icon: <Clock className="w-8 h-8 text-amber-500" />,
      title: "Urgência 24h",
      desc: "Disponível a qualquer hora do dia ou da noite."
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-amber-500" />,
      title: "Atendimento Seguro",
      desc: "Profissionais de confiança para sua residência."
    },
    {
      icon: <Award className="w-8 h-8 text-amber-500" />,
      title: "Preço Honesto",
      desc: "Orçamentos justos e sem taxas escondidas."
    },
    {
      icon: <Key className="w-8 h-8 text-amber-500" />,
      title: "Chaves de Qualidade",
      desc: "Materiais de primeira linha para durabilidade."
    }
  ];

  return (
    <section className="py-16 bg-white border-b border-gray-100">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
          {signals.map((s, i) => (
            <div key={i} className="flex flex-col items-center text-center">
              <div className="mb-6 p-4 bg-amber-50 rounded-[20px]">
                {s.icon}
              </div>
              <h3 className="font-black text-gray-900 text-lg mb-2 uppercase tracking-tight">{s.title}</h3>
              <p className="text-gray-500 text-xs font-medium leading-relaxed max-w-[150px]">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustSignals;
