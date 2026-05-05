"use client";

import { useState, useMemo } from "react";
import { Search } from "lucide-react";
import { categories, menuItems } from "@/constants/menuData";

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState("Сите");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredItems = useMemo(() => {
    return menuItems.filter((item) => {
      const matchesCategory =
        activeCategory === "Сите" || item.category === activeCategory;
      const matchesSearch = item.title
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <section id="menu" className="py-24 bg-[#080808]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-16 sticky top-20 z-30 bg-[#080808]/90 backdrop-blur-md p-4 rounded-2xl border border-white/5">
          <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 no-scrollbar w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat.name}
                onClick={() => setActiveCategory(cat.name)}
                className={`px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap ${
                  activeCategory === cat.name
                    ? "bg-gold text-black"
                    : "bg-white/5 text-gray-400 hover:text-white"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-64">
            <Search
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
              size={16}
            />
            <input
              type="text"
              placeholder="Пребарај јадење..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-full py-2 pl-12 pr-4 text-white text-sm focus:outline-none focus:border-gold/50 transition-all"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="flex items-center gap-4 p-3 rounded-2xl bg-white/2 border border-white/5 hover:bg-white/5 transition-all"
            >
              <img
                src={item.image}
                className="w-20 h-20 rounded-xl object-cover"
                alt={item.title}
              />
              <div className="flex-1 min-w-0">
                <h4 className="text-white font-bold text-sm truncate uppercase">
                  {item.title}
                </h4>
                <p className="text-gray-500 text-xs line-clamp-1 italic">
                  {item.description}
                </p>
                <p className="text-gold font-black text-xs mt-1">
                  {item.price}
                </p>
              </div>
            </div>
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-500 italic text-lg font-serif">
              Нема пронајдено јадења со тоа име...
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
