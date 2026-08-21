// src/components/services/productService.ts

// 1. Para el Carrusel de la Home (Destacados)
export const getFeaturedProducts = async () => {
  try {
    const response = await fetch('http://localhost:3001/products/featured');
    if (!response.ok) throw new Error('Error al traer destacados');
    return await response.json();
  } catch (error) {
    console.error("Error en Style K-Us (Featured):", error);
    return [];
  }
};

// 2. Para la Shop (Buscador + Orden + Categoría + Talle)
export const getProducts = async (
  search?: string, 
  sort?: string, 
  category?: string, 
  size?: string
) => {
  try {
    const params = new URLSearchParams();
    
    // Solo agregamos al URL lo que realmente tenga un valor
    if (search) params.append("search", search);
    if (sort) params.append("sort", sort);
    if (category && category !== "all") params.append("category", category);
    if (size) params.append("size", size);

    const response = await fetch(`http://localhost:3001/products?${params.toString()}`);
    
    if (!response.ok) throw new Error("Error al conectar con el servidor");
    
    return await response.json();
  } catch (error) {
    console.error("Error en Style K-Us (Search):", error);
    return [];
  }
};