export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-10 py-5 bg-white border-b shadow-sm sticky top-0 z-50">
      <div className="text-3xl font-serif italic font-extrabold tracking-tighter">
        Vintage Patricia
      </div>
      <ul className="hidden md:flex space-x-8 text-xs uppercase font-semibold tracking-widest text-gray-600">
        <li className="hover:text-black cursor-pointer">Novedades</li>
        <li className="hover:text-black cursor-pointer">Bebés</li>
        <li className="hover:text-black cursor-pointer">Colección Vintage</li>
      </ul>
      <div className="text-xl cursor-pointer">
        🛒 <span className="text-sm font-bold">(0)</span>
      </div>
    </nav>
  );
}