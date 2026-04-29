import Link from "next/link"
import { sito } from "@/data/sito"

const IconInstagram = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <circle cx="12" cy="12" r="4"/>
    <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none"/>
  </svg>
)

const IconFacebook = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
)

const IconTripadvisor = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" opacity="0.9">
    <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm0 1.5a8.5 8.5 0 1 1 0 17 8.5 8.5 0 0 1 0-17zm-4.5 5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zm9 0a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM7.5 9.5a1 1 0 1 1 0 2 1 1 0 0 1 0-2zm9 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2zM12 14c-1.5 0-2.8.7-3.6 1.8l1.1.8c.6-.8 1.5-1.1 2.5-1.1s1.9.3 2.5 1.1l1.1-.8c-.8-1.1-2.1-1.8-3.6-1.8z"/>
  </svg>
)

export default function Footer() {
  return (
    <footer className="bg-[#1e1e1e] text-white/60">
      {/* Ornamental top bar */}
      <div className="h-px bg-gradient-to-r from-transparent via-[#c9b99a]/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 pt-16 pb-12">
        {/* Main grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">

          {/* Brand — 4 cols */}
          <div className="md:col-span-4 flex flex-col gap-6">
            <div>
              <p className="font-serif text-2xl font-light tracking-widest text-white">
                VILLA <span className="italic">Matilda</span>
              </p>
              <p className="text-[9px] tracking-[0.4em] uppercase text-[#c9b99a]/70 mt-1.5">
                Luxury — B&B — Ischia
              </p>
            </div>
            <p className="text-sm font-light leading-relaxed text-white/45 max-w-xs">
              Cinque suite di design nel cuore pulsante di Ischia, dove ogni soggiorno diventa un ricordo indelebile.
            </p>
            <div className="flex gap-5 mt-2">
              <a
                href={sito.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="text-white/35 hover:text-[#c9b99a] transition-colors duration-300"
              >
                <IconInstagram />
              </a>
              <a
                href={sito.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="text-white/35 hover:text-[#c9b99a] transition-colors duration-300"
              >
                <IconFacebook />
              </a>
              <a
                href={sito.social.tripadvisor}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TripAdvisor"
                className="text-white/35 hover:text-[#c9b99a] transition-colors duration-300"
              >
                <IconTripadvisor />
              </a>
            </div>
          </div>

          {/* Navigazione — 3 cols */}
          <div className="md:col-span-3 md:col-start-6">
            <p className="text-[9px] tracking-[0.5em] uppercase text-[#c9b99a]/60 mb-6">
              Navigazione
            </p>
            <ul className="flex flex-col gap-4">
              {[
                { href: "/",           label: "Home" },
                { href: "/esperienza", label: "L'Esperienza" },
                { href: "/suite",      label: "Le Suite" },
                { href: "/ischia",     label: "Ischia" },
                { href: "/contatti",   label: "Contatti" },
              ].map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm font-light text-white/45 hover:text-white transition-colors link-underline"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contatti — 4 cols */}
          <div className="md:col-span-4 md:col-start-9">
            <p className="text-[9px] tracking-[0.5em] uppercase text-[#c9b99a]/60 mb-6">
              Contatti
            </p>
            <div className="flex flex-col gap-3 text-sm font-light text-white/45">
              <p className="leading-relaxed">{sito.indirizzo}</p>
              <a href={`tel:${sito.telefono}`} className="hover:text-white transition-colors">
                {sito.telefono}
              </a>
              <a href={`tel:${sito.telefono2}`} className="hover:text-white transition-colors">
                {sito.telefono2}
              </a>
              <a href={`mailto:${sito.email}`} className="hover:text-[#c9b99a] transition-colors">
                {sito.email}
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/8 pt-8 flex flex-col md:flex-row justify-between items-center gap-3 text-[10px] text-white/25 tracking-wider">
          <p>© {new Date().getFullYear()} Villa Matilda · Ischia Porto · Tutti i diritti riservati</p>
          <a href="/privacy" className="hover:text-white/50 transition-colors">
            Privacy Policy
          </a>
        </div>
      </div>
    </footer>
  )
}
