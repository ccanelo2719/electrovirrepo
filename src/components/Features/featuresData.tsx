import { Feature } from "@/types/feature";
import { Zap, Lightbulb, Sun, Home, ShieldCheck, Truck } from "lucide-react";

const featuresData: Feature[] = [
  {
    id: 1,
    icon: <Zap size={40} strokeWidth={1.5} className="text-primary" />,
    title: "Materiales Eléctricos",
    paragraph:
      "Contamos con el catálogo más completo de insumos eléctricos para instalaciones seguras y eficientes en tu hogar o industria.",
  },
  {
    id: 2,
    icon: <Lightbulb size={40} strokeWidth={1.5} className="text-primary" />,
    title: "Iluminación Inteligente",
    paragraph:
      "Descubrí soluciones en tecnología LED y domótica para optimizar tus espacios, reduciendo drásticamente el consumo energético.",
  },
  {
    id: 3,
    icon: <Sun size={40} strokeWidth={1.5} className="text-primary" />,
    title: "Energía Solar",
    paragraph:
      "Implementá sistemas de paneles solares y energía renovable para un ahorro sustentable y el cuidado del medio ambiente.",
  },
  {
    id: 4,
    icon: <Home size={40} strokeWidth={1.5} className="text-primary" />,
    title: "Domótica y Control",
    paragraph:
      "Automatizá tu casa o empresa con los mejores dispositivos inteligentes del mercado, teniendo el control total al alcance de tu mano.",
  },
  {
    id: 5,
    icon: <ShieldCheck size={40} strokeWidth={1.5} className="text-primary" />,
    title: "Calidad Garantizada",
    paragraph:
      "Trabajamos exclusivamente con las marcas líderes del sector eléctrico para asegurar durabilidad y el cumplimiento de todas las normativas.",
  },
  {
    id: 6,
    icon: <Truck size={40} strokeWidth={1.5} className="text-primary" />,
    title: "Envíos y Asesoramiento",
    paragraph:
      "Brindamos atención personalizada, presupuestos a medida y envíos rápidos para que tu proyecto no se detenga en ningún momento.",
  },
];

export default featuresData;