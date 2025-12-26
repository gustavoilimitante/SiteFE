
import React from 'react';
import { Key, Phone, Mail, Instagram } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black pt-20 pb-10 border-t border-white/5">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-16 mb-16">
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="bg-amber-500 p-2 rounded-xl">
                <Key className="text-black w-5 h-5" />
              </div>
              <span className="font-outfit font-black text-2xl text-white tracking-tighter">
                F&E <span className="text-amber-500">24H</span>
              </span>
            </div>
            <p className="text-gray-500 leading-relaxed mb-8">
              Mais que um chaveiro, seu parceiro de segurança em momentos de urgência. Atendimento especializado em toda São Paulo.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-12 h-12 glass rounded-xl flex items-center justify-center hover:text-amber-500 transition-all">
                <Instagram className="w-6 h-6" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-8 uppercase tracking-widest">Contatos Rápidos</h4>
            <div className="space-y-6">
              <a href="tel:11911721221" className="flex items-center gap-4 group">
                <div className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center group-hover:bg-amber-500/20 transition-all">
                  <Phone className="w-5 h-5 text-amber-500" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-bold uppercase">Emergência</p>
                  <p className="text-white font-bold">(11) 91172-1221</p>
                </div>
              </a>
              <a href="mailto:contato@chaveirofe24h.com.br" className="flex items-center gap-4 group">
                <div className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center group-hover:bg-amber-500/20 transition-all">
                  <Mail className="w-5 h-5 text-amber-500" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-bold uppercase">E-mail</p>
                  <p className="text-white font-bold">contato@chaveirofe.com.br</p>
                </div>
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold text-lg mb-8 uppercase tracking-widest">Sede</h4>
            <p className="text-gray-500 mb-2">R. Dr. José Cássio Soares, 259</p>
            <p className="text-gray-500 mb-8">Parque São Lucas, São Paulo - SP</p>
            <div className="inline-block px-4 py-2 glass rounded-lg text-amber-500 text-xs font-black uppercase tracking-tighter">
              Atendimento 24 Horas Online
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-600 text-xs font-bold uppercase tracking-widest text-center md:text-left">
          <p>© {new Date().getFullYear()} CHAVEIRO F&E. TODOS OS DIREITOS RESERVADOS.</p>
          <p>DESENVOLVIDO POR AGÊNCIA DE ALTA CONVERSÃO</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
