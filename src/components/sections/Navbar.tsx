"use client"

import Link from "next/link"
import { useState, useEffect } from "react"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"

const links = [
  { href: "/",           label: "Home" },
  { href: "/esperienza", label: "L'Esperienza" },
  { href: "/suite",      label: "Le Suite" },
  { href: "/ischia",     label: "Ischia" },
  { href: "/contatti",   label: "Contatti" },
]

export default function Navbar() {
  const [open, setOpen]       = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [progress, setProgress] = useState(0)
  const pathname              = usePathname()
  const isHome                = pathname === "/"

  useEffect(() => {
    const onScroll = () => {
      const scrollY  = window.scrollY
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight
      setScrolled(scrollY > 60)
      setProgress(maxScroll > 0 ? (scrollY / maxScroll) * 100 : 0)
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const transparent = isHome && !scrolled
  const textColor   = transparent ? "#ffffff" : "#2c2c2c"

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        transparent
          ? "bg-transparent"
          : "bg-[#faf8f5]/96 backdrop-blur-md shadow-[0_1px_0_rgba(0,0,0,0.06)]"
      }`}
    >
      {/* Scroll progress line */}
      {!transparent && (
        <div
          className="absolute bottom-0 left-0 h-px bg-[#c9b99a] transition-[width] duration-100"
          style={{ width: `${progress}%` }}
        />
      )}

      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex flex-col leading-none group">
          <span
            className="font-serif text-2xl font-light tracking-widest transition-colors duration-300"
            style={{ color: textColor }}
          >
            VILLA <span className="italic">Matilda</span>
          </span>
          <span
            className="text-[9px] tracking-[0.35em] uppercase font-light transition-colors duration-300"
            style={{ color: transparent ? "rgba(255,255,255,0.55)" : "#c9b99a" }}
          >
            Luxury — B&B — Ischia
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-7">
          {links.map((l) => {
            const active = pathname === l.href
            return (
              <Link
                key={l.href}
                href={l.href}
                className="relative text-[10px] tracking-[0.2em] uppercase font-light transition-colors duration-300 hover:text-[#c9b99a] pb-1"
                style={{ color: active ? "#c9b99a" : textColor }}
              >
                {l.label}
                {active && (
                  <span className="absolute bottom-0 left-0 w-full h-px bg-[#c9b99a]" />
                )}
              </Link>
            )
          })}
          <Link
            href="/contatti#prenota"
            className="ml-3 px-6 py-2.5 border border-[#c9b99a] text-[#c9b99a] text-[10px] tracking-[0.2em] uppercase font-light transition-all duration-300 hover:bg-[#c9b99a] hover:text-white"
          >
            Prenota
          </Link>
        </nav>

        {/* Mobile burger */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden transition-colors duration-300 p-1"
          style={{ color: textColor }}
          aria-label="Menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-[#faf8f5] border-t border-[#e8ddd0] px-6 py-10 flex flex-col gap-7 animate-slide-down">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className={`text-sm tracking-[0.2em] uppercase font-light transition-colors ${
                pathname === l.href
                  ? "text-[#c9b99a]"
                  : "text-[#2c2c2c]/70 hover:text-[#c9b99a]"
              }`}
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/contatti#prenota"
            onClick={() => setOpen(false)}
            className="mt-2 px-6 py-4 bg-[#c9b99a] text-white text-[10px] tracking-[0.3em] uppercase text-center font-light"
          >
            Prenota ora
          </Link>
        </div>
      )}
    </header>
  )
}
