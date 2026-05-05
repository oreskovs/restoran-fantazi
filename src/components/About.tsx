"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-24 bg-dark-bg text-white">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-gold uppercase tracking-[0.3em] text-sm font-bold">
            Нашата Приказна
          </span>
          <h2 className="text-4xl md:text-6xl font-black mt-4 mb-8 uppercase tracking-tighter">
            ПОВЕЌЕ ОД <span className="gold-gradient">РЕСТОРАН</span>
          </h2>
          <p className="text-gray-400 leading-relaxed mb-6 italic">
            "Во Фантази, секоја чинија раскажува приказна за љубовта кон храната
            и македонската традиција."
          </p>
          <p className="text-gray-300 leading-relaxed">
            Од свежо печени пици до традиционални македонски специјалитети
            подготвени на домашен начин, нашата мисија е да создадеме моменти
            кои се паметат. Без разлика дали планирате голема прослава или
            интимен ручек, тука сме да го направиме секој миг магичен.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="aspect-square rounded-[3rem] overflow-hidden border-2 border-gold/20 p-4">
            <img
              src="/images/gallery/gallery-8.png"
              alt="Амбиент"
              className="w-full h-full object-cover rounded-4xl"
            />
          </div>
          <div className="absolute -bottom-10 -right-10 bg-gold p-8 rounded-2xl hidden md:block">
            <p className="text-black font-black text-4xl italic">10+</p>
            <p className="text-black text-xs font-bold uppercase tracking-tight">
              Години Искуство
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
