import type { Metadata } from "next"
import { Cormorant_Garamond, Jost } from "next/font/google"
import "./globals.css"
import Navbar from "@/components/sections/Navbar"
import Footer from "@/components/sections/Footer"

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-cormorant",
  display: "swap",
})

const jost = Jost({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-jost",
  display: "swap",
})

const hotelSchema = {
  "@context": "https://schema.org",
  "@type": "BedAndBreakfast",
  name: "Villa Matilda",
  description:
    "Boutique B&B nel cuore di Ischia Porto. Cinque suite di design, colazione con prodotti locali, ospitalità autentica.",
  url: "https://www.villamatilda.it",
  telephone: "+393398633857",
  email: "info@villamatilda.it",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Via delle Ginestre, 10",
    addressLocality: "Ischia",
    postalCode: "80077",
    addressRegion: "NA",
    addressCountry: "IT",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 40.7327,
    longitude: 13.9468,
  },
  checkinTime: "11:30",
  checkoutTime: "10:00",
  numberOfRooms: 5,
  priceRange: "€€",
  amenityFeature: [
    { "@type": "LocationFeatureSpecification", name: "Wi-Fi gratuito", value: true },
    { "@type": "LocationFeatureSpecification", name: "Colazione inclusa", value: true },
    { "@type": "LocationFeatureSpecification", name: "Aria condizionata", value: true },
    { "@type": "LocationFeatureSpecification", name: "Parcheggio gratuito nelle vicinanze", value: true },
  ],
  sameAs: [
    "https://www.instagram.com/villamatildaischia/",
    "https://www.facebook.com/Villa-Matilda-Ischia-307339023273158",
    "https://www.tripadvisor.it/Hotel_Review-g580214-d17613292-Reviews-Villa_Matilda_luxury_B_B",
  ],
}

export const metadata: Metadata = {
  title: "Villa Matilda — Boutique B&B Ischia Porto",
  description:
    "Cinque suite di design nel cuore di Ischia Porto. Colazione con prodotti locali, ospitalità autentica, a pochi passi dal mare e dal centro storico.",
  keywords: ["b&b lusso ischia", "boutique hotel ischia porto", "villa matilda ischia"],
  openGraph: {
    title: "Villa Matilda — Boutique B&B Ischia Porto",
    description: "Cinque suite di design nel cuore di Ischia Porto.",
    locale: "it_IT",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="it" className={`${cormorant.variable} ${jost.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(hotelSchema) }}
        />
      </head>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
