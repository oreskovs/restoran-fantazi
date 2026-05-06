import { Phone, MapPin, Clock } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#050505] pt-20 pb-10 border-t border-gold/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
          <div className="md:col-span-4 space-y-6">
            <div className="flex items-center gap-3">
              <span className="text-3xl font-black gold-gradient tracking-tighter uppercase">
                ФАНТАЗИ
              </span>
            </div>
            <div className="space-y-4 text-gray-400">
              <div className="flex items-center gap-3 group cursor-default">
                <MapPin
                  size={18}
                  className="text-gold transition-transform group-hover:scale-110"
                />
                <span>Кавадарци, Македонија</span>
              </div>
              <div className="flex items-center gap-3 group cursor-default">
                <Phone
                  size={18}
                  className="text-gold transition-transform group-hover:scale-110"
                />
                <span>043 550 088</span>
              </div>
            </div>
          </div>

          <div className="md:col-span-4">
            <h4 className="font-bold mb-6 uppercase tracking-widest text-sm text-gold/80">
              Следете не
            </h4>
            <div className="flex gap-5">
              <a
                href="https://www.facebook.com/PizzaRestoranFantazi"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-gold hover:border-gold hover:bg-gold/10 transition-all duration-300"
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                </svg>
              </a>

              <a
                href="https://www.instagram.com/restaurant_fantazi/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-white/5 border border-white/10 text-gray-400 hover:text-gold hover:border-gold hover:bg-gold/10 transition-all duration-300"
              >
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>
            </div>
            <p className="mt-6 text-gray-500 text-[11px] italic leading-relaxed">
              Бидете во тек со нашите најнови специјалитети и понуди.
            </p>
          </div>

          <div className="md:col-span-4">
            <h4 className="text-white font-bold mb-6 uppercase tracking-widest text-sm flex items-center gap-2">
              <Clock size={16} className="text-gold" /> Работно Време
            </h4>
            <div className="space-y-2 text-gray-400 text-sm">
              <div className="flex justify-between border-b border-white/5 pb-1">
                <span>Понеделник - Недела</span>
                <span className="text-gold font-bold">08:00 - 00:00</span>
              </div>
              <p className="text-[10px] text-gray-500 mt-2 italic">
                * Отворени сме за вас секој ден во неделата.
              </p>
            </div>
          </div>
        </div>

        {/* Ажуриран долен дел */}
        <div className="pt-10 border-t border-white/5 text-center text-gray-500 text-xs flex flex-col sm:flex-row justify-between items-center gap-4">
          <p>
            © {new Date().getFullYear()} Ресторан Фантази. Сите права се
            задржани.
          </p>
          <div className="text-[10px] font-bold uppercase tracking-widest text-gray-600">
            Developed by{" "}
            <a
              href="https://www.instagram.com/orescode.dev/" // Тука стави ја твојата вистинска страница ако ја имаш
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold hover:text-white transition-colors duration-300"
            >
              OresCode
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
