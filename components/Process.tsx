
import React from 'react';
import { MessageSquare, Car, Key } from 'lucide-react';
import { motion } from 'framer-motion';

const steps = [
  {
    icon: <MessageSquare className="w-8 h-8" />,
    title: "Contato Rápido",
    desc: "Mande uma foto no WhatsApp e receba o orçamento na hora."
  },
  {
    icon: <Car className="w-8 h-8" />,
    title: "Deslocamento",
    desc: "Nossa unidade móvel chega ao local em poucos minutos."
  },
  {
    icon: <Key className="w-8 h-8" />,
    title: "Serviço Pronto",
    desc: "Solução profissional, limpa e com garantia de qualidade."
  }
];

const Process: React.FC = () => {
  return (
    <section className="py-24 bg-black">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-16">
          {steps.map((s, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="flex flex-col items-center text-center group"
            >
              <div className="w-20 h-20 bg-white/5 text-amber-500 rounded-3xl flex items-center justify-center mb-6 group-hover:bg-amber-500 group-hover:text-black transition-all duration-500 shadow-xl">
                {s.icon}
              </div>
              <h3 className="text-xl font-black text-white mb-3 tracking-tight">{s.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed max-w-[250px]">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
