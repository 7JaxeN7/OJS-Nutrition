import { useState } from 'react'
import { useLoaderData } from 'react-router-dom'
import type { Product, ProductVariantSize } from '../types/product'
import { useProductVariants } from '../hooks/useProductVariants'
import { useCart } from '../context/CartContext'

// Aroma adına göre küçük renk kutucuğu (tasarımdaki gibi).
const aromaColors: Record<string, string> = {
  Bisküvi: '#c9a76a',
  Çikolata: '#5a3a22',
  Muz: '#f5d547',
  'Salted Caramel': '#c68a3e',
  'Choco Nut': '#7a5230',
  'Hindistan Cevizi': '#e8e0d0',
  'Raspberry Cheesecake': '#d94f6a',
  Çilek: '#e34a6f',
  Vanilya: '#f3e5c0',
}

// Boyut etiketi: gram + kaç servis (tasarımdaki gibi iki satır).
function sizeLabel(size: ProductVariantSize) {
  const gramText =
    size.pieces > 1 ? `${size.gram}g x ${size.pieces} Adet` : `${size.gram}g`
  return { gramText, servis: `${size.total_services} servis` }
}

function ProductDetail() {
  const { product } = useLoaderData() as { product: Product }
  const variants = product.variants ?? []

  const {
    selectedVariant,
    productAromas,
    productSizes,
    isSelectedAroma,
    selectAroma,
    isSelectedSize,
    selectSize,
  } = useProductVariants(variants)

  // Adet seçici için state
  const [quantity, setQuantity] = useState(1)

  // Sepete ekleme
  const { addItem, openCart } = useCart()
  function handleAddToCart() {
    if (!selectedVariant) return
    addItem({
      id: selectedVariant.id,
      name: product.name,
      aroma: selectedVariant.aroma,
      size: `${selectedVariant.size.gram}g`,
      price: selectedVariant.discountedPrice ?? selectedVariant.price,
      quantity,
      image: selectedVariant.photo,
    })
    openCart() // ekledikten sonra paneli aç
  }

  const price = selectedVariant?.price ?? product.price
  const discountedPrice = selectedVariant?.discountedPrice
  const image = selectedVariant?.photo ?? product.image
  const hasDiscount = discountedPrice != null
  const activePrice = discountedPrice ?? price
  const servings = selectedVariant?.size.total_services
  const fullStars = Math.round(product.rating)

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-10">
      {/* ÜST KISIM: solda görsel, sağda bilgiler */}
      <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
        <div className="flex items-center justify-center rounded-lg bg-gray-50 p-8">
          <img
            src={image}
            alt={product.name}
            className="h-80 w-80 object-contain"
          />
        </div>

        <div>
          <h1 className="text-2xl font-bold text-ink">{product.name}</h1>
          <p className="mt-1 text-muted">{product.description}</p>

          {/* Yıldız + yorum */}
          <div className="mt-3 flex items-center gap-2">
            <span className="text-lg text-brand">{'★'.repeat(fullStars)}</span>
            <span className="text-lg text-gray-300">
              {'★'.repeat(5 - fullStars)}
            </span>
            <span className="text-sm text-muted">
              {product.reviewCount.toLocaleString('tr-TR')} Yorum
            </span>
          </div>

          {/* Etiketler */}
          {product.tags && product.tags.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {product.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded border border-gray-200 px-3 py-1 text-xs font-medium text-gray-600"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          {/* AROMA SEÇİMİ — renk kutucuklu */}
          {productAromas.length > 0 && (
            <div className="mt-6">
              <p className="mb-2 text-sm font-semibold text-ink">AROMA:</p>
              <div className="flex flex-wrap gap-2">
                {productAromas.map((aroma) => (
                  <button
                    key={aroma}
                    onClick={() => selectAroma(aroma)}
                    className={
                      'flex items-center gap-2 rounded border px-3 py-2 text-sm transition-colors ' +
                      (isSelectedAroma(aroma)
                        ? 'border-brand-dark'
                        : 'border-gray-300 hover:border-gray-400')
                    }
                  >
                    <span
                      className="h-4 w-4 rounded-sm border border-gray-300"
                      style={{ backgroundColor: aromaColors[aroma] ?? '#ccc' }}
                    />
                    {aroma}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* BOYUT SEÇİMİ — gram + servis */}
          {productSizes.length > 0 && (
            <div className="mt-6">
              <p className="mb-2 text-sm font-semibold text-ink">BOYUT:</p>
              <div className="flex flex-wrap gap-2">
                {productSizes.map((size) => {
                  const { gramText, servis } = sizeLabel(size)
                  return (
                    <button
                      key={`${size.gram}-${size.pieces}-${size.total_services}`}
                      onClick={() => selectSize(size)}
                      className={
                        'rounded border px-4 py-2 text-center text-sm transition-colors ' +
                        (isSelectedSize(size)
                          ? 'border-brand-dark bg-brand-dark text-white'
                          : 'border-gray-300 text-ink hover:border-gray-400')
                      }
                    >
                      <span className="block font-semibold">{gramText}</span>
                      <span className="block text-xs opacity-70">{servis}</span>
                    </button>
                  )
                })}
              </div>
            </div>
          )}

          {/* Fiyat */}
          <div className="mt-6 flex items-baseline gap-3">
            <span className="text-3xl font-bold text-ink">{activePrice} TL</span>
            {hasDiscount && (
              <span className="text-lg text-red-500 line-through">
                {price} TL
              </span>
            )}
            {servings ? (
              <span className="text-sm text-muted">
                {(activePrice / servings).toFixed(2)} TL / Servis
              </span>
            ) : null}
          </div>

          {/* Adet seçici + Sepete ekle */}
          <div className="mt-6 flex gap-3">
            <div className="flex items-center rounded border border-gray-300">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="px-4 py-3 text-lg"
                aria-label="Azalt"
              >
                −
              </button>
              <span className="w-10 text-center">{quantity}</span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="px-4 py-3 text-lg"
                aria-label="Artır"
              >
                +
              </button>
            </div>
            <button
              onClick={handleAddToCart}
              className="flex-1 rounded bg-brand-dark py-3 font-bold text-white transition-opacity hover:opacity-90"
            >
              SEPETE EKLE
            </button>
          </div>
        </div>
      </div>

      {/* ALT KISIM: accordion'lar (açılır-kapanır) */}
      <div className="mt-12 max-w-3xl">
        {product.features && (
          <details className="border-b border-gray-200 py-4" open>
            <summary className="cursor-pointer text-lg font-bold text-ink">
              Özellikler
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-gray-600">
              {product.features}
            </p>
          </details>
        )}

        {product.nutrition && product.nutrition.length > 0 && (
          <details className="border-b border-gray-200 py-4">
            <summary className="cursor-pointer text-lg font-bold text-ink">
              Besin İçeriği
            </summary>
            <table className="mt-3 w-full text-sm">
              <tbody>
                {product.nutrition.map((row) => (
                  <tr key={row.label} className="border-b border-gray-100">
                    <td className="py-2 text-gray-600">{row.label}</td>
                    <td className="py-2 text-right font-medium text-ink">
                      {row.value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </details>
        )}

        {product.usage && (
          <details className="border-b border-gray-200 py-4">
            <summary className="cursor-pointer text-lg font-bold text-ink">
              Kullanım Şekli
            </summary>
            <p className="mt-3 whitespace-pre-line text-sm leading-relaxed text-gray-600">
              {product.usage}
            </p>
          </details>
        )}
      </div>
    </div>
  )
}

export default ProductDetail
