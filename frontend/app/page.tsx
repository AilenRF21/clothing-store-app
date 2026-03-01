import Navbar from "@/components/layout/Navbar";
import ProductCard from "@/components/products/ProductCard";

export default function Home() {
  const products = [
    { id: 1, name: "Conjunto Bebé Invierno", price: 12500, category: "Bebés" },
    { id: 2, name: "Campera Vintage 90s", price: 28000, category: "Vintage" },
    { id: 3, name: "Remera Americana", price: 9500, category: "Vintage" },
    { id: 4, name: "Pantalón Importado", price: 19500, category: "Niños" },
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {products.map((p) => (
            <ProductCard key={p.id} name={p.name} price={p.price} category={p.category} />
          ))}
        </div>
      </main>
    </div>
  );
}
