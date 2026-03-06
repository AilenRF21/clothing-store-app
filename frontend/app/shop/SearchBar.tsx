"use client";
import { Search, X } from "lucide-react";
import { useState } from "react";

export default function SearchBar({ onSearch }: { onSearch: (term: string) => void }) {
  const [term, setTerm] = useState("");

  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setTerm(value);
    onSearch(value); // Esto le avisa a la página principal que el usuario está buscando
  };

  const clearSearch = () => {
    setTerm("");
    onSearch("");
  };

  return (
    <div className="relative max-w-2xl mx-auto mb-12 group">
      <Search 
        className={`absolute left-6 top-1/2 -translate-y-1/2 transition-colors ${term ? 'text-[#C7B9E5]' : 'text-gray-500'}`} 
        size={20} 
      />
      
      <input 
        type="text" 
        value={term}
        onChange={handleInput}
        placeholder="BUSCAR PRENDA, MARCA O ESTILO..." 
        className="w-full bg-[#2A2727] border border-white/5 rounded-full py-5 pl-16 pr-12 text-xs font-medium outline-none focus:border-[#C7B9E5]/30 transition-all tracking-[0.2em] uppercase placeholder:text-gray-600 shadow-2xl"
      />

      {term && (
        <button 
          onClick={clearSearch}
          className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-colors"
        >
          <X size={18} />
        </button>
      )}
    </div>
  );
}