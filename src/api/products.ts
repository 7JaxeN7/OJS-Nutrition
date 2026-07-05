import type { Product, ProductVariant } from '../types/product'

// ============================================================
// API KATMANI — Gerçek OJS Nutrition API'sine bağlanır.
// API erişilemezse (örn. ağ/CORS) otomatik olarak mock veriye düşer,
// böylece uygulama her durumda çalışır.
// ============================================================

const BASE_URL = 'https://fe1111.projects.academy.onlyjs.com/api/v1'
const ORIGIN = 'https://fe1111.projects.academy.onlyjs.com'
export const PAGE_SIZE = 12 // bir sayfada gösterilecek ürün sayısı (PDF)

// API şu an yanıt vermiyor (eski/kapalı academy endpoint'i). O yüzden mock veriyle
// çalışıyoruz — böylece uygulama hızlı ve her zaman çalışır.
// API tekrar çalışmaya başlarsa SADECE bunu false yap; başka hiçbir yeri değiştirme.
const USE_MOCK = true

// Görsel yolu "/media/..." şeklinde geliyor; başına domain ekliyoruz.
const mediaUrl = (src?: string | null) =>
  src
    ? src.startsWith('http')
      ? src
      : ORIGIN + src
    : 'https://placehold.co/300x300/f3f4f6/1f2937?text=OJS'

// --- API yanıtını bizim Product tipimize çeviren yardımcılar ---

// Liste/Best-seller öğesi -> Product (kart için gereken alanlar)
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapListItem(x: any): Product {
  return {
    id: String(x.id ?? x.slug ?? x.name),
    slug: x.slug ?? '',
    name: x.name,
    description: x.short_explanation ?? '',
    image: mediaUrl(x.photo_src),
    reviewCount: x.comment_count ?? 0,
    rating: x.average_star ?? 0,
    price: x.price_info?.total_price ?? 0,
    discountedPrice: x.price_info?.discounted_price ?? undefined,
    discountPercentage: x.price_info?.discount_percentage ?? undefined,
  }
}

// Detay yanıtı -> Product (tüm alanlar + varyantlar)
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function mapDetail(d: any): Product {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const variants: ProductVariant[] = (d.variants ?? []).map((v: any) => ({
    id: v.id,
    aroma: v.aroma,
    size: {
      gram: v.size?.gram ?? 0,
      pieces: v.size?.pieces ?? 1,
      total_services: v.size?.total_services ?? 0,
    },
    price: v.price?.total_price ?? 0,
    discountedPrice: v.price?.discounted_price ?? undefined,
    photo: mediaUrl(v.photo_src),
    isAvailable: v.is_available ?? true,
  }))

  const nutritionFacts =
    d.explanation?.nutritional_content?.nutrition_facts?.ingredients ?? []

  return {
    id: String(d.id),
    slug: d.slug,
    name: d.name,
    description: d.short_explanation ?? '',
    image: variants[0]?.photo ?? mediaUrl(d.photo_src),
    reviewCount: d.comment_count ?? 0,
    rating: d.average_star ?? 0,
    price: variants[0]?.price ?? 0,
    discountedPrice: variants[0]?.discountedPrice,
    // tags API'de virgüllü string veya dizi olabilir; ikisini de destekle
    tags: Array.isArray(d.tags)
      ? d.tags
      : typeof d.tags === 'string'
        ? d.tags.split(',').map((t: string) => t.trim())
        : [],
    features: d.explanation?.features,
    usage: d.explanation?.usage,
    longDescription: d.explanation?.description,
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    nutrition: nutritionFacts.map((n: any) => ({
      label: n.name,
      value: (n.amounts ?? []).join(', '),
    })),
    variants,
  }
}

// Ortak fetch yardımcısı: API { status, data } döndürüyor, biz data'yı alıyoruz.
// AbortController ile 8 sn timeout ekliyoruz; API erişilemezse uzun süre beklemeyip
// hızlıca hata verir (böylece mock fallback'e çabuk geçer).
async function apiGet(path: string) {
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 8000)
  try {
    const res = await fetch(`${BASE_URL}${path}`, { signal: controller.signal })
    if (!res.ok) throw new Error(`API hata: ${res.status}`)
    const json = await res.json()
    return json.data
  } finally {
    clearTimeout(timeout)
  }
}

