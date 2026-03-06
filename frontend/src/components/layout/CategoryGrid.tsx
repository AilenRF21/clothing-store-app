// src/components/layout/CategoryGrid.tsx
"use client";
import React from 'react';

const categories = [
  {
    id: 'kids',
    title: 'KIDS',
    image: 'https://images.unsplash.com/photo-1519704943920-18447d21751b?w=800', // Reemplazar por fotos de tu stock
    link: '/category/kids'
  },
  {
    id: 'vintage',
    title: 'VINTAGE',
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800', // Reemplazar por fotos de tu stock
    link: '/category/vintage'
  },
  {
    id: 'deportes',
    title: 'DEPORTES',
    image: 'https://images.unsplash.com/photo-1483721310020-03333e577078?w=800', // Reemplazar por fotos de tu stock
    link: '/category/deportes'
  }
];

export default function CategoryGrid() {
  return (
    <section className="py-20 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-[600px]">
        {categories.map((cat) => (
          <div 
            key={cat.id} 
            className="relative group overflow-hidden rounded-3xl cursor-pointer border border-white/5"
          >
            {/* Imagen de Fondo */}
            <img 
              src={cat.image} 
              alt={cat.title} 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            
            {/* Overlay y Texto */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#1A1818] via-transparent to-transparent flex flex-col justify-end p-8 text-center">
              <h3 className="text-4xl font-black text-white tracking-tighter uppercase group-hover:text-[#C7B9E5] transition-colors">
                {cat.title}
              </h3>
              <div className="mt-4 overflow-hidden h-0 group-hover:h-8 transition-all duration-300">
                <span className="text-[#9B9AD1] font-bold text-xs tracking-widest uppercase">
                  Ver Colección
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}