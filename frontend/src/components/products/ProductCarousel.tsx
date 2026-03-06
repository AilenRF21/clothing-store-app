"use client"; // <--- Indispensable para que los botones funcionen
import { useEffect, useState } from "react";
import { getFeaturedProducts } from "../services/productService";
import { ChevronLeft, ChevronRight } from "lucide-react";
import ProductCard from "./ProductCard";

export default function ProductCarousel() {
  const [products, setProducts] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  // 1. Cargamos las prendas al iniciar
  useEffect(() => {
    getFeaturedProducts().then(data => {
      if (data) setProducts(data);
    });
  }, []);

  // 2. Lógica de movimiento (Atrás/Adelante)
  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === products.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? products.length - 1 : prev - 1));
  };

  if (products.length === 0) {
    return <p className="text-center text-gray-400 py-10">Buscando prendas únicas...</p>;
  }

  return (
    <section className="relative w-full max-w-6xl mx-auto px-4 overflow-hidden">
      {/* Contenedor del Carrusel */}
      <div 
        className="flex transition-transform duration-700 ease-in-out" 
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {products.map((product: any) => (
          <div key={product.id} className="min-w-full px-2">
            <ProductCard product={product} />
          </div>
        ))}
      </div>

      {/* Botones de control */}
      <button onClick={prevSlide} className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 p-2 rounded-full">
        <ChevronLeft size={32} />
      </button>
      <button onClick={nextSlide} className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 p-2 rounded-full">
        <ChevronRight size={32} />
      </button>
    </section>
  );
}