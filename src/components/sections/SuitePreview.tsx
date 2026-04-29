import Link from "next/link"
import Image from "next/image"
import { suite } from "@/data/suite"
import { Users } from "lucide-react"

export default function SuitePreview() {
  const [s1, s2, s3, s4, s5] = suite

  return (
    <section className="py-24 md:py-32 px-6 max-w-7xl mx-auto">
      {/* Intestazione */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 gap-6">
        <div>
          <p className="eyebrow mb-4">Le nostre suite</p>
          <h2 className="font-serif text-5xl md:text-6xl font-light text-[#2c2c2c] leading-none">
            Cinque storie<br />
            <span className="italic text-[#c9b99a]">di luce e design</span>
          </h2>
        </div>
        <Link
          href="/suite"
          className="self-start md:self-end flex items-center gap-3 text-[10px] tracking-[0.3em] uppercase text-[#2c2c2c]/50 hover:text-[#c9b99a] transition-colors group link-underline pb-px"
        >
          Vedi tutte
          <span className="w-8 h-px bg-current transition-all duration-300 group-hover:w-12" />
        </Link>
      </div>

      {/* Editorial grid — 5 colonne */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-px bg-[#e8ddd0]">

        {/* Suite 1 — 3/5 larga */}
        <SuiteCard suite={s1} className="md:col-span-3" imageHeight="md:h-[440px]" />

        {/* Suite 2 — 2/5 */}
        <SuiteCard suite={s2} className="md:col-span-2" imageHeight="md:h-[440px]" />

        {/* Suite 3 — 2/5 */}
        <SuiteCard suite={s3} className="md:col-span-2" imageHeight="md:h-[360px]" />

        {/* Suite 4 — 3/5 */}
        <SuiteCard suite={s4} className="md:col-span-3" imageHeight="md:h-[360px]" />

        {/* Suite 5 — Full width, cinematic */}
        <Link
          href={`/suite/${s5.slug}`}
          className="md:col-span-5 group block bg-[#faf8f5] overflow-hidden relative"
        >
          <div className="relative aspect-[21/9] overflow-hidden img-lift">
            <Image
              src={s5.immagini[0]}
              alt={s5.nome}
              fill
              className="object-cover transition-transform duration-900 group-hover:scale-[1.04]"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/40 to-black/10" />

            {/* Text overlay */}
            <div className="absolute inset-0 flex flex-col justify-center px-10 md:px-20">
              <p className="eyebrow text-[#c9b99a]/80 mb-3">{s5.sottotitolo}</p>
              <h3 className="font-serif text-4xl md:text-6xl font-light text-white mb-4 leading-none">
                {s5.nome}
              </h3>
              <p className="text-sm font-light text-white/60 max-w-sm leading-relaxed mb-6 hidden md:block">
                {s5.descrizione}
              </p>
              <div className="flex items-center gap-4 text-white/50 text-xs">
                <span className="flex items-center gap-1.5">
                  <Users size={11} />
                  Fino a {s5.ospiti} ospiti
                </span>
                <span>·</span>
                <span>{s5.vista}</span>
              </div>
              <div className="mt-8 flex items-center gap-2 text-[10px] tracking-[0.3em] uppercase text-white/50 group-hover:text-[#c9b99a] transition-colors duration-300">
                <span>Scopri</span>
                <span className="w-6 h-px bg-current transition-all duration-300 group-hover:w-14" />
              </div>
            </div>
          </div>
        </Link>
      </div>
    </section>
  )
}

function SuiteCard({
  suite: s,
  className = "",
  imageHeight = "",
}: {
  suite: (typeof import("@/data/suite").suite)[0]
  className?: string
  imageHeight?: string
}) {
  return (
    <Link
      href={`/suite/${s.slug}`}
      className={`group bg-[#faf8f5] overflow-hidden block ${className}`}
    >
      <div className={`relative aspect-[4/3] ${imageHeight} overflow-hidden`}>
        <Image
          src={s.immagini[0]}
          alt={s.nome}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
        <div className="absolute inset-0 bg-black/15 group-hover:bg-black/5 transition-colors duration-500" />
      </div>
      <div className="p-7 md:p-8">
        <p className="eyebrow text-[#c9b99a]/70 mb-2">{s.sottotitolo}</p>
        <h3 className="font-serif text-2xl font-light text-[#2c2c2c] mb-2 leading-snug">{s.nome}</h3>
        <p className="text-xs font-light text-[#2c2c2c]/50 leading-relaxed line-clamp-2 mb-5">
          {s.descrizione}
        </p>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3 text-[10px] text-[#2c2c2c]/40">
            <span className="flex items-center gap-1">
              <Users size={10} />
              {s.ospiti === 1 ? "1 ospite" : `fino a ${s.ospiti}`}
            </span>
            <span>·</span>
            <span>{s.vista}</span>
          </div>
          <span className="text-[10px] tracking-[0.2em] uppercase text-[#2c2c2c]/40 group-hover:text-[#c9b99a] transition-colors flex items-center gap-1.5">
            Scopri
            <span className="w-5 h-px bg-current transition-all duration-300 group-hover:w-8" />
          </span>
        </div>
      </div>
    </Link>
  )
}
