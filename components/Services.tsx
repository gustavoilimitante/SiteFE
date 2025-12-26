
import React from 'react';
import { motion } from 'framer-motion';
import { Home, Car, Clock, ChevronRight } from 'lucide-react';

const services = [
  {
    icon: <Home className="w-6 h-6" />,
    title: "Residencial",
    img: "https://i.ibb.co/x87BhK1f/r.png",
    desc: "Abertura de portas, troca de segredos e cópias de chaves tetra ou comuns com precisão total."
  },
  {
    icon: <Car className="w-6 h-6" />,
    title: "Automotivo",
    img: "https://i.ibb.co/ymz3nGZK/imgi-50-sitemgr-photo-112604.png",
    desc: "Abertura de veículos nacionais e importados sem danos e confecção de chaves reserva."
  },
  {
    icon: <Clock className="w-6 h-6" />,
    title: "Emergência 24h",
    img: "https://images.unsplash.com/photo-1582139329536-e7284fece509?auto=format&fit=crop&q=80&w=600",
    desc: "Atendimento imediato em qualquer horário. Estivemos trancados? Nós resolvemos agora."
  }
];

const Services: React.FC = () => {
  return (
    <section className="py-24 bg-[#050505]" id="servicos">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-amber-500 font-black uppercase tracking-[0.4em] text-xs mb-4"
          >
            Precisão Técnica
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-black text-white tracking-tighter"
          >
            Nossas Especialidades
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group bg-black rounded-[40px] overflow-hidden border border-white/5 hover:border-amber-500/30 transition-all duration-500 shadow-2xl"
            >
              <div className="h-72 overflow-hidden relative">
                <img 
                  src={s.img} 
                  alt={s.title} 
                  className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000"
                />
                <div className="absolute top-6 left-6 bg-amber-500 text-black p-4 rounded-2xl shadow-2xl z-20">
                  {s.icon}
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent"></div>
              </div>
              
              <div className="p-10">
                <h3 className="text-3xl font-black text-white mb-4 tracking-tight">{s.title}</h3>
                <p className="text-gray-500 text-base leading-relaxed mb-10 min-h-[72px]">
                  {s.desc}
                </p>
                <a 
                  href={`https://wa.me/5511911721221?text=Olá! Preciso de serviço de chaveiro ${s.title}.`}
                  className="flex items-center justify-between w-full text-white font-black text-xs hover:text-amber-500 transition-colors uppercase tracking-[0.2em] border-t border-white/10 pt-8"
                >
                  SOLICITAR AGORA <ChevronRight className="w-5 h-5 text-amber-500" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
