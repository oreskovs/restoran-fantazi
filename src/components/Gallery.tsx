"use client";

import { motion } from "framer-motion";
import { Camera, Maximize2 } from "lucide-react";

const galleryImages = [
  {
    id: 1,
    src: "/images/gallery/gallery-1.png",
    title: "Елеганција на секој детал",
  },
  {
    id: 2,
    src: "/images/gallery/gallery-2.png",
    title: "Свеченост и светлина",
  },
  {
    id: 3,
    src: "/images/gallery/gallery-3.png",
    title: "Вино и пријатна атмосфера",
  },
  {
    id: 4,
    src: "/images/gallery/gallery-4.png",
    title: "Место за вашите прослави",
  },
  {
    id: 5,
    src: "/images/gallery/gallery-5.png",
    title: "Топлина и комфор",
  },
  {
    id: 6,
    src: "/images/gallery/gallery-6.png",
    title: "Поглед кој релаксира",
  },
  {
    id: 7,
    src: "/images/gallery/gallery-7.png",
    title: "Традиција на гостопримство",
  },
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-32 bg-black overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-20">
          <div className="max-w-2xl">
            <motion.span
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="text-gold text-xs font-black uppercase tracking-[0.5em] block mb-4"
            >
              Визуелно патување
            </motion.span>
            <h2 className="text-5xl md:text-8xl font-black text-white uppercase tracking-tighter leading-none">
              ГАЛЕР<span className="gold-gradient">ИЈА</span>
            </h2>
          </div>
          <div className="flex items-center gap-4 text-gray-500 mb-4">
            <Camera className="text-gold" size={24} />
            <span className="text-sm font-medium italic">
              Мигови за паметење во Фантази
            </span>
          </div>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {galleryImages.map((img, index) => (
            <motion.div
              key={img.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative group cursor-pointer overflow-hidden rounded-4xl border border-white/5 shadow-2xl"
            >
              <img
                src={img.src}
                alt={img.title}
                className="w-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-center items-center backdrop-blur-sm">
                <div className="p-4 bg-gold/10 rounded-full mb-4 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <Maximize2 className="text-gold" size={28} />
                </div>
                <h4 className="text-white font-black uppercase tracking-widest text-sm translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-75">
                  {img.title}
                </h4>
              </div>

              <div className="absolute top-0 right-0 w-16 h-16 bg-linear-to-bl from-gold/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
