import Image from "next/image"
import { distanze } from "@/data/sito"

export const metadata = {
  title: "Ischia — Villa Matilda",
  description: "Scopri Ischia attraverso gli occhi di Villa Matilda: le spiagge, il Castello Aragonese, le terme, la cucina e i segreti dell'isola.",
}

const luoghi = [
  {
    nome: "Castello Aragonese",
    distanza: "10 min",
    tag: "Storia",
    descrizione:
      "Uno dei castelli medievali più spettacolari del Mediterraneo. Raggiungibile a piedi dal centro, regala una vista sull'isola che toglie il respiro.",
    img: "/villa/villa27.jpg",
  },
  {
    nome: "Le Spiagge",
    distanza: "800 m",
    tag: "Mare",
    descrizione:
      "Da San Montano a Citara, da Maronti alla Spiaggia dei Pescatori: ogni angolo di costa ha una personalità distinta. Noi vi consigliamo quella giusta per voi.",
    img: "/villa/spiaggia.jpg",
  },
  {
    nome: "Le Terme",
    distanza: "Sull'isola",
    tag: "Benessere",
    descrizione:
      "Ischia è famosa in tutto il mondo per le sue acque termali. Giardini Poseidon, Negombo, Aphrodite Apollo: tre esperienze diverse, tutte indimenticabili.",
    img: "/villa/villa28.jpg",
  },
  {
    nome: "Ischia Ponte",
    distanza: "7 min",
    tag: "Borghi",
    descrizione:
      "Il borgo più antico dell'isola, con i suoi vicoli colorati, i ristoranti di pesce fresco e l'atmosfera autentica che resiste al turismo di massa.",
    img: "/villa/villa29.jpg",
  },
]

export default function IschiaPage() {
  return (
    <div className="pt-20">
      {/* Header */}
      <div className="relative h-[60vh] min-h-[420px] overflow-hidden">
        <Image
          src="/villa/hero-estate.jpg"
          alt="Ischia"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-6">
          <p className="eyebrow text-[#c9b99a]/70 mb-5">L'isola</p>
          <h1 className="font-serif text-6xl md:text-7xl lg:text-8xl font-light leading-none">
            Ischia
          </h1>
          <div className="flex items-center gap-3 mt-8">
            <div className="w-10 h-px bg-white/25" />
            <div className="w-1.5 h-1.5 rounded-full bg-[#c9b99a]" />
            <div className="w-10 h-px bg-white/25" />
          </div>
          <p className="mt-6 text-white/60 font-light max-w-md text-sm leading-loose">
            Un'isola vulcanica nel Golfo di Napoli, dove natura, storia e benessere si intrecciano in modi che sorprendono ancora.
          </p>
        </div>
      </div>

      {/* Luoghi da non perdere */}
      <div className="max-w-7xl mx-auto px-6 py-20 md:py-28">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-4">
          <div>
            <p className="eyebrow mb-4">I nostri consigli</p>
            <h2 className="font-serif text-5xl md:text-6xl font-light text-[#2c2c2c] leading-none">
              Da non<br />
              <span className="italic text-[#c9b99a]">perdere</span>
            </h2>
          </div>
          <p className="text-sm font-light text-[#2c2c2c]/45 max-w-xs leading-relaxed">
            Selezionati dallo staff di Villa Matilda per chi vuole scoprire l'isola autentica.
          </p>
        </div>

        {/* Grid 2×2 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#e8ddd0]">
          {luoghi.map((l) => (
            <div key={l.nome} className="bg-[#faf8f5] overflow-hidden group">
              <div className="relative aspect-[16/9] overflow-hidden">
                <Image
                  src={l.img}
                  alt={l.nome}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
                {/* Tag overlay */}
                <div className="absolute top-5 left-5">
                  <span className="bg-[#faf8f5]/90 text-[#2c2c2c] text-[9px] tracking-[0.35em] uppercase font-light px-3 py-1.5">
                    {l.tag}
                  </span>
                </div>
              </div>
              <div className="p-8 md:p-10">
                <div className="flex items-baseline justify-between mb-4">
                  <h3 className="font-serif text-2xl font-light text-[#2c2c2c]">{l.nome}</h3>
                  <div className="flex items-center gap-2 text-xs text-[#c9b99a]">
                    <span className="w-6 h-px bg-[#c9b99a]" />
                    <span className="font-light">{l.distanza}</span>
                  </div>
                </div>
                <p className="text-sm font-light text-[#2c2c2c]/55 leading-relaxed">{l.descrizione}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Distanze dalla villa */}
      <div className="bg-[#2c2c2c] text-white py-20 px-6">
        <div className="max-w-3xl mx-auto">
          <p className="eyebrow text-[#c9b99a]/60 mb-3 text-center tracking-[0.6em]">Dalla villa</p>
          <h2 className="font-serif text-4xl md:text-5xl font-light text-center mb-16 leading-none">
            Tutto a portata<br />
            <span className="italic text-[#c9b99a]">di mano</span>
          </h2>
          <div className="flex flex-col">
            {distanze.map((d, i) => (
              <div key={d.luogo} className="flex items-center py-5 border-b border-white/8 last:border-0">
                <span className="font-serif text-xs text-white/15 mr-6 tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="text-sm font-light text-white/60 flex-1">{d.luogo}</span>
                <span className="text-sm font-light text-[#c9b99a] tabular-nums">{d.tempo}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
