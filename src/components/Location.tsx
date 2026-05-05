import { MapPin, Phone, Clock, Star } from "lucide-react";

export default function Location() {
  return (
    <section
      id="location"
      className="py-24 bg-dark-bg border-t border-gold/10 relative overflow-hidden"
    >
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-gold/5 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-10">
            <div>
              <h2 className="text-gold text-sm uppercase tracking-[0.4em] mb-3 font-bold">
                Локација
              </h2>
              <h3 className="text-5xl md:text-6xl font-black text-white uppercase tracking-tighter mb-6">
                ПОСЕТЕТЕ <span className="gold-gradient">НЕ</span>
              </h3>
              <p className="text-gray-400 text-lg max-w-md leading-relaxed">
                Ве очекуваме во срцето на Кавадарци за да уживаме заедно во
                најдобрите вкусови.
              </p>
            </div>

            <div className="grid gap-6">
              <div className="group flex items-center gap-5 p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-gold/30 transition-all duration-300">
                <div className="p-4 rounded-xl bg-gold/10 text-gold group-hover:bg-gold group-hover:text-black transition-all">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg">
                    Нашата Адреса
                  </h4>
                  <p className="text-gray-400">
                    ул.Браќа Миладинови Кавадарци, Македонија
                  </p>
                </div>
              </div>

              <div className="group flex items-center gap-5 p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-gold/30 transition-all duration-300">
                <div className="p-4 rounded-xl bg-gold/10 text-gold group-hover:bg-gold group-hover:text-black transition-all">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg">
                    Телефон за резервации
                  </h4>
                  <p className="text-gray-400 text-xl font-mono">043 550 088</p>
                </div>
              </div>

              <div className="group flex items-center gap-5 p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-gold/30 transition-all duration-300">
                <div className="p-4 rounded-xl bg-gold/10 text-gold group-hover:bg-gold group-hover:text-black transition-all">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold text-lg">
                    Работно Време
                  </h4>
                  <p className="text-gold font-bold">
                    Пон - Нед: 08:00 - 00:00
                  </p>
                  <p className="text-gray-500 text-xs mt-1 uppercase tracking-tighter">
                    Отворени сме секој ден
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4 py-6 border-t border-white/5">
              <div className="flex text-gold">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
              </div>
              <span className="text-gray-400 text-sm tracking-wide">
                Најдобро рангиран ресторан во градот
              </span>
            </div>

            <div className="pt-4">
              <a
                href="https://www.google.com/maps/search/?api=1&query=Pizza+Restaurant+Fantasy+Kavadarci"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative inline-flex items-center gap-3 px-10 py-4 bg-gold text-black font-black rounded-full overflow-hidden transition-all hover:scale-105 active:scale-95"
              >
                <span className="relative z-10 uppercase tracking-widest text-sm">
                  Најди нѐ на мапа
                </span>
                <MapPin size={18} className="relative z-10" />
                <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity"></div>
              </a>
            </div>
          </div>

          <div className="relative h-137.5 w-full rounded-[2.5rem] overflow-hidden border border-gold/20 shadow-[0_20px_50px_rgba(0,0,0,0.5)] group">
            <div className="absolute inset-0 border-12 border-dark-card z-10 pointer-events-none rounded-[2.5rem]"></div>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2986.732389104033!2d22.0156320765947!3d41.43246419241908!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x13566528c0489073%3A0xe072f77e44868fcd!2sPizza%20Restaurant%20Fantasy!5e0!3m2!1smk!2smk!4v1714561234567!5m2!1smk!2smk"
              width="100%"
              height="100%"
              className="grayscale contrast-125 brightness-75 hover:grayscale-0 transition-all duration-700"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
            ></iframe>
            <div className="absolute inset-0 bg-gold/5 pointer-events-none group-hover:opacity-0 transition-opacity duration-700"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
