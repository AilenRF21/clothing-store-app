// src/services/productService.ts
export const getFeaturedProducts = async () => {
  // Datos de prueba para ver el carrusel YA MISMO
  return [
    {
      id: "1",
      name: "Campera Retro 90s",
      price: 15000,
      imageUrl: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500",
      category: "Vintage"
    },
    {
      id: "2",
      name: "Jean Oversize",
      price: 12000,
      imageUrl: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500",
      category: "Sportswear"
    }
  ];
};