// --- Dışa açılan fonksiyonlar (loader'lar bunları kullanır) ---

export async function getBestSellers(): Promise<Product[]> {
  if (USE_MOCK) return mockProducts().slice(0, 10)
  try {
    const data = await apiGet('/products/best-sellers')
    return (data ?? []).map(mapListItem)
  } catch (e) {
    console.warn('[getBestSellers] API erişilemedi, mock veri:', e)
    return mockProducts().slice(0, 10)
  }
}

export type PagedProducts = {
  items: Product[]
  total: number
  page: number
  pageCount: number
}

export async function getAllProducts(page = 1): Promise<PagedProducts> {
  // PDF FORMÜLÜ: kaçıncı sayfadaysak o kadar ürünü atla
  const offset = (page - 1) * PAGE_SIZE
  if (USE_MOCK) {
    const all = mockProducts()
    return {
      items: all.slice(offset, offset + PAGE_SIZE),
      total: all.length,
      page,
      pageCount: Math.ceil(all.length / PAGE_SIZE),
    }
  }
  try {
    const data = await apiGet(`/products?limit=${PAGE_SIZE}&offset=${offset}`)
    const total = data.count ?? 0
    return {
      items: (data.results ?? []).map(mapListItem),
      total,
      page,
      pageCount: Math.ceil(total / PAGE_SIZE),
    }
  } catch (e) {
    console.warn('[getAllProducts] API erişilemedi, mock veri:', e)
    const all = mockProducts()
    return {
      items: all.slice(offset, offset + PAGE_SIZE),
      total: all.length,
      page,
      pageCount: Math.ceil(all.length / PAGE_SIZE),
    }
  }
}

export async function getProductBySlug(
  slug: string,
): Promise<Product | undefined> {
  if (USE_MOCK) return mockDetail(slug)
  try {
    const data = await apiGet(`/products/${slug}`)
    return mapDetail(data)
  } catch (e) {
    console.warn('[getProductBySlug] API erişilemedi, mock veri:', e)
    return mockDetail(slug)
  }
}

// PROTEİN kategorisi ürünleri (tasarımdaki "PROTEİN" sayfası için).
// Gerçek API'de kategori slug'ı ile filtrelenirdi; şu an mock liste dönüyor.
export async function getProteinProducts(): Promise<Product[]> {
  return mockProteinProducts()
}

// ============================================================
// MOCK VERİ (fallback) — API erişilemediğinde kullanılır.
// ============================================================

// Gerçek ürün fotoğrafları (public/img/products) — Figma'dan gelen görseller.
const mockTemplates = [
  { name: 'WHEY PROTEIN', slug: 'whey-protein', desc: 'En Saf Whey', img: '/img/products/whey.png' },
  { name: 'CREATINE', slug: 'creatine', desc: 'En Popüler Sporcu Takviyesi', img: '/img/products/creatine.png' },
  { name: 'FITNESS PAKETİ', slug: 'fitness-paketi', desc: 'En Popüler Ürünler Bir Arada', img: '/img/products/betaine.png' },
  { name: 'PRE-WORKOUT', slug: 'pre-workout', desc: 'Antrenman Öncesi Takviyesi', img: '/img/products/bcaa.png' },
  { name: 'CREAM OF RICE', slug: 'cream-of-rice', desc: 'En Lezzetli Pirinç Kreması', img: '/img/products/broccoli.png' },
  { name: 'BCAA+', slug: 'bcaa-plus', desc: 'Amino Asit Desteği', img: '/img/products/bcaa.png' },
  { name: 'COLLAGEN', slug: 'collagen', desc: 'Cilt ve Eklem Sağlığı', img: '/img/products/creatine.png' },
  { name: 'OMEGA 3', slug: 'omega-3', desc: 'Kalp ve Beyin Sağlığı', img: '/img/products/betaine.png' },
]

function mockProducts(): Product[] {
  return Array.from({ length: 42 }, (_, i) => {
    const t = mockTemplates[i % mockTemplates.length]
    const price = 199 + (i % 10) * 60
    const hasDiscount = i % 3 === 0
    return {
      id: String(i + 1),
      slug: `${t.slug}-${i + 1}`,
      name: t.name,
      description: t.desc,
      image: t.img,
      reviewCount: 500 + i * 137,
      rating: 4 + (i % 2 ? 1 : 0),
      price,
      discountedPrice: hasDiscount ? Math.round(price * 0.75) : undefined,
      discountPercentage: hasDiscount ? 25 : undefined,
    }
  })
}

// Tasarımdaki PROTEİN sayfasının ürünleri (isim/açıklama/fiyat/görsel).
function mockProteinProducts(): Product[] {
  const P = '/img/products'
  const raw = [
    ['Whey Protein', 'whey-protein', 'En Çok Tercih Edilen Protein Takviyesi', `${P}/whey.png`, 10869, 549, undefined],
    ['Whey Isolate', 'whey-isolate', '%90 Proteinli En Saf Whey', `${P}/betaine.png`, 887, 749, undefined],
    ['Fitness Paketi', 'fitness-paketi', 'En Popüler Ürünler Bir Arada', `${P}/betaine.png`, 7650, 1126, 799],
    ['Pea Protein', 'pea-protein', 'En Popüler Vegan Protein Kaynağı', `${P}/bcaa.png`, 1778, 349, undefined],
    ['Micellar Casein', 'micellar-casein', 'Yavaş Sindirilen Protein Kaynağı', `${P}/broccoli.png`, 166, 599, undefined],
    ['Egg White Powder', 'egg-white-powder', 'Proteinin Altın Standartı', `${P}/creatine.png`, 339, 899, undefined],
    ['Milk Protein', 'milk-protein', '%80 Kazein, %20 Whey Proteini', `${P}/bcaa.png`, 205, 699, undefined],
    ['Soya Protein', 'soya-protein', 'Vegan Protein Kaynağı', `${P}/betaine.png`, 214, 449, undefined],
    ["Protein Bar 2'li Paket", 'protein-bar-2li', '%30 Protein, Şeker İlavesiz', `${P}/creatine.png`, 166, 90, 59],
    ['Mass Gainer Lansman', 'mass-gainer', 'Yüksek Kalorili Pratik Öğün', `${P}/betaine.png`, 339, 999, 699],
    ['Protein Bar', 'protein-bar', '%30 Protein, Şeker İlavesiz', `${P}/bcaa.png`, 508, 349, 249],
    ['Collagen Coffee', 'collagen-coffee', 'Kolajenli Kahve', `${P}/broccoli.png`, 377, 349, undefined],
  ] as const

  return raw.map(([name, slug, desc, img, reviews, price, discounted], i) => ({
    id: `p${i + 1}`,
    slug: slug as string,
    name: name as string,
    description: desc as string,
    image: img as string,
    reviewCount: reviews as number,
    rating: 5,
    price: price as number,
    discountedPrice: discounted as number | undefined,
  }))
}

function mockDetail(slug: string): Product {
  const base =
    mockProducts().find((p) => p.slug === slug) ?? mockProducts()[0]
  const aromas = ['Bisküvi', 'Çikolata', 'Muz', 'Çilek']
  const grams = [400, 800, 1600]
  const variants: ProductVariant[] = []
  aromas.forEach((aroma) =>
    grams.forEach((gram) =>
      variants.push({
        id: `${slug}-${aroma}-${gram}`,
        aroma,
        size: { gram, pieces: 1, total_services: gram / 25 },
        price: Math.round((base.price * gram) / 400),
        photo: base.image,
        isAvailable: true,
      }),
    ),
  )
  return {
    ...base,
    tags: ['VEJETARYEN', 'GLUTENSİZ'],
    features:
      'Yüksek proteinli beslenmek spordaki hedeflerine ulaşman için gereklidir. Mevcut kas kütlesini korumak için yüksek protein tüketmek gerekir.',
    usage:
      'Antrenman sonrası ve sabah, 1 ölçeği (25g) 200 ml su veya süt ile karıştırarak tüketebilirsiniz.',
    longDescription:
      'Biyoyararlılığı ve hızlı sindirimi sayesinde dünyada en popüler protein takviyesidir.',
    nutrition: [
      { label: 'Enerji', value: '94 kcal' },
      { label: 'Protein', value: '19 g' },
      { label: 'Karbonhidrat', value: '1.5 g' },
      { label: 'Şeker', value: '1.5 g' },
      { label: 'Yağ', value: '1.2 g' },
    ],
    variants,
  }
}
