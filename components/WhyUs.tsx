
import React from 'react';
import { CheckCircle2, UserCheck } from 'lucide-react';

const WhyUs: React.FC = () => {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-20">
          <div className="w-full lg:w-1/2">
            <div className="relative group">
              <img 
                src="https://images.unsplash.com/photo-1614018482372-123428bc5d27?auto=format&fit=crop&q=80&w=800" 
                alt="Oficina de Chaveiro Profissional" 
                className="rounded-[60px] shadow-[0_40px_80px_rgba(0,0,0,0.15)] relative z-10 grayscale-[0.1] group-hover:grayscale-0 transition-all duration-1000"
              />
              <div className="absolute -bottom-10 -right-10 bg-black text-white p-10 rounded-[40px] z-20 shadow-3xl border-b-8 border-amber-500">
                <div className="flex items-center gap-5">
                  <div className="bg-amber-500 p-4 rounded-3xl">
                    <UserCheck className="w-8 h-8 text-black" />
                  </div>
                  <div>
                    <p className="text-5xl font-black text-amber-500">100%</p>
                    <p className="text-[10px] uppercase font-black tracking-[0.2em] text-gray-400">Garantido</p>
                  </div>
                </div>
              </div>
              <div className="absolute -top-12 -left-12 w-64 h-64 bg-amber-500/5 rounded-full -z-0"></div>
            </div>
          </div>
          
          <div className="w-full lg:w-1/2">
            <h2 className="text-5xl md:text-6xl font-black text-gray-900 mb-10 leading-[0.95] tracking-tighter">
              A SEGURANÇA QUE SUA <span className="text-amber-500">FAMÍLIA</span> MERECE.
            </h2>
            
            <div className="space-y-10 mb-12">
              {[
                { 
                  title: "Chegamos onde você estiver", 
                  desc: "Nossa base no Parque São Lucas permite cobrir toda a Zona Leste com agilidade imbatível." 
                },
                { 
                  title: "Equipamentos de Ponta", 
                  desc: "Nada de improvisos. Usamos as melhores máquinas do mercado para cópias perfeitas." 
                },
                { 
                  title: "Honestidade no Preço", 
                  desc: "Orçamento claro e direto antes de começar qualquer serviço. Sem surpresas negativas." 
                }
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-6 group">
                  <div className="mt-1 flex-shrink-0 bg-amber-100 p-2 rounded-full group-hover:bg-amber-500 transition-colors">
                    <CheckCircle2 className="w-6 h-6 text-amber-600 group-hover:text-black" />
                  </div>
                  <div>
                    <h4 className="font-black text-gray-900 text-2xl mb-1 tracking-tight">{item.title}</h4>
                    <p className="text-gray-500 text-base leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="p-10 bg-gray-50 rounded-[40px] flex flex-col sm:flex-row items-center gap-10 border border-gray-100 shadow-sm">
              <div className="text-center sm:text-left">
                <p className="text-gray-900 font-black text-2xl tracking-tight">F&E CHAVEIRO</p>
                <p className="text-gray-400 text-xs font-bold uppercase tracking-widest">Atendimento Especializado</p>
              </div>
              <a 
                href="https://wa.me/5511911721221"
                className="w-full sm:w-auto bg-black hover:bg-amber-600 text-white font-black py-5 px-12 rounded-2xl transition-all text-center tracking-widest text-xs shadow-xl"
              >
                FALAR COM A EQUIPE
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
