// 2. ADIM: DİNAMİK ProductCard
// Artık veriler elle yazılmıyor; dışarıdan "prop" olarak geliyor.
// Aynı component ile SONSUZ farklı ürün gösterebiliriz.

import { Link } from 'react-router-dom'
import type { Product } from '../types/product'

// Bu component'in alacağı prop'lar: bir "product" nesnesi.
type ProductCardProps = {
  product: Product
}

function ProductCard({ product }: ProductCardProps) {
  // İndirim var mı? İndirim yüzdesi API'den gelirse onu, yoksa fiyattan hesaplarız.
  const hasDiscount = product.discountedPrice != null
  const discountPercent =
    product.discountPercentage ??
    (hasDiscount
      ? Math.round((1 - product.discountedPrice! / product.price) * 100)
      : 0)

  // Yıldızları puana göre oluşturuyoruz: dolu yıldız sayısı = yuvarlanmış puan.
  const fullStars = Math.round(product.rating)

  return (
    <Link
      to={`/urun/${product.slug}`}
      className="block w-full rounded-lg border border-gray-200 bg-white p-4 text-center transition-shadow hover:shadow-lg"
    >
      {/* Ürün görseli + indirim rozeti alanı */}
      <div className="relative mb-3">
        {/* İndirim rozeti sadece indirim VARSA gösterilir */}
        {hasDiscount && (
          <span className="absolute right-2 top-2 rounded bg-red-600 px-2 py-1 text-xs font-bold leading-tight text-white">
            %{discountPercent}
            <br />
            İNDİRİM
          </span>
        )}

        <img
          src={product.image}
          alt={product.name}
          className="mx-auto h-40 w-40 object-contain"
        />
      </div>

      {/* Ürün adı */}
      <h3 className="text-base font-bold uppercase text-gray-900">
        {product.name}
      </h3>

      {/* Kısa açıklama */}
      <p className="mt-1 text-xs uppercase text-gray-400">
        {product.description}
      </p>

      {/* Yıldızlar: 5 yıldız çiziyoruz, dolu olanlar sarı, boş olanlar gri */}
      <div className="mt-2 text-lg">
        {'★'.repeat(fullStars).split('').map((_, i) => (
          <span key={i} className="text-yellow-400">
            ★
          </span>
        ))}
        {'★'.repeat(5 - fullStars).split('').map((_, i) => (
          <span key={i} className="text-gray-300">
            ★
          </span>
        ))}
      </div>

      {/* Yorum sayısı — toLocaleString ile 10869 -> 10.869 gibi okunur hale gelir */}
      <p className="mt-1 text-xs text-gray-500">
        {product.reviewCount.toLocaleString('tr-TR')} Yorum
      </p>

      {/* Fiyat: indirim varsa hem indirimli fiyatı hem üstü çizili eski fiyatı göster */}
      <div className="mt-2 flex items-center justify-center gap-2">
        {hasDiscount ? (
          <>
            <span className="text-lg font-bold text-gray-900">
              {product.discountedPrice} TL
            </span>
            <span className="text-sm text-red-500 line-through">
              {product.price} TL
            </span>
          </>
        ) : (
          <span className="text-lg font-bold text-gray-900">
            {product.price} TL
          </span>
        )}
      </div>
    </Link>
  )
}

export default ProductCard
