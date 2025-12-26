
import React from 'react';
import { motion } from 'framer-motion';
import { Phone, ShieldCheck } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-black">
      {/* Background Cinematográfico - Imagem 3D Fornecida */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://i.ibb.co/214VM6PF/Gemini-Generated-Image-dpq09tdpq09tdpq0.png" 
          alt="Banner Chaveiro F&E 24H"
          className="w-full h-full object-cover opacity-50 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="w-full lg:w-3/5 text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 px-4 py-2 rounded-full text-amber-500 text-[10px] font-black mb-6 tracking-[0.2em] uppercase">
              <ShieldCheck className="w-3 h-3" /> Chaveiro de Alta Precisão em São Paulo
            </div>
            
            {/* Nome da Empresa com Estética Cinematográfica */}
            <div className="relative mb-8">
              <h1 className="text-7xl md:text-8xl lg:text-[130px] font-outfit font-black leading-[0.8] tracking-tighter text-white drop-shadow-[0_20px_20px_rgba(0,0,0,0.8)]">
                F&E <br />
                <span className="text-amber-500">24H</span>
              </h1>
            </div>
            
            <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-2xl mx-auto lg:mx-0 font-medium leading-relaxed drop-shadow-md">
              Aberturas técnicas, cópias de chaves e emergências. <br />
              <span className="text-white font-bold">Chegamos em poucos minutos no Parque São Lucas e região.</span>
            </p>
            
            <div className="flex flex-col sm:flex-row gap-5 justify-center lg:justify-start">
              <motion.a 
                whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(245, 158, 11, 0.4)" }}
                whileTap={{ scale: 0.95 }}
                href="https://wa.me/5511911721221"
                className="bg-amber-500 text-black font-black text-xl px-12 py-6 rounded-2xl flex items-center justify-center gap-3 transition-all shadow-2xl"
              >
                WHATSAPP AGORA
              </motion.a>
              <a 
                href="tel:11911721221"
                className="bg-white/5 hover:bg-white/10 text-white font-bold text-xl px-10 py-6 rounded-2xl flex items-center justify-center gap-3 border border-white/10 transition-all backdrop-blur-sm"
              >
                <Phone className="w-6 h-6 text-amber-500" /> (11) 91172-1221
              </a>
            </div>
          </motion.div>

          {/* Elemento Visual Complementar - Render 3D */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1.2, delay: 0.2 }}
            className="hidden lg:block w-full lg:w-2/5 relative"
          >
            <div className="relative z-10 group">
              <img 
                src="https://i.ibb.co/214VM6PF/Gemini-Generated-Image-dpq09tdpq09tdpq0.png" 
                alt="3D Key Concept" 
                className="rounded-[60px] border-[16px] border-white/5 shadow-[0_60px_120px_rgba(0,0,0,0.9)] transition-all duration-700 group-hover:scale-105"
              />
              <div className="absolute -bottom-10 -right-10 bg-amber-500 text-black p-10 rounded-[40px] shadow-3xl">
                <p className="font-black text-5xl leading-none">24h</p>
                <p className="font-bold text-xs uppercase tracking-widest mt-1">Sempre On</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
      
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-30">
        <div className="w-1.5 h-14 bg-gradient-to-b from-amber-500 to-transparent rounded-full"></div>
      </div>
    </section>
  );
};

export default Hero;
