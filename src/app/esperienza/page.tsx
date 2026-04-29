import Image from "next/image"
import Link from "next/link"

export const metadata = {
  title: "L'Esperienza — Villa Matilda Ischia",
  description: "Scopri la filosofia di Villa Matilda: ospitalità autentica, design curato, nel cuore di Ischia Porto.",
}

const capitoli = [
  {
    numero: "01",
    titolo: "Design con un'anima",
    testo:
      "Ogni angolo di Villa Matilda è stato pensato per evocare qualcosa — la luce del Mediterraneo, i profumi della macchia, la quiete di un'isola che ancora sa sorprendere. Non è arredo: è un racconto che inizia dalla soglia e non finisce mai del tutto.",
    img: "/villa/villa07.jpg",
    inverso: false,
  },
  {
    numero: "02",
    titolo: "Ospitalità autentica",
    testo:
      "Siamo una struttura piccola per scelta. Cinque suite significano attenzione vera, non protocolli. Lo staff conosce i ristoranti dove si mangia davvero bene, le spiagge che i turisti non trovano, gli orari in cui il centro è tutto vostro.",
    img: "/villa/villa11.jpg",
    inverso: true,
  },
  {
    numero: "03",
    titolo: "Il cuore dell'isola",
    testo:
      "Via delle Ginestre è a 500 metri da Piazza degli Eroi, con la fermata del bus sotto casa e il primo bar raggiungibile a piedi. Siamo il punto di partenza perfetto per esplorare Ischia in ogni direzione — dal Castello Aragonese alle terme, dal porto alle spiagge.",
    img: "/villa/villa14.jpg",
    inverso: false,
  },
]

export default function EsperienzaPage() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <div className="relative h-[70vh] min-h-[500px] overflow-hidden">
        <Image
          src="/villa/villa01.jpg"
          alt="Villa Matilda"
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/65" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-6">
          <p className="eyebrow text-[#c9b99a]/70 mb-5">Villa Matilda</p>
          <h1 className="font-serif text-6xl md:text-7xl lg:text-8xl font-light leading-none">
            L'Esperienza
          </h1>
          <div className="flex items-center gap-3 mt-8">
            <div className="w-10 h-px bg-white/25" />
            <div className="w-1.5 h-1.5 rounded-full bg-[#c9b99a]" />
            <div className="w-10 h-px bg-white/25" />
          </div>
        </div>
      </div>

      {/* Opening quote */}
      <div className="max-w-4xl mx-auto px-6 py-24 text-center">
        <div className="font-serif text-7xl text-[#c9b99a]/15 leading-none mb-4 select-none">&ldquo;</div>
        <p className="font-serif text-2xl md:text-3xl font-light italic text-[#2c2c2c]/80 leading-relaxed -mt-4">
          A Villa Matilda crediamo che un soggiorno non si misuri in stelle,
          ma in momenti. Quelli che si ricordano.
        </p>
        <div className="flex items-center justify-center gap-3 mt-10">
          <div className="w-10 h-px bg-[#e8ddd0]" />
          <div className="w-1.5 h-1.5 rounded-full bg-[#c9b99a]" />
          <div className="w-10 h-px bg-[#e8ddd0]" />
        </div>
      </div>

      {/* Capitoli narrativi */}
      <div className="max-w-7xl mx-auto px-6 pb-24">
        {capitoli.map((c) => (
          <div
            key={c.titolo}
            className={`flex flex-col ${
              c.inverso ? "md:flex-row-reverse" : "md:flex-row"
            } gap-px mb-px bg-[#e8ddd0]`}
          >
            <div className="relative md:w-1/2 aspect-[4/3] md:aspect-auto overflow-hidden">
              <Image
                src={c.img}
                alt={c.titolo}
                fill
                className="object-cover hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div className="md:w-1/2 bg-[#faf8f5] p-10 md:p-16 lg:p-20 flex flex-col justify-center">
              <span className="font-serif text-5xl font-light text-[#e8ddd0] leading-none mb-6 select-none">
                {c.numero}
              </span>
              <h2 className="font-serif text-4xl font-light text-[#2c2c2c] mb-6 leading-tight">
                {c.titolo}
              </h2>
              <div className="w-8 h-px bg-[#c9b99a] mb-6" />
              <p className="text-sm font-light text-[#2c2c2c]/65 leading-loose">{c.testo}</p>
            </div>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="bg-[#2c2c2c] py-24 px-6 text-center">
        <p className="eyebrow text-[#c9b99a]/60 mb-5">Pronti?</p>
        <h2 className="font-serif text-4xl md:text-5xl font-light text-white mb-3">
          Vivete Villa Matilda
        </h2>
        <p className="font-serif italic text-white/50 text-xl mb-10">
          Scopri le nostre cinque suite e scegli la tua.
        </p>
        <Link
          href="/suite"
          className="inline-block px-10 py-4 border border-[#c9b99a]/60 text-[#c9b99a] text-[10px] tracking-[0.4em] uppercase font-light hover:bg-[#c9b99a] hover:text-white transition-colors duration-300"
        >
          Scopri le Suite
        </Link>
      </div>
    </div>
  )
}
