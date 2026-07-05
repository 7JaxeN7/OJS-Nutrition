import { useState } from 'react'
import { useLoaderData } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import type { Product } from '../types/product'

// Kategori açıklaması (uzun metin). "Daha fazla göster" ile açılıp kapanır.
const shortText =
  'Vücudun tüm fonksiyonlarını sağlıklı bir şekilde yerine getirmesini sağlayan temel yapı taşlarından biri proteindir. Protein kısaca, bir veya daha fazla amino asit artık...'
const fullText =
  'Vücudun tüm fonksiyonlarını sağlıklı bir şekilde yerine getirmesini sağlayan temel yapı taşlarından biri proteindir. Protein kısaca, bir veya daha fazla amino asit artığından oluşan büyük bir moleküldür. Kaslarımızın, cildimizin, saçımızın ve daha birçok dokunun temel yapı taşıdır. Yeterli protein almak; kas gelişimi, toparlanma ve genel sağlık için kritik öneme sahiptir. OJS Nutrition protein ürünleri, laboratuvar testli ve yüksek biyoyararlanımlı formülleriyle hedeflerine ulaşmana yardımcı olur.'

function ProteinList() {
  const { products } = useLoaderData() as { products: Product[] }
  const [expanded, setExpanded] = useState(false)

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-10">
      {/* Başlık */}
      <h1 className="mb-10 text-center text-3xl font-extrabold text-ink">
        PROTEİN
      </h1>

      {/* 4'lü ürün grid'i */}
      <div className="grid grid-cols-2 justify-items-center gap-6 sm:grid-cols-3 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {/* Toplam ürün sayısı */}
      <p className="mt-12 text-center text-sm text-muted">
        Toplam {products.length} ürün görüntüleniyor
      </p>

      {/* Kategori açıklaması + Daha fazla göster */}
      <div className="mt-10 border-t border-gray-100 pt-8">
        <p className="text-sm leading-relaxed text-gray-600">
          {expanded ? fullText : shortText}
        </p>
        <button
          onClick={() => setExpanded((e) => !e)}
          className="mt-3 text-sm font-medium text-emerald-600 hover:underline"
        >
          {expanded ? 'Daha az göster' : 'Daha fazla göster'}
        </button>
      </div>
    </div>
  )
}

export default ProteinList
