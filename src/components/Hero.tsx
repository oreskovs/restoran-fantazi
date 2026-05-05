import { ChefHat } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative h-screen flex items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-[url('https://scontent.fskp4-1.fna.fbcdn.net/v/t39.30808-6/480602100_1090738692859428_4360449299552769209_n.jpg?_nc_cat=102&ccb=1-7&_nc_sid=2a1932&_nc_ohc=1fxGBq4p5H0Q7kNvwEc_16_&_nc_oc=Adrqo1Cqypy-_O0l_2dt1Qb6kZUIYTFVupXVWNwfqDT5VvOFqgEyPGUfxnuy2kYUICM&_nc_zt=23&_nc_ht=scontent.fskp4-1.fna&_nc_gid=dFFksmhk05A6exBFYFciUA&_nc_ss=7b2a8&oh=00_Af4AGDd4eyVtTQ9QCpB2GNk1oFRu7gh9FEDliT9xV2GdqA&oe=69FE3C1D')] bg-cover bg-center opacity-40 scale-105"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-linear-to-b from-dark-bg via-transparent to-dark-bg" />
      </div>

      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <div className="flex justify-center mb-8">
          <div className="p-4 rounded-full border border-gold/40 bg-gold/5 animate-pulse">
            <ChefHat className="text-gold w-12 h-12" />
          </div>
        </div>

        <h1 className="text-5xl md:text-8xl font-black mb-6 uppercase tracking-tighter leading-none">
          Ресторан <br />
          <span className="gold-gradient">Фантази</span>
        </h1>

        <p className="text-lg md:text-2xl text-gray-400 max-w-3xl mx-auto mb-10 font-light leading-relaxed">
          Вкус кој создава спомени. Од традиционални македонски тави до
          највкусните италијански рецепти, сè на едно место во Кавадарци.
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center lg:justify-center">
          <a
            href="#menu"
            className="px-10 py-4 bg-gold text-black font-black rounded-full hover:scale-105 transition-all uppercase tracking-widest text-sm shadow-[0_10px_30px_rgba(212,175,55,0.3)]"
          >
            Види Мени
          </a>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
        <span className="text-[10px] uppercase tracking-[0.3em] text-gold">
          Скролај надолу
        </span>
        <div className="w-px h-12 bg-linear-to-b from-gold to-transparent" />
      </div>
    </section>
  );
}
