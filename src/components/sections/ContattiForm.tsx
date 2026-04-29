"use client"

import { useState } from "react"

type FormData = {
  nome: string
  email: string
  telefono: string
  arrivo: string
  partenza: string
  adulti: string
  bambini: string
  suite: string
  messaggio: string
  privacy: boolean
}

const initialForm: FormData = {
  nome: "",
  email: "",
  telefono: "",
  arrivo: "",
  partenza: "",
  adulti: "2",
  bambini: "0",
  suite: "",
  messaggio: "",
  privacy: false,
}

export default function ContattiForm() {
  const [form, setForm] = useState<FormData>(initialForm)
  const [stato, setStato] = useState<"idle" | "loading" | "success" | "error">("idle")

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target
    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStato("loading")
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      })
      if (res.ok) {
        setStato("success")
        setForm(initialForm)
      } else {
        setStato("error")
      }
    } catch {
      setStato("error")
    }
  }

  const inputClass =
    "w-full bg-transparent border-b border-[#e8ddd0] py-3 text-sm font-light text-[#2c2c2c] placeholder:text-[#2c2c2c]/30 focus:outline-none focus:border-[#c9b99a] transition-colors"

  if (stato === "success") {
    return (
      <div className="py-20 text-center">
        <div className="w-12 h-px bg-[#c9b99a] mx-auto mb-8" />
        <p className="font-serif text-3xl font-light text-[#2c2c2c] mb-4">Messaggio inviato</p>
        <p className="text-sm font-light text-[#2c2c2c]/60 max-w-sm mx-auto leading-relaxed">
          Grazie per averci contattato. Vi risponderemo entro 24 ore
          all'indirizzo email indicato.
        </p>
        <button
          onClick={() => setStato("idle")}
          className="mt-8 text-xs tracking-[0.25em] uppercase text-[#c9b99a] hover:text-[#2c2c2c] transition-colors"
        >
          Invia un altro messaggio
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-8">
      {/* Nome e email */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        <div>
          <label className="text-[10px] tracking-[0.3em] uppercase text-[#2c2c2c]/40 block mb-2">
            Nome *
          </label>
          <input
            name="nome"
            type="text"
            required
            value={form.nome}
            onChange={handleChange}
            placeholder="Il vostro nome"
            className={inputClass}
          />
        </div>
        <div>
          <label className="text-[10px] tracking-[0.3em] uppercase text-[#2c2c2c]/40 block mb-2">
            Email *
          </label>
          <input
            name="email"
            type="email"
            required
            value={form.email}
            onChange={handleChange}
            placeholder="email@esempio.it"
            className={inputClass}
          />
        </div>
      </div>

      {/* Telefono */}
      <div>
        <label className="text-[10px] tracking-[0.3em] uppercase text-[#2c2c2c]/40 block mb-2">
          Telefono
        </label>
        <input
          name="telefono"
          type="tel"
          value={form.telefono}
          onChange={handleChange}
          placeholder="+39 000 000 0000"
          className={inputClass}
        />
      </div>

      {/* Date */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
        <div>
          <label className="text-[10px] tracking-[0.3em] uppercase text-[#2c2c2c]/40 block mb-2">
            Arrivo
          </label>
          <input
            name="arrivo"
            type="date"
            value={form.arrivo}
            onChange={handleChange}
            className={inputClass}
          />
        </div>
        <div>
          <label className="text-[10px] tracking-[0.3em] uppercase text-[#2c2c2c]/40 block mb-2">
            Partenza
          </label>
          <input
            name="partenza"
            type="date"
            value={form.partenza}
            onChange={handleChange}
            className={inputClass}
          />
        </div>
      </div>

      {/* Ospiti e suite */}
      <div className="grid grid-cols-3 gap-8">
        <div>
          <label className="text-[10px] tracking-[0.3em] uppercase text-[#2c2c2c]/40 block mb-2">
            Adulti
          </label>
          <select name="adulti" value={form.adulti} onChange={handleChange} className={inputClass}>
            {[1, 2, 3, 4].map((n) => (
              <option key={n} value={n}>{n}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="text-[10px] tracking-[0.3em] uppercase text-[#2c2c2c]/40 block mb-2">
            Bambini
          </label>
          <select name="bambini" value={form.bambini} onChange={handleChange} className={inputClass}>
            {[0, 1, 2, 3].map((n) => (
              <option key={n} value={n}>{n}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="text-[10px] tracking-[0.3em] uppercase text-[#2c2c2c]/40 block mb-2">
            Suite
          </label>
          <select name="suite" value={form.suite} onChange={handleChange} className={inputClass}>
            <option value="">Qualsiasi</option>
            <option value="camera-blu">Camera Doppia &quot;Blù&quot;</option>
            <option value="camera-red">Camera Doppia &quot;Red&quot;</option>
            <option value="camera-yellow">Camera Doppia &quot;Yellow&quot;</option>
            <option value="camera-green">Camera Quadrupla &quot;Green&quot;</option>
            <option value="camera-family">Family Room</option>
          </select>
        </div>
      </div>

      {/* Messaggio */}
      <div>
        <label className="text-[10px] tracking-[0.3em] uppercase text-[#2c2c2c]/40 block mb-2">
          Messaggio
        </label>
        <textarea
          name="messaggio"
          rows={4}
          value={form.messaggio}
          onChange={handleChange}
          placeholder="Esigenze particolari, domande, richieste..."
          className={`${inputClass} resize-none`}
        />
      </div>

      {/* Privacy */}
      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          name="privacy"
          id="privacy"
          required
          checked={form.privacy}
          onChange={handleChange}
          className="mt-1 accent-[#c9b99a]"
        />
        <label htmlFor="privacy" className="text-xs font-light text-[#2c2c2c]/50 leading-relaxed">
          Acconsento al trattamento dei dati personali secondo la{" "}
          <a href="/privacy" className="underline hover:text-[#c9b99a] transition-colors">
            Privacy Policy
          </a>
          .
        </label>
      </div>

      {stato === "error" && (
        <p className="text-sm font-light text-red-500">
          Si è verificato un errore. Riprova o contattaci direttamente per telefono.
        </p>
      )}

      <button
        type="submit"
        disabled={stato === "loading"}
        className="self-start px-10 py-4 bg-[#2c2c2c] text-white text-xs tracking-[0.3em] uppercase font-light hover:bg-[#c9b99a] transition-colors duration-300 disabled:opacity-50"
      >
        {stato === "loading" ? "Invio in corso..." : "Invia richiesta"}
      </button>
    </form>
  )
}
