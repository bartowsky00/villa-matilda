import Link from "next/link"
import Image from "next/image"
import { suite } from "@/data/suite"
import { Users } from "lucide-react"

export const metadata = {
  title: "Le Suite — Villa Matilda Ischia",
  description: "Cinque suite di design nel cuore di Ischia Porto. Scopri ogni ambiente, le dotazioni e scegli la tua esperienza.",
}

export default function SuitePage() {
  return (
    <div className="pt-20">
      {/* Page header */}
      <div className="bg-[#2c2c2c] text-white py-24 px-6 text-center relative overflow-hidden">
        {/* Subtle background texture suggestion */}
        <div className="absolute inset-0 opacity-5"
          style={{ backgroundImage: "radial-gradient(ellipse at 50% 50%, #c9b99a 0%, transparent 70%)" }}
        />
        <div className="relative z-10">
          <p className="eyebrow text-[#c9b99a]/60 mb-5">Villa Matilda</p>
          <h1 className="font-serif text-6xl md:text-7xl font-light leading-none mb-2">
            Le Suite
          </h1>
          <h1 className="font-serif text-5xl md:text-6xl font-light italic text-[#c9b99a] leading-none">
            cinque ambienti
          </h1>
          <div className="flex items-center justify-center gap-3 mt-8">
            <div className="w-10 h-px bg-white/15" />
            <div className="w-1 h-1 rounded-full bg-[#c9b99a]" />
            <div className="w-10 h-px bg-white/15" />
          </div>
          <p className="mt-6 text-white/50 font-light max-w-md mx-auto leading-relaxed text-sm">
            Ogni suite è un mondo a sé. Cinque storie di design, luce e materia
            che dialogano con l'anima di Ischia.
          </p>
        </div>
      </div>

      {/* Suite list — alternating editorial layout */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        {suite.map((s, i) => (
          <div
            key={s.slug}
            className={`flex flex-col ${
              i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
            } gap-px mb-px bg-[#e8ddd0] group`}
          >
            {/* Immagine */}
            <div className="relative md:w-[55%] aspect-[4/3] md:aspect-auto overflow-hidden">
              <Image
                src={s.immagini[0]}
                alt={s.nome}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                sizes="(max-width: 768px) 100vw, 55vw"
              />
              {/* Suite number overlay */}
              <div className="absolute top-6 left-6 font-serif text-7xl font-light text-white/10 leading-none select-none">
                {String(i + 1).padStart(2, "0")}
              </div>
            </div>

            {/* Testo */}
            <div className="md:w-[45%] bg-[#faf8f5] p-10 md:p-14 lg:p-20 flex flex-col justify-center">
              <p className="eyebrow text-[#c9b99a]/70 mb-4">{s.sottotitolo}</p>
              <h2 className="font-serif text-4xl md:text-5xl font-light text-[#2c2c2c] mb-6 leading-tight">
                {s.nome}
              </h2>
              <p className="text-sm font-light text-[#2c2c2c]/60 leading-relaxed mb-8 max-w-sm">
                {s.descrizione}
              </p>

              {/* Capsule info */}
              <div className="flex flex-wrap gap-3 mb-10">
                <span className="flex items-center gap-1.5 text-xs font-light text-[#2c2c2c]/40 border border-[#e8ddd0] px-3 py-1.5">
                  <Users size={10} />
                  Fino a {s.ospiti} ospiti
                </span>
                <span className="text-xs font-light text-[#2c2c2c]/40 border border-[#e8ddd0] px-3 py-1.5">
                  {s.vista}
                </span>
              </div>

              {/* Dotazioni mini */}
              <ul className="grid grid-cols-2 gap-y-2 gap-x-4 mb-10">
                {s.dotazioni.slice(0, 6).map((d) => (
                  <li key={d} className="text-xs font-light text-[#2c2c2c]/50 flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-[#c9b99a] flex-shrink-0" />
                    {d}
                  </li>
                ))}
              </ul>

              <Link
                href={`/suite/${s.slug}`}
                className="self-start flex items-center gap-3 text-[10px] tracking-[0.3em] uppercase text-[#2c2c2c] hover:text-[#c9b99a] transition-colors group/link"
              >
                <span>Dettagli e foto</span>
                <span className="w-8 h-px bg-current transition-all duration-300 group-hover/link:w-14" />
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* CTA prenotazione */}
      <div className="bg-[#c9b99a] py-24 px-6 text-center">
        <p className="eyebrow text-white/60 mb-5 tracking-[0.5em]">Villa Matilda</p>
        <h2 className="font-serif text-4xl md:text-5xl font-light text-white mb-3">
          Hai trovato la tua suite?
        </h2>
        <p className="font-serif italic text-white/70 text-xl mb-10">
          Siamo qui, rispondiamo entro 24 ore.
        </p>
        <Link
          href="/contatti#prenota"
          className="inline-block px-10 py-4 bg-white text-[#2c2c2c] text-[10px] tracking-[0.4em] uppercase font-light hover:bg-[#faf8f5] transition-colors"
        >
          Richiedi disponibilità
        </Link>
      </div>
    </div>
  )
}
