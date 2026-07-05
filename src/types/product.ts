// Ürün tipleri — gerçek API'nin döndürdüğü yapıya göre.

// Bir varyantın boyutu (obje): gram + adet + servis sayısı.
// useProductVariants hook'u boyutları bu üç alana göre karşılaştırıyor.
export type ProductVariantSize = {
  gram: number
  pieces: number
  total_services: number
}

// Bir ürünün varyantı: aroma + boyut kombinasyonu. Her varyantın kendi fiyatı
// ve fotoğrafı var. Aroma/boyut seçimi bu diziden üretilir.
export type ProductVariant = {
  id: string
  aroma: string
  size: ProductVariantSize
  price: number
  discountedPrice?: number
  photo: string
  isAvailable: boolean
}

export type Product = {
  id: string
  slug: string // API ürünleri slug ile tanımlıyor (örn: "whey-protein")
  name: string
  description: string // API: short_explanation
  image: string // tam URL'ye çevrilmiş görsel
  reviewCount: number // API: comment_count
  rating: number // API: average_star
  price: number // API: price_info.total_price
  discountedPrice?: number // API: price_info.discounted_price
  discountPercentage?: number // API: price_info.discount_percentage

  // --- Sadece ÜRÜN DETAY sayfasında kullanılan alanlar ---
  tags?: string[]
  features?: string // API: explanation.features
  usage?: string // API: explanation.usage
  longDescription?: string // API: explanation.description
  nutrition?: { label: string; value: string }[] // besin değerleri tablosu
  variants?: ProductVariant[]
}
