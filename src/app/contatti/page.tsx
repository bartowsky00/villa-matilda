import ContattiForm from "@/components/sections/ContattiForm"
import { sito } from "@/data/sito"
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react"

export const metadata = {
  title: "Contatti & Prenotazioni — Villa Matilda Ischia",
  description: "Contatta Villa Matilda per prenotare il tuo soggiorno a Ischia Porto. Risposta garantita entro 24 ore.",
}

export default function ContattiPage() {
  return (
    <div className="pt-20">
      {/* Header */}
      <div className="bg-[#2c2c2c] text-white py-24 px-6 text-center">
        <p className="eyebrow text-[#c9b99a]/60 mb-5">Siamo qui per voi</p>
        <h1 className="font-serif text-6xl md:text-7xl font-light leading-none">
          Contatti
        </h1>
        <p className="font-serif italic text-white/40 text-2xl mt-3">& Prenotazioni</p>
        <div className="flex items-center justify-center gap-3 mt-8">
          <div className="w-10 h-px bg-white/15" />
          <div className="w-1 h-1 rounded-full bg-[#c9b99a]" />
          <div className="w-10 h-px bg-white/15" />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">

        {/* Info sidebar */}
        <div className="flex flex-col gap-12">

          {/* Dove siamo */}
          <div>
            <p className="eyebrow mb-7">Dove siamo</p>
            <div className="flex flex-col gap-5">
              <a
                href="https://maps.google.com/?q=Via+delle+Ginestre+10+Ischia"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 group"
              >
                <div className="w-9 h-9 border border-[#e8ddd0] flex items-center justify-center text-[#c9b99a] flex-shrink-0 group-hover:border-[#c9b99a] transition-colors">
                  <MapPin size={15} />
                </div>
                <div className="pt-1">
                  <p className="text-sm font-light text-[#2c2c2c] group-hover:text-[#c9b99a] transition-colors leading-relaxed">
                    {sito.indirizzo}
                  </p>
                  <p className="text-[10px] text-[#2c2c2c]/30 mt-1 tracking-wider">Apri in Google Maps</p>
                </div>
              </a>

              <a href={`tel:${sito.telefono}`} className="flex items-center gap-4 group">
                <div className="w-9 h-9 border border-[#e8ddd0] flex items-center justify-center text-[#c9b99a] flex-shrink-0 group-hover:border-[#c9b99a] transition-colors">
                  <Phone size={15} />
                </div>
                <span className="text-sm font-light text-[#2c2c2c] group-hover:text-[#c9b99a] transition-colors">
                  {sito.telefono}
                </span>
              </a>

              <a href={`tel:${sito.telefono2}`} className="flex items-center gap-4 group">
                <div className="w-9 h-9 border border-[#e8ddd0] flex items-center justify-center text-[#c9b99a] flex-shrink-0 group-hover:border-[#c9b99a] transition-colors">
                  <Phone size={15} />
                </div>
                <span className="text-sm font-light text-[#2c2c2c] group-hover:text-[#c9b99a] transition-colors">
                  {sito.telefono2}
                </span>
              </a>

              <a
                href={`https://wa.me/${sito.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 group"
              >
                <div className="w-9 h-9 border border-[#e8ddd0] flex items-center justify-center text-[#c9b99a] flex-shrink-0 group-hover:border-[#c9b99a] transition-colors">
                  <MessageCircle size={15} />
                </div>
                <span className="text-sm font-light text-[#2c2c2c] group-hover:text-[#c9b99a] transition-colors">
                  Scrivici su WhatsApp
                </span>
              </a>

              <a href={`mailto:${sito.email}`} className="flex items-center gap-4 group">
                <div className="w-9 h-9 border border-[#e8ddd0] flex items-center justify-center text-[#c9b99a] flex-shrink-0 group-hover:border-[#c9b99a] transition-colors">
                  <Mail size={15} />
                </div>
                <span className="text-sm font-light text-[#2c2c2c] group-hover:text-[#c9b99a] transition-colors">
                  {sito.email}
                </span>
              </a>
            </div>
          </div>

          {/* Orari */}
          <div className="border-t border-[#e8ddd0] pt-10">
            <p className="eyebrow mb-7">Orari</p>
            <div className="flex flex-col divide-y divide-[#e8ddd0]">
              {[
                { label: "Check-in", valore: sito.checkin },
                { label: "Check-out", valore: sito.checkout },
                { label: "Colazione", valore: sito.colazione },
              ].map((r) => (
                <div key={r.label} className="flex justify-between items-center py-4">
                  <span className="text-sm font-light text-[#2c2c2c]/50">{r.label}</span>
                  <span className="font-serif text-lg font-light text-[#2c2c2c]">{r.valore}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Mappa */}
          <div className="aspect-video w-full overflow-hidden border border-[#e8ddd0]">
            <iframe
              src="https://maps.google.com/maps?q=Via+delle+Ginestre+10,+80077+Ischia+NA&output=embed&hl=it&z=16"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Villa Matilda su Google Maps"
            />
          </div>
        </div>

        {/* Form */}
        <div id="prenota">
          <p className="eyebrow mb-7">Richiedi disponibilità</p>
          <ContattiForm />
        </div>
      </div>
    </div>
  )
}
