import { Wifi, Coffee, Wind, Car, Map, Sparkles } from "lucide-react"
import { distanze, servizi } from "@/data/sito"

const icone: Record<string, React.ReactNode> = {
  wifi:     <Wifi size={16} />,
  coffee:   <Coffee size={16} />,
  wind:     <Wind size={16} />,
  car:      <Car size={16} />,
  map:      <Map size={16} />,
  sparkles: <Sparkles size={16} />,
}

export default function ServiziSection() {
  return (
    <section className="bg-[#2c2c2c] text-white py-24 md:py-32 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">

        {/* Top label */}
        <p className="eyebrow text-[#c9b99a]/60 mb-20 text-center tracking-[0.6em]">
          Il soggiorno perfetto
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 lg:gap-32">

          {/* Servizi */}
          <div>
            <h2 className="font-serif text-4xl md:text-5xl font-light leading-tight mb-3">
              Ogni dettaglio,
            </h2>
            <h2 className="font-serif text-4xl md:text-5xl font-light leading-tight italic text-[#c9b99a] mb-14">
              curato per voi
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-0 divide-y divide-white/8">
              {servizi.map((s) => (
                <div
                  key={s.label}
                  className="flex items-center gap-5 py-5 group"
                >
                  <div className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-[#c9b99a] flex-shrink-0 group-hover:border-[#c9b99a]/40 transition-colors">
                    {icone[s.icona]}
                  </div>
                  <span className="text-sm font-light text-white/70 tracking-wide">
                    {s.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Distanze */}
          <div>
            <h2 className="font-serif text-4xl md:text-5xl font-light leading-tight mb-3">
              Nel cuore
            </h2>
            <h2 className="font-serif text-4xl md:text-5xl font-light leading-tight italic text-[#c9b99a] mb-14">
              dell'isola
            </h2>

            <div className="flex flex-col">
              {distanze.map((d, i) => (
                <div
                  key={d.luogo}
                  className="flex items-center py-5 border-b border-white/8 last:border-0 group"
                >
                  <span className="text-[10px] text-white/20 font-light mr-6 tabular-nums w-5">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-sm font-light text-white/65 flex-1">{d.luogo}</span>
                  {/* dot-line connector */}
                  <div className="hidden sm:flex items-center gap-1 mx-4 flex-1">
                    {Array.from({ length: 6 }).map((_, j) => (
                      <div key={j} className="w-1 h-px bg-white/10" />
                    ))}
                  </div>
                  <span className="text-sm font-light text-[#c9b99a] tabular-nums">
                    {d.tempo}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
