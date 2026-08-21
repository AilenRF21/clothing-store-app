"use client";
import Link from "next/link";

interface SubMenuProps {
  activeCategory: string | null;
  menuData: Record<string, string[]>;
}

export default function SubMenu({ activeCategory, menuData }: SubMenuProps) {
  return (
    <div className={`
      absolute left-0 w-full z-[-1] transition-all duration-500
      bg-white border-b border-gray-100 shadow-sm
      ${activeCategory ? "translate-y-0 opacity-100 visible py-4" : "-translate-y-full opacity-0 invisible"}
    `}>
      {/* Contenedor limitado para que las opciones no se desparramen */}
      <div className="max-w-5xl mx-auto flex justify-center items-center gap-12 px-6">
        {activeCategory && menuData[activeCategory]?.map((sub) => (
          <Link 
            key={sub} 
            href="/shop" 
            className="group py-2"
          >
            {/* Tipografía: Usamos un gris azulado suave como en tu captura */}
            <span className="text-[#63666A] font-medium text-[13px] tracking-normal group-hover:text-brand-lila transition-colors">
              {sub}
            </span>
            {/* La línea lila finita que aparece en el hover */}
            <div className="w-0 h-[2px] bg-brand-lila group-hover:w-full transition-all duration-300 mx-auto mt-1" />
          </Link>
        ))}
      </div>
    </div>
  );
}