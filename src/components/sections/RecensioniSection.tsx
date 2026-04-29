import { sito } from "@/data/sito"
import { recensioni } from "@/data/sito"

export default function RecensioniSection() {
  return (
    <section className="py-24 md:py-32 px-6 bg-[#faf8f5]">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="flex flex-col items-center text-center mb-20">
          <p className="eyebrow mb-5">Gli ospiti raccontano</p>
          <h2 className="font-serif text-5xl md:text-6xl font-light text-[#2c2c2c] leading-none">
            Esperienze
            <span className="italic text-[#c9b99a]"> autentiche</span>
          </h2>
          <div className="flex items-center gap-3 mt-8">
            <div className="w-10 h-px bg-[#e8ddd0]" />
            <div className="w-1.5 h-1.5 rounded-full bg-[#c9b99a]" />
            <div className="w-10 h-px bg-[#e8ddd0]" />
          </div>
        </div>

        {/* Reviews — editorial pull-quote style */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
          {recensioni.map((r, i) => (
            <div key={r.autore} className="flex flex-col">
              {/* Large quote mark */}
              <span
                className="font-serif leading-none text-[#c9b99a]/20 select-none mb-2"
                style={{ fontSize: "100px", lineHeight: 0.8 }}
              >
                &ldquo;
              </span>

              {/* Review text */}
              <p className="font-serif text-xl md:text-2xl font-light italic text-[#2c2c2c]/85 leading-relaxed flex-1 mt-2">
                {r.testo}
              </p>

              {/* Author */}
              <div className="mt-8 pt-6 border-t border-[#e8ddd0]">
                <div className="flex items-center gap-2 mb-2">
                  {Array.from({ length: r.stelle }).map((_, j) => (
                    <span key={j} className="text-[#c9b99a]" style={{ fontSize: "11px" }}>★</span>
                  ))}
                </div>
                <p className="text-xs font-light text-[#2c2c2c]/50 tracking-[0.2em] uppercase">
                  {r.autore}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* TripAdvisor CTA */}
        <div className="mt-16 text-center">
          <a
            href={sito.social.tripadvisor}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 text-[10px] tracking-[0.4em] uppercase text-[#2c2c2c]/35 hover:text-[#c9b99a] transition-colors font-light"
          >
            <span className="w-8 h-px bg-current" />
            Leggi tutte le recensioni su TripAdvisor
            <span className="w-8 h-px bg-current" />
          </a>
        </div>
      </div>
    </section>
  )
}
