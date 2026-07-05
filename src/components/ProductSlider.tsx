import 'blaze-slider/dist/blaze.css'
import { useBlazeSlider } from '../hooks/useBlazeSlider'
import ProductCard from './ProductCard'
import type { Product } from '../types/product'

type ProductSliderProps = {
  products: Product[]
}

// Ürünleri blaze-slider carousel'i olarak gösterir.
// blaze-slider'ın istediği DOM yapısı: blaze-slider > blaze-container > blaze-track-container > blaze-track
function ProductSlider({ products }: ProductSliderProps) {
  // Kaç ürün gösterileceğini ekran genişliğine göre ayarlıyoruz (responsive slider).
  const { sliderElRef } = useBlazeSlider({
    all: { slidesToShow: 4, slideGap: '24px' },
    '(max-width: 1024px)': { slidesToShow: 3, slideGap: '16px' },
    '(max-width: 768px)': { slidesToShow: 2, slideGap: '12px' },
    '(max-width: 500px)': { slidesToShow: 1 },
  })

  return (
    <div className="blaze-slider" ref={sliderElRef}>
      <div className="blaze-container">
        <div className="blaze-track-container">
          <div className="blaze-track">
            {products.map((product) => (
              <div key={product.id}>
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>

        {/* İleri/geri butonları — blaze-prev / blaze-next class'ları slider'ı kontrol eder */}
        <div className="mt-6 flex justify-center gap-3">
          <button
            className="blaze-prev flex h-10 w-10 items-center justify-center rounded-full border border-gray-300 text-lg hover:border-brand-dark"
            aria-label="Önceki"
          >
            ‹
          </button>
          <button
            className="blaze-next flex h-10 w-10 items-center justify-center rounded-full border border-gray-300 text-lg hover:border-brand-dark"
            aria-label="Sonraki"
          >
            ›
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductSlider
