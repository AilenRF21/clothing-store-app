"use client";
import Link from "next/link";

interface SubMenuProps {
  activeCategory: string | null;
  menuData: Record<string, string[]>;
}

export default function SubMenu({ activeCategory, menuData }: SubMenuProps) {
  return (
    <div className={`absolute left-0 w-full bg-white border-b border-gray-100 transition-all duration-300 z-20 shadow-md ${
      activeCategory ? "translate-y-0 opacity-100 visible py-4" : "-translate-y-full opacity-0 invisible"
    }`}>
      <div className="flex justify-center gap-10 px-6">
        {activeCategory && menuData[activeCategory]?.map((sub) => (
          <Link 
            key={sub} 
            href={`/productos/${sub.toLowerCase()}`} 
            className="text-dark font-bold uppercase text-[11px] hover:text-primary-k transition-colors"
          >
            {sub}
          </Link>
        ))}
      </div>
    </div>
  );
}