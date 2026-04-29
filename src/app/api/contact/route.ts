import { NextRequest, NextResponse } from "next/server"
import { BrevoClient } from "@getbrevo/brevo"

const brevo = new BrevoClient({ apiKey: process.env.BREVO_API_KEY ?? "" })

export async function POST(req: NextRequest) {
  const body = await req.json()
  const { nome, email, telefono, arrivo, partenza, adulti, bambini, suite, messaggio } = body

  if (!nome || !email) {
    return NextResponse.json({ error: "Campi obbligatori mancanti" }, { status: 400 })
  }

  const righe = [
    `<b>Nome:</b> ${nome}`,
    `<b>Email:</b> ${email}`,
    telefono ? `<b>Telefono:</b> ${telefono}` : null,
    arrivo ? `<b>Arrivo:</b> ${arrivo}` : null,
    partenza ? `<b>Partenza:</b> ${partenza}` : null,
    `<b>Adulti:</b> ${adulti} · <b>Bambini:</b> ${bambini}`,
    suite ? `<b>Suite richiesta:</b> ${suite}` : null,
    messaggio ? `<b>Messaggio:</b><br/>${messaggio}` : null,
  ]
    .filter(Boolean)
    .join("<br/>")

  const htmlStruttura = `
    <div style="font-family:Georgia,serif;max-width:600px;margin:0 auto;color:#2c2c2c;">
      <div style="background:#2c2c2c;padding:32px;text-align:center;">
        <p style="color:#c9b99a;font-size:11px;letter-spacing:4px;text-transform:uppercase;margin:0;">Nuova richiesta di prenotazione</p>
        <h1 style="color:white;font-weight:300;font-size:28px;margin:8px 0 0;">Villa Matilda</h1>
      </div>
      <div style="padding:40px;background:#faf8f5;">
        <p style="line-height:1.8;font-size:14px;">${righe}</p>
      </div>
      <div style="padding:24px;text-align:center;background:#f0ebe3;">
        <p style="font-size:11px;color:#999;margin:0;">Villa Matilda · Via delle Ginestre, 10 · Ischia Porto</p>
      </div>
    </div>
  `

  const htmlOspite = `
    <div style="font-family:Georgia,serif;max-width:600px;margin:0 auto;color:#2c2c2c;">
      <div style="background:#2c2c2c;padding:32px;text-align:center;">
        <p style="color:#c9b99a;font-size:11px;letter-spacing:4px;text-transform:uppercase;margin:0;">Boutique B&amp;B · Ischia Porto</p>
        <h1 style="color:white;font-weight:300;font-size:28px;margin:8px 0 0;">Villa Matilda</h1>
      </div>
      <div style="padding:40px;background:#faf8f5;">
        <p style="font-size:16px;font-weight:300;">Gentile ${nome},</p>
        <p style="font-size:14px;line-height:1.8;font-weight:300;">
          abbiamo ricevuto la tua richiesta e ti risponderemo entro 24 ore.<br/>
          Per urgenze puoi contattarci direttamente:
        </p>
        <p style="margin:24px 0;">
          <a href="tel:+393398633857" style="color:#c9b99a;text-decoration:none;font-size:14px;">+39 339 863 3857</a><br/>
          <a href="mailto:info@villamatilda.it" style="color:#c9b99a;text-decoration:none;font-size:14px;">info@villamatilda.it</a>
        </p>
        <p style="font-size:14px;font-weight:300;color:#999;">
          A presto,<br/><em>Lo staff di Villa Matilda</em>
        </p>
      </div>
      <div style="padding:24px;text-align:center;background:#f0ebe3;">
        <p style="font-size:11px;color:#999;margin:0;">Via delle Ginestre, 10 · 80077 Ischia (NA)</p>
      </div>
    </div>
  `

  try {
    await Promise.all([
      brevo.transactionalEmails.sendTransacEmail({
        subject: `Nuova richiesta da ${nome} — Villa Matilda`,
        htmlContent: htmlStruttura,
        sender: { name: "Villa Matilda Sito", email: "info@villamatilda.it" },
        to: [{ email: "info@villamatilda.it", name: "Villa Matilda" }],
        replyTo: { email, name: nome },
      }),
      brevo.transactionalEmails.sendTransacEmail({
        subject: "Villa Matilda — Abbiamo ricevuto la tua richiesta",
        htmlContent: htmlOspite,
        sender: { name: "Villa Matilda", email: "info@villamatilda.it" },
        to: [{ email, name: nome }],
      }),
    ])
    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error("Brevo error:", err)
    return NextResponse.json({ error: "Errore invio email" }, { status: 500 })
  }
}
