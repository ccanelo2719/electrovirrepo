"use client";
import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton() {
  const phoneNumber = "5493514037265"; 
  const message = "Hola ElectroVir! Vi la web y me gustaría hacer una consulta.";
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <div className="fixed bottom-6 right-6 z-[9999] flex items-center justify-center">
      {/* EFECTO DE PULSO (Círculos que se expanden) */}
      <span className="absolute inline-flex h-full w-full rounded-full bg-[#25D366] opacity-75 animate-ping"></span>
      
      {/* BOTÓN PRINCIPAL */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="relative bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform duration-300 group flex items-center justify-center"
        aria-label="Contactar por WhatsApp"
      >
        {/* Tooltip con mensaje */}
        <span className="absolute right-16 bg-white text-slate-800 text-xs px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-xl border border-slate-100 whitespace-nowrap pointer-events-none font-semibold">
          ¿Consultas técnicas? ¡Escribinos!
        </span>
        
        {/* Icono de WhatsApp */}
        <MessageCircle size={32} fill="currentColor" strokeWidth={1.5} />
      </a>
    </div>
  );
}