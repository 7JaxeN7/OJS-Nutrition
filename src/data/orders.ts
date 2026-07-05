// Sipariş verisi (mock) — tasarımdaki Siparişlerim ve Sipariş Detayları için.
export type OrderItem = {
  name: string
  quantity: number
  price: number
  size: string
  image: string
}

export type Order = {
  id: string // sipariş numarası
  status: string // "Teslim Edildi"
  title: string // liste başlığı
  date: string // "14 Aralık 2022"
  image: string // liste küçük görseli
  items: OrderItem[]
  address: { name: string; lines: string[] }
  payment: { method: string; total: number; cardLast4: string }
  summary: {
    subtotal: number
    shipping: number
    tax: number
    discount: number
    total: number
  }
  tracking: { carrier: string; number: string }
}

const P = '/img/products'
const addr = {
  name: 'Uğur İLTER',
  lines: [
    'Barbaros, Nidakule Ataşehir Batı,',
    'Begonya Sk. No: 1/2, 34746',
    'Ataşehir/İstanbul',
  ],
}

export const orders: Order[] = [
  {
    id: '427795',
    status: 'Teslim Edildi',
    title: 'DEEP SLEEP',
    date: '31 Mart 2023',
    image: `${P}/whey.png`,
    items: [
      { name: 'DEEP SLEEP', quantity: 1, price: 399, size: '1 KUTU', image: `${P}/whey.png` },
    ],
    address: addr,
    payment: { method: 'Kredi Kartı', total: 399, cardLast4: '61' },
    summary: { subtotal: 399, shipping: 0, tax: 4, discount: 0, total: 399 },
    tracking: { carrier: 'hepsiJet', number: 'HJ2192904051' },
  },
  {
    id: '290405',
    status: 'Teslim Edildi',
    title: 'MELATONIN - GÜNLÜK VİTAMİN PAKETİ - BROMELAIN',
    date: '14 Aralık 2022',
    image: `${P}/betaine.png`,
    items: [
      { name: 'MELATONIN', quantity: 2, price: 62, size: '1 KUTU', image: `${P}/betaine.png` },
      { name: 'GÜNLÜK VİTAMİN PAKETİ', quantity: 1, price: 449, size: '1 Paket x 2 Adet', image: `${P}/whey.png` },
      { name: 'BROMELAIN', quantity: 1, price: 197, size: '1 KUTU x 2 Adet', image: `${P}/creatine.png` },
    ],
    address: addr,
    payment: { method: 'Kredi Kartı', total: 770, cardLast4: '61' },
    summary: { subtotal: 856, shipping: 0, tax: 8, discount: 86, total: 770 },
    tracking: { carrier: 'hepsiJet', number: 'HJ2192904051' },
  },
  {
    id: '255564',
    status: 'Teslim Edildi',
    title: 'GAMER HACK - DETOX PAKETİ',
    date: '19 Kasım 2022',
    image: `${P}/bcaa.png`,
    items: [
      { name: 'GAMER HACK', quantity: 1, price: 349, size: '1 KUTU', image: `${P}/bcaa.png` },
      { name: 'DETOX PAKETİ', quantity: 1, price: 299, size: '1 Paket', image: `${P}/broccoli.png` },
    ],
    address: addr,
    payment: { method: 'Kredi Kartı', total: 648, cardLast4: '61' },
    summary: { subtotal: 648, shipping: 0, tax: 6, discount: 0, total: 648 },
    tracking: { carrier: 'hepsiJet', number: 'HJ2192904052' },
  },
  {
    id: '190462',
    status: 'Teslim Edildi',
    title: 'CREAM OF RICE',
    date: '1 Ekim 2022',
    image: `${P}/broccoli.png`,
    items: [
      { name: 'CREAM OF RICE', quantity: 1, price: 239, size: '1 KUTU', image: `${P}/broccoli.png` },
    ],
    address: addr,
    payment: { method: 'Kredi Kartı', total: 239, cardLast4: '61' },
    summary: { subtotal: 239, shipping: 0, tax: 2, discount: 0, total: 239 },
    tracking: { carrier: 'hepsiJet', number: 'HJ2192904053' },
  },
]

export const getOrder = (id: string) => orders.find((o) => o.id === id)
