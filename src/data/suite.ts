export type Suite = {
  slug: string
  nome: string
  sottotitolo: string
  descrizione: string
  ospiti: number
  mq: number
  vista: string
  dotazioni: string[]
  immagini: string[]
}

export const suite: Suite[] = [
  {
    slug: "camera-blu",
    nome: 'Camera Doppia "Blù"',
    sottotitolo: "Doppia con finestra",
    descrizione:
      "Camera doppia con finestra, ideale per 2 persone. Ambiente curato in ogni dettaglio con finiture di design.",
    ospiti: 2,
    mq: 0,
    vista: "Finestra",
    dotazioni: [
      "Letto matrimoniale",
      "Bagno privato con doccia",
      "Articoli da toeletta",
      "Insonorizzazione",
      "Aria condizionata",
      "Riscaldamento",
      "TV flat-screen",
      "Scrivania",
      "Wi-Fi gratuito",
    ],
    immagini: [
      "/camere/blu/01.jpg",
      "/camere/blu/02.jpg",
      "/camere/blu/03.jpg",
      "/camere/blu/04.jpg",
      "/camere/blu/05.jpg",
    ],
  },
  {
    slug: "camera-red",
    nome: 'Camera Doppia "Red"',
    sottotitolo: "Doppia con balcone",
    descrizione:
      "Camera doppia con balcone privato, ideale per 2 persone. Godi dell'aria aperta direttamente dalla tua camera.",
    ospiti: 2,
    mq: 0,
    vista: "Balcone",
    dotazioni: [
      "Letto matrimoniale",
      "Balcone privato",
      "Bagno privato con doccia",
      "Articoli da toeletta",
      "Insonorizzazione",
      "Aria condizionata",
      "Riscaldamento",
      "TV flat-screen",
      "Scrivania",
      "Wi-Fi gratuito",
    ],
    immagini: [
      "/camere/red/01.jpg",
      "/camere/red/02.jpg",
      "/camere/red/03.jpg",
      "/camere/red/04.jpg",
      "/camere/red/05.jpg",
      "/camere/red/06.jpg",
    ],
  },
  {
    slug: "camera-yellow",
    nome: 'Camera Doppia "Yellow"',
    sottotitolo: "Doppia con terrazzo",
    descrizione:
      "Camera doppia con terrazzo privato, per 2 persone con possibilità di letto aggiunto fino a 3. Ampio spazio esterno esclusivo.",
    ospiti: 3,
    mq: 0,
    vista: "Terrazzo",
    dotazioni: [
      "Letto matrimoniale",
      "Letto aggiunto disponibile",
      "Terrazzo privato",
      "Bagno privato con doccia",
      "Articoli da toeletta",
      "Insonorizzazione",
      "Aria condizionata",
      "Riscaldamento",
      "TV flat-screen",
      "Scrivania",
      "Wi-Fi gratuito",
    ],
    immagini: [
      "/camere/yellow/01.jpg",
      "/camere/yellow/02.jpg",
      "/camere/yellow/03.jpg",
      "/camere/yellow/04.jpg",
      "/camere/yellow/06.jpg",
      "/camere/yellow/07.jpg",
    ],
  },
  {
    slug: "camera-green",
    nome: 'Camera Quadrupla "Green"',
    sottotitolo: "Quadrupla con finestra",
    descrizione:
      "Due camere doppie comunicanti con finestra, ideale per 4 persone. Soluzione perfetta per gruppi e famiglie che desiderano spazi separati.",
    ospiti: 4,
    mq: 0,
    vista: "Finestra",
    dotazioni: [
      "2 letti matrimoniali",
      "Camere comunicanti",
      "Bagno privato con doccia",
      "Articoli da toeletta",
      "Insonorizzazione",
      "Aria condizionata",
      "Riscaldamento",
      "TV flat-screen",
      "Scrivania",
      "Wi-Fi gratuito",
    ],
    immagini: [
      "/camere/green/01.jpg",
      "/camere/green/02.jpg",
      "/camere/green/03.jpg",
      "/camere/green/08.jpg",
    ],
  },
  {
    slug: "camera-family",
    nome: "Family Room",
    sottotitolo: "Family con balcone",
    descrizione:
      "Camera familiare con balcone: una camera matrimoniale e una cameretta con letto a castello, per un massimo di 4 persone.",
    ospiti: 4,
    mq: 0,
    vista: "Balcone",
    dotazioni: [
      "Camera matrimoniale",
      "Cameretta con letto a castello",
      "Balcone privato",
      "Bagno privato con doccia",
      "Articoli da toeletta",
      "Insonorizzazione",
      "Aria condizionata",
      "Riscaldamento",
      "TV flat-screen",
      "Scrivania",
      "Wi-Fi gratuito",
    ],
    immagini: [
      "/camere/family/01.jpg",
      "/camere/family/02.jpg",
      "/camere/family/03.jpg",
      "/camere/family/04.jpg",
      "/camere/family/05.jpg",
      "/camere/family/06.jpg",
      "/camere/family/07.jpg",
    ],
  },
]
