export default function ProductCard({ name, price, category }: any) {
  return (
    <div className="group cursor-pointer">
      <div className="aspect-[3/4] w-full bg-gray-100 rounded-sm overflow-hidden relative">
        {/* Aquí irá la imagen de la prenda más adelante */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors" />
      </div>
      <div className="mt-4 flex justify-between items-start">
        <div>
          <h3 className="text-sm font-medium text-gray-900">{name}</h3>
          <p className="text-xs text-gray-500 uppercase mt-1">{category}</p>
        </div>
        <p className="text-sm font-bold text-gray-900">${price}</p>
      </div>
    </div>
  );
}
