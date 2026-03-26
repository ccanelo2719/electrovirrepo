import AboutSectionOne from "@/components/About/AboutSectionOne";
import AboutSectionTwo from "@/components/About/AboutSectionTwo";
import Blog from "@/components/Blog";
import Brands from "@/components/Brands";
import ScrollUp from "@/components/Common/ScrollUp";
import Contact from "@/components/Contact";
import Features from "@/components/Features";
import Hero from "@/components/Hero";
import Pricing from "@/components/Pricing";
import Testimonials from "@/components/Testimonials";
import Video from "@/components/Video";
import { Metadata } from "next";
import { ProductCarousel, ProductCardGrid } from "@/components/ProductCard";
import products from "@/data/products.json";

export const metadata: Metadata = {
  title: "ElectroVir",
  description: "Soluciones eléctricas, iluminación y energía renovable para hogares y empresas. Expertos en instalaciones, mantenimiento y eficiencia energética. ¡Contáctanos hoy!",
  
};

export default function Home() {
  
  return (
    <>
      <ScrollUp />
      <Hero />
      <Features />
      <Video />
      <Brands />
      <section className="product-grid-section">
        <div className="product-grid-container">
          <ProductCardGrid products={products as any} />
        </div>
      </section>
      <section className="product-carousel-section">
        <div className="product-carousel-container">
          <ProductCarousel products={products as any} />
        </div>
      </section>
      <section id="contacto"> {/* Aquí llega Contacto */}
        <Contact/>
      </section>
      
    </>
  );
}
