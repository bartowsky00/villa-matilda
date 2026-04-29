import Link from "next/link"

export default function Hero() {
  return (
    <section className="relative h-screen min-h-[640px] flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center scale-[1.03]"
        style={{ backgroundImage: "url('/villa/hero-estate.jpg')" }}
      />

      {/* Layered overlays for depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/25 to-black/65" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-black/20" />

      {/* Corner brackets */}
      <div className="bracket-corner bracket-tl hidden lg:block" />
      <div className="bracket-corner bracket-tr hidden lg:block" />
      <div className="bracket-corner bracket-bl hidden lg:block" />
      <div className="bracket-corner bracket-br hidden lg:block" />

      {/* Content */}
      <div className="relative z-10 text-center text-white px-6 max-w-5xl mx-auto">
        {/* Eyebrow */}
        <p className="eyebrow text-white/60 mb-8 animate-fade-in">
          Ischia Porto &nbsp;·&nbsp; Via delle Ginestre, 10
        </p>

        {/* Main title */}
        <h1 className="font-serif leading-none tracking-wide mb-6 animate-fade-up delay-200">
          <span className="block text-5xl md:text-7xl lg:text-8xl font-light">Villa</span>
          <span className="block text-6xl md:text-8xl lg:text-[108px] italic font-light text-[#c9b99a]">
            Matilda
          </span>
        </h1>

        {/* Ornamental line */}
        <div className="flex items-center justify-center gap-4 mb-8 animate-fade-in delay-400">
          <div className="w-12 h-px bg-white/25" />
          <div className="w-1 h-1 rounded-full bg-[#c9b99a]" />
          <div className="w-12 h-px bg-white/25" />
        </div>

        {/* Tagline */}
        <p className="text-sm md:text-base font-light leading-loose text-white/75 max-w-lg mx-auto mb-12 tracking-wide animate-fade-up delay-400">
          Cinque suite dove l'eleganza mediterranea incontra
          <br className="hidden sm:block" /> il ritmo lento dell'isola.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-up delay-600">
          <Link
            href="/suite"
            className="px-10 py-4 bg-[#c9b99a] text-white text-[10px] tracking-[0.4em] uppercase font-light hover:bg-[#b8a589] transition-colors duration-400"
          >
            Scopri le Suite
          </Link>
          <Link
            href="/contatti#prenota"
            className="px-10 py-4 border border-white/40 text-white text-[10px] tracking-[0.4em] uppercase font-light hover:border-white/70 hover:bg-white/8 transition-all duration-400"
          >
            Prenota ora
          </Link>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 animate-fade-in delay-700">
        <span className="text-[9px] tracking-[0.5em] uppercase text-white/40 font-light">Scopri</span>
        <div className="w-px h-12 bg-gradient-to-b from-white/40 to-transparent" />
      </div>
    </section>
  )
}
