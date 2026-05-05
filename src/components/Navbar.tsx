"use client";

import { useState } from "react";
import { UtensilsCrossed, Phone, Menu, X, ArrowRight } from "lucide-react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
} from "framer-motion";

export default function PremiumNavbar() {
  const { scrollY } = useScroll();
  const [isHidden, setIsHidden] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (latest > previous && latest > 150) {
      setIsHidden(true);
    } else {
      setIsHidden(false);
    }
    setIsScrolled(latest > 50);
  });

  const navLinks = [
    { name: "Почетна", href: "#home" },
    { name: "Мени", href: "#menu" },
    { name: "Галерија", href: "#gallery" },
    { name: "Локација", href: "#location" },
  ];

  return (
    <motion.nav
      variants={{
        visible: { y: 0 },
        hidden: { y: "-110%" },
      }}
      animate={isHidden ? "hidden" : "visible"}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="fixed w-full z-100 px-4 sm:px-10 top-6"
    >
      <div
        className={`max-w-6xl mx-auto transition-all duration-700 relative ${
          isScrolled
            ? "bg-black/80 backdrop-blur-2xl py-3 border-white/10 shadow-2xl"
            : "bg-transparent py-5 border-transparent"
        } border rounded-full px-8 flex justify-between items-center`}
      >
        <div className="absolute -left-10 top-0 w-40 h-full bg-gold/10 blur-[50px] pointer-events-none"></div>

        <a href="#home" className="flex items-center gap-4 group">
          <div className="relative overflow-hidden rounded-full p-2">
            <UtensilsCrossed className="text-gold h-6 w-6 relative z-10 transition-transform duration-500 group-hover:rotate-360deg" />
            <div className="absolute inset-0 bg-gold/20 scale-0 group-hover:scale-100 transition-transform duration-500 rounded-full"></div>
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-light tracking-[0.3em] text-white uppercase font-serif">
              Фантази
            </span>
            <div className="h-px w-0 bg-gold group-hover:w-full transition-all duration-700"></div>
          </div>
        </a>

        <div className="hidden lg:flex items-center space-x-12">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="group relative text-[9px] font-bold uppercase tracking-[0.3em] text-gray-400 hover:text-white transition-colors"
            >
              <span className="relative z-10">{link.name}</span>
              <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-gold rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:scale-150"></span>
            </a>
          ))}
        </div>

        <div className="flex items-center gap-5">
          <a
            href="tel:043550088"
            className="hidden sm:flex items-center gap-3 group text-white hover:text-gold transition-colors"
          >
            <div className="flex flex-col items-end mr-2">
              <span className="text-[8px] text-gold/60 uppercase tracking-widest font-bold">
                Резервирај
              </span>
              <span className="text-sm font-mono tracking-tighter">
                043 550 088
              </span>
            </div>
            <div className="p-3 bg-white/5 rounded-full border border-white/10 group-hover:border-gold/50 group-hover:bg-gold/10 transition-all">
              <Phone size={16} />
            </div>
          </a>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-3 bg-gold/10 border border-gold/20 rounded-full text-gold"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed inset-0 z-[-1] bg-black/95 backdrop-blur-3xl flex flex-col justify-center items-center p-10 lg:hidden"
          >
            <div className="space-y-8 text-center">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-4xl font-serif italic text-white hover:text-gold transition-colors"
                >
                  {link.name}
                </motion.a>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-20 text-gold/50 flex flex-col items-center gap-4"
            >
              <p className="tracking-[0.5em] text-[10px] uppercase">
                Ве чекаме
              </p>
              <ArrowRight className="animate-bounce" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
