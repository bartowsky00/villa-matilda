import { notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { suite } from "@/data/suite"
import { sito } from "@/data/sito"
import { Users, ChevronLeft, ChevronRight, Phone } from "lucide-react"

export function generateStaticParams() {
  return suite.map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const s = suite.find((x) => x.slug === slug)
  if (!s) return {}
  return {
    title: `${s.nome} — Villa Matilda Ischia`,
    description: s.descrizione,
  }
}

export default async function SuiteDettaglio({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const s = suite.find((x) => x.slug === slug)
  if (!s) notFound()

  const idx = suite.indexOf(s)
  const prev = idx > 0 ? suite[idx - 1] : null
  const next = idx < suite.length - 1 ? suite[idx + 1] : null
  const galleryImages = s.immagini.slice(1)

  return (
    <div className="pt-20">
      {/* Hero */}
      <div className="relative h-[75vh] min-h-[520px] overflow-hidden">
        <Image
          src={s.immagini[0]}
          alt={s.nome}
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-black/20" />

        {/* Back link */}
        <Link
          href="/suite"
          className="absolute top-8 left-8 flex items-center gap-2 text-white/70 hover:text-white text-[10px] tracking-[0.3em] uppercase transition-colors"
        >
          <ChevronLeft size={14} />
          Le Suite
        </Link>

        {/* Title pinned to bottom */}
        <div className="absolute bottom-0 left-0 right-0 px-8 md:px-16 pb-10">
          <p className="text-[10px] tracking-[0.5em] uppercase text-[#c9b99a] mb-3">
            {s.sottotitolo}
          </p>
          <h1 className="font-serif text-5xl md:text-7xl font-light text-white leading-none">
            {s.nome}
          </h1>
        </div>
      </div>

      {/* Quick-info bar */}
      <div className="bg-[#2c2c2c] text-white/70 px-6 md:px-16 py-5">
        <div className="max-w-6xl mx-auto flex flex-wrap gap-x-8 gap-y-2 text-[10px] tracking-[0.25em] uppercase">
          <span className="flex items-center gap-2">
            <Users size={12} />
            Fino a {s.ospiti} {s.ospiti === 1 ? "ospite" : "ospiti"}
          </span>
          <span className="hidden sm:inline text-white/20">|</span>
          <span>{s.vista}</span>
          <span className="hidden sm:inline text-white/20">|</span>
          <span>Check-in {sito.checkin} · Check-out {sito.checkout}</span>
          <span className="hidden sm:inline text-white/20">|</span>
          <span className="text-[#c9b99a]">Colazione inclusa</span>
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-6xl mx-auto px-6 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">

          {/* Left column */}
          <div className="lg:col-span-2 flex flex-col gap-16">

            {/* Descrizione */}
            <div>
              <p className="text-[10px] tracking-[0.5em] uppercase text-[#c9b99a] mb-6">La suite</p>
              <p className="font-serif text-2xl md:text-3xl font-light text-[#2c2c2c] leading-relaxed">
                {s.descrizione}
              </p>
            </div>

            {/* Dotazioni */}
            <div>
              <p className="text-[10px] tracking-[0.5em] uppercase text-[#c9b99a] mb-6">Dotazioni</p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {s.dotazioni.map((d) => (
                  <li
                    key={d}
                    className="text-sm font-light text-[#2c2c2c]/70 flex items-start gap-3"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#c9b99a] flex-shrink-0 mt-[7px]" />
                    {d}
                  </li>
                ))}
              </ul>
            </div>

            {/* Galleria */}
            {galleryImages.length > 0 && (
              <div>
                <p className="text-[10px] tracking-[0.5em] uppercase text-[#c9b99a] mb-6">Galleria</p>
                <div className="grid grid-cols-2 gap-2">
                  {/* Prima immagine: larghezza piena */}
                  <div className="col-span-2 relative aspect-[16/9] overflow-hidden">
                    <Image
                      src={galleryImages[0]}
                      alt={`${s.nome} — 2`}
                      fill
                      className="object-cover hover:scale-105 transition-transform duration-700"
                      sizes="(max-width: 768px) 100vw, 66vw"
                    />
                  </div>
                  {/* Immagini successive: griglia 2 colonne */}
                  {galleryImages.slice(1).map((img, i) => (
                    <div key={i} className="relative aspect-[4/3] overflow-hidden">
                      <Image
                        src={img}
                        alt={`${s.nome} — ${i + 3}`}
                        fill
                        className="object-cover hover:scale-105 transition-transform duration-700"
                        sizes="(max-width: 768px) 50vw, 33vw"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar prenotazione (sticky) */}
          <div className="lg:sticky lg:top-28 self-start flex flex-col gap-4">
            <div className="bg-[#2c2c2c] text-white p-8">
              <p className="text-[10px] tracking-[0.4em] uppercase text-[#c9b99a] mb-4">
                Prenota questa suite
              </p>
              <h3 className="font-serif text-2xl font-light mb-1">{s.nome}</h3>
              <p className="text-[10px] tracking-[0.2em] uppercase text-white/30 mb-8">
                {s.sottotitolo}
              </p>

              <p className="text-sm font-light text-white/55 leading-relaxed mb-8">
                Contattaci per verificare la disponibilità nelle date che preferisci.
                Risponderemo entro 24 ore.
              </p>

              <Link
                href={`/contatti#prenota`}
                className="block w-full py-4 bg-[#c9b99a] text-white text-xs tracking-[0.3em] uppercase text-center hover:bg-[#b8a589] transition-colors mb-3"
              >
                Richiedi disponibilità
              </Link>

              <a
                href={`https://wa.me/${sito.whatsapp}?text=Salve%2C%20vorrei%20informazioni%20su%20${encodeURIComponent(s.nome)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full py-4 border border-white/20 text-white/60 text-xs tracking-[0.3em] uppercase text-center hover:border-[#c9b99a] hover:text-[#c9b99a] transition-colors"
              >
                Scrivi su WhatsApp
              </a>

              <div className="mt-8 pt-6 border-t border-white/10 text-xs text-white/35 space-y-2.5">
                <div className="flex justify-between">
                  <span>Check-in</span>
                  <span className="text-white/60">{sito.checkin}</span>
                </div>
                <div className="flex justify-between">
                  <span>Check-out</span>
                  <span className="text-white/60">{sito.checkout}</span>
                </div>
                <div className="flex justify-between">
                  <span>Colazione</span>
                  <span className="text-white/60">{sito.colazione}</span>
                </div>
              </div>
            </div>

            {/* Telefono sotto la card */}
            <a
              href={`tel:${sito.telefono}`}
              className="flex items-center justify-center gap-2 py-3 text-sm font-light text-[#2c2c2c]/40 hover:text-[#c9b99a] transition-colors border border-[#e8ddd0] hover:border-[#c9b99a]"
            >
              <Phone size={14} />
              {sito.telefono}
            </a>
          </div>
        </div>
      </div>

      {/* Navigazione suite precedente / successiva */}
      {(prev || next) && (
        <div className="border-t border-[#e8ddd0] bg-[#faf8f5]">
          <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 divide-x divide-[#e8ddd0]">
            {prev ? (
              <Link
                href={`/suite/${prev.slug}`}
                className="group flex items-center gap-4 py-8 pr-8 hover:text-[#c9b99a] transition-colors"
              >
                <ChevronLeft size={18} className="text-[#c9b99a] flex-shrink-0" />
                <div>
                  <p className="text-[9px] tracking-[0.4em] uppercase text-[#2c2c2c]/40 mb-1">Suite precedente</p>
                  <p className="font-serif text-lg font-light text-[#2c2c2c] group-hover:text-[#c9b99a] transition-colors">
                    {prev.nome}
                  </p>
                </div>
              </Link>
            ) : (
              <div />
            )}

            {next ? (
              <Link
                href={`/suite/${next.slug}`}
                className="group flex items-center justify-end gap-4 py-8 pl-8 text-right hover:text-[#c9b99a] transition-colors"
              >
                <div>
                  <p className="text-[9px] tracking-[0.4em] uppercase text-[#2c2c2c]/40 mb-1">Suite successiva</p>
                  <p className="font-serif text-lg font-light text-[#2c2c2c] group-hover:text-[#c9b99a] transition-colors">
                    {next.nome}
                  </p>
                </div>
                <ChevronRight size={18} className="text-[#c9b99a] flex-shrink-0" />
              </Link>
            ) : (
              <div />
            )}
          </div>
        </div>
      )}

      {/* CTA finale */}
      <div className="bg-[#2c2c2c] py-20 px-6 text-center">
        <p className="text-[10px] tracking-[0.5em] uppercase text-[#c9b99a] mb-4">Villa Matilda</p>
        <h2 className="font-serif text-4xl md:text-5xl font-light text-white mb-4">
          Hai trovato la tua suite?
        </h2>
        <div className="w-12 h-px bg-[#c9b99a] mx-auto mb-8" />
        <p className="text-white/55 font-light mb-10 max-w-sm mx-auto leading-relaxed">
          Scrivici o chiama direttamente — risponderemo entro 24 ore.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/contatti#prenota"
            className="px-10 py-4 bg-[#c9b99a] text-white text-xs tracking-[0.3em] uppercase font-light hover:bg-[#b8a589] transition-colors"
          >
            Richiedi disponibilità
          </Link>
          <Link
            href="/suite"
            className="px-10 py-4 border border-white/30 text-white/70 text-xs tracking-[0.3em] uppercase font-light hover:border-white/60 hover:text-white transition-colors"
          >
            Vedi tutte le suite
          </Link>
        </div>
      </div>
    </div>
  )
}
