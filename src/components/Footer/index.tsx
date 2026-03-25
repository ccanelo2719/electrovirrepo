import dynamic from 'next/dynamic';
import { Instagram, Facebook, MessageCircle, Mail, MapPin } from 'lucide-react';
import Image from 'next/image';

const MapElectroVir = dynamic(() => import('../Maps'), { 
  ssr: false,
  loading: () => <div className="h-full w-full bg-gray-800 animate-pulse rounded-xl" />
});

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        
        {/* Lado Izquierdo: Info y Redes */}
        <div className="space-y-6">
          <div>
            <Image src="images/logo/logo-3.svg"
            alt="Logo ElectroVir"
            width={180} 
            height={60}
            priority 
            />
            <p className="mt-4 text-slate-400 max-w-sm leading-relaxed">
              Expertos en soluciones eléctricas y materiales de iluminación. 
              Calidad y confianza en cada proyecto.
            </p>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-3 text-slate-300">
              <MapPin size={18} className="text-blue-500" />
              <span>Córdoba, Argentina</span>
            </div>
            <div className="flex items-center gap-3 text-slate-300">
              <Mail size={18} className="text-blue-500" />
              <span>contacto@electrovir.com</span>
            </div>
          </div>

          {/* ICONOS DE REDES SOCIALES */}
          <div className="flex gap-4 pt-4">
            <a href="#" target="_blank" className="p-3 bg-slate-900 rounded-full hover:bg-blue-600 transition-colors group">
              <Instagram size={20} className="group-hover:scale-110 transition-transform" />
            </a>
            <a href="#" target="_blank" className="p-3 bg-slate-900 rounded-full hover:bg-blue-700 transition-colors group">
              <Facebook size={20} className="group-hover:scale-110 transition-transform" />
            </a>
            <a href="https://wa.me/TUNUMERO" target="_blank" className="p-3 bg-slate-900 rounded-full hover:bg-green-600 transition-colors group">
              <MessageCircle size={20} className="group-hover:scale-110 transition-transform" />
            </a>
          </div>
        </div>
        
        {/* Lado Derecho: Mapa */}
        <div className="w-full">
          <h3 className="text-lg font-semibold mb-4 text-slate-200">Nuestra Ubicación</h3>
          <div className="h-72 w-full rounded-2xl overflow-hidden shadow-2xl border border-slate-800">
            <MapElectroVir />
          </div>
        </div>
      </div>

      <div className="mt-16 pt-8 border-t border-slate-900 text-center">
        <p className="text-sm text-slate-500">
          © {new Date().getFullYear()} ElectroVir. Todos los dere.
        </p>
      </div>
    </footer>
  );
}