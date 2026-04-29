import Link from "next/link"

export default function ColazioneBanner() {
  return (
    <section className="relative overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/colazione/col03.jpg')" }}
      />
      {/* Multi-layer overlay for depth */}
      <div className="absolute inset-0 bg-[#1a1510]/70" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#2c2c2c]/30 via-transparent to-[#2c2c2c]/50" />

      {/* Content */}
      <div className="relative z-10 py-32 md:py-48 px-6">
        <div className="max-w-3xl mx-auto text-center text-white">
          {/* Large ornamental quote */}
          <div className="font-serif text-[120px] md:text-[160px] leading-none text-[#c9b99a]/15 select-none -mb-12 md:-mb-16">
            &ldquo;
          </div>

          <p className="eyebrow text-[#c9b99a]/70 mb-8">Ogni mattina</p>

          <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl font-light leading-tight mb-8">
            La colazione come<br />
            <span className="italic text-[#c9b99a]">rituale di benvenuto</span>
          </h2>

          <div className="flex items-center justify-center gap-4 mb-10">
            <div className="w-8 h-px bg-[#c9b99a]/40" />
            <span className="font-serif text-xl text-[#c9b99a] italic">8:00 — 10:00</span>
            <div className="w-8 h-px bg-[#c9b99a]/40" />
          </div>

          <p className="text-sm font-light leading-loose text-white/65 max-w-md mx-auto mb-12">
            Prodotti locali, sapori autentici, atmosfera raccolta.
            Il modo migliore per iniziare ogni giornata sull'isola.
          </p>

          <Link
            href="/contatti#prenota"
            className="inline-block px-10 py-4 border border-[#c9b99a]/50 text-[#c9b99a] text-[10px] tracking-[0.4em] uppercase font-light hover:bg-[#c9b99a] hover:text-white transition-all duration-400"
          >
            Prenota il tuo soggiorno
          </Link>
        </div>
      </div>
    </section>
  )
}
