
import React from 'react';
import { MapPin, Navigation } from 'lucide-react';

const Location: React.FC = () => {
  return (
    <section className="py-24" id="localizacao">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 text-amber-500 font-bold mb-6 text-sm tracking-[0.3em] uppercase">
              <MapPin className="w-5 h-5" />
              Base Operacional
            </div>
            <h2 className="text-4xl md:text-6xl font-black text-white mb-8">Estratégicos para <span className="text-amber-500">atender SP</span></h2>
            <p className="text-gray-400 text-lg mb-10 leading-relaxed">
              Sediados no coração do <span className="text-white font-bold">Parque São Lucas</span>, nossa frota está sempre em movimento pela Zona Leste e arredores para garantir o tempo de resposta mais baixo do mercado.
            </p>
            
            <div className="grid grid-cols-2 gap-6 mb-12">
              {['Vila Prudente', 'Mooca', 'Ipiranga', 'S. Mateus'].map(b => (
                <div key={b} className="flex items-center gap-3 text-gray-300 font-bold">
                  <div className="w-2 h-2 bg-amber-500 rounded-full"></div>
                  {b}
                </div>
              ))}
            </div>

            <a 
              href="https://www.google.com/maps/dir/?api=1&destination=R.+Dr.+José+Cássio+Soares,+259+-+Parque+São+Lucas,+São+Paulo+-+SP"
              className="inline-flex items-center gap-3 text-white font-black bg-white/5 border border-white/10 px-8 py-4 rounded-2xl hover:bg-white/10 transition-all"
            >
              <Navigation className="w-5 h-5 text-amber-500" />
              ABRIR ROTA NO GPS
            </a>
          </div>
          
          <div className="h-[450px] md:h-[600px] rounded-[40px] overflow-hidden border border-white/10 shadow-3xl">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3656.74581177651!2d-46.5641771!3d-23.5786134!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce5e5f3969796b%3A0xe7819f074744d216!2sR.%20Dr.%20Jos%C3%A9%20C%C3%A1ssio%20Soares%2C%20259%20-%20Parque%20S%C3%A3o%20Lucas%2C%20S%C3%A3o%20Paulo%20-%20SP%2C%2003240-020!5e0!3m2!1spt-BR!2sbr!4v1700000000000!5m2!1spt-BR!2sbr" 
              width="100%" 
              height="100%" 
              style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) brightness(1.2)' }} 
              allowFullScreen 
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Location;
