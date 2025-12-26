
import React from 'react';
import { Key, Phone } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 pt-4">
      <div className="container mx-auto">
        <div className="glass rounded-2xl md:rounded-full px-6 h-16 md:h-20 flex items-center justify-between border-white/10 shadow-2xl">
          <div className="flex items-center gap-3">
            <div className="bg-amber-500 p-2 rounded-xl">
              <Key className="text-black w-5 h-5" />
            </div>
            <span className="font-outfit font-black text-xl tracking-tighter text-white">
              F&E <span className="text-amber-500">24H</span>
            </span>
          </div>
          
          <nav className="hidden lg:flex items-center gap-8 text-sm font-bold text-gray-400">
            <a href="#servicos" className="hover:text-amber-500 transition-colors">Serviços</a>
            <a href="#localizacao" className="hover:text-amber-500 transition-colors">Localização</a>
            <div className="h-4 w-px bg-white/10"></div>
            <a href="tel:11911721221" className="text-white flex items-center gap-2">
              <Phone className="w-4 h-4 text-amber-500" /> (11) 91172-1221
            </a>
          </nav>

          <a 
            href="https://wa.me/5511911721221"
            className="bg-amber-500 hover:bg-amber-400 text-black px-6 py-2.5 rounded-xl md:rounded-full font-black text-xs md:text-sm transition-all shadow-lg shadow-amber-500/20"
          >
            ATENDIMENTO AGORA
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;
