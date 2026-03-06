// src/components/products/ProductCard.tsx

interface Product {
  id: string;
  name: string;
  price: number;
  imageUrl: string;
  category: string;
}

export default function ProductCard({ product }: { product: Product }) {
  return (
    <div className="bg-[#2A2727] rounded-3xl overflow-hidden shadow-2xl border border-white/5 group transition-all hover:border-[#C7B9E5]/50 mx-auto max-w-sm">
      <div className="aspect-[4/5] relative overflow-hidden">
        {/* Imagen de la prenda vintage */}
        <img 
          src={product.imageUrl || "https://via.placeholder.com/400x500?text=Vintage+Patricia"} 
          alt={product.name}
          className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-4 left-4 bg-[#9B9AD1] text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">
          {product.category || "Exclusivo"}
        </div>
      </div>
      
      <div className="p-8 flex justify-between items-end">
        <div>
          <h3 className="text-xl font-bold text-white mb-2 uppercase tracking-tighter">
            {product.name}
          </h3>
          <p className="text-[#C7B9E5] font-light italic text-sm">Selección Curada</p>
        </div>
        <p className="text-2xl font-black text-white">
          ${product.price?.toLocaleString('es-AR')}
        </p>
      </div>
    </div>
  );
}