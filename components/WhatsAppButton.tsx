
import React from 'react';

const WhatsAppButton: React.FC = () => {
  return (
    <div className="fixed bottom-6 right-6 z-[100] group">
      <div className="absolute -top-12 right-0 bg-white text-gray-900 text-xs font-bold px-3 py-1.5 rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-gray-100 mb-2">
        Atendimento 24h Disponível!
      </div>
      <a 
        href="https://wa.me/5511911721221?text=Olá! Preciso de um chaveiro emergencial agora."
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center w-16 h-16 bg-[#25D366] hover:bg-[#128C7E] text-white rounded-full shadow-2xl transition-all transform hover:scale-110 active:scale-95 animate-bounce-slow"
        style={{ animation: 'bounce 2s infinite' }}
      >
        <svg 
          viewBox="0 0 24 24" 
          className="w-8 h-8 fill-current"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.417-.003 6.557-5.338 11.892-11.893 11.892-1.997-.001-3.951-.5-5.688-1.448l-6.305 1.652zm6.599-3.835c1.516.903 3.136 1.379 4.794 1.38h.005c5.677 0 10.297-4.62 10.299-10.296.001-2.752-1.071-5.341-3.02-7.29-1.948-1.949-4.538-3.02-7.294-3.021-5.678 0-10.296 4.621-10.299 10.298-.001 1.843.493 3.643 1.429 5.188l-1.02 3.723 3.841-1.007zm11.367-7.64c-.31-.155-1.837-.906-2.126-1.011-.288-.105-.499-.156-.709.155-.21.31-.814 1.011-.997 1.217-.183.206-.366.232-.676.077-.31-.155-1.31-.483-2.498-1.543-.924-.824-1.548-1.842-1.73-2.152-.183-.31-.02-.477.135-.632.139-.139.31-.362.466-.543.156-.181.207-.31.31-.517.103-.207.052-.387-.026-.542-.077-.155-.709-1.707-.971-2.338-.255-.615-.515-.532-.709-.542-.183-.01-.393-.011-.603-.011-.21 0-.551.079-.839.39-.289.31-1.102 1.077-1.102 2.628 0 1.551 1.129 3.05 1.284 3.256.155.206 2.22 3.39 5.378 4.755.751.325 1.336.518 1.794.662.755.24 1.442.206 1.984.125.604-.09 1.837-.751 2.098-1.442.262-.692.262-1.285.184-1.411-.078-.126-.289-.202-.599-.358z"/>
        </svg>
      </a>
    </div>
  );
};

export default WhatsAppButton;
