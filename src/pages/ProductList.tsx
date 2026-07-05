import { useLoaderData, Link } from 'react-router-dom'
import ProductCard from '../components/ProductCard'
import type { PagedProducts } from '../api/products'

function ProductList() {
  // Loader'dan gelen sayfalı veri (ürünler + toplam + sayfa bilgisi)
  const { items, total, page, pageCount } = useLoaderData() as PagedProducts

  // 1..pageCount arası sayfa numaralarını dizi olarak üretiyoruz
  const pages = Array.from({ length: pageCount }, (_, i) => i + 1)

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-10">
      <h1 className="mb-8 text-center text-2xl font-bold text-ink">
        Tüm Ürünler
      </h1>

      {/* Ürün grid'i */}
      <div className="grid grid-cols-2 justify-items-center gap-6 sm:grid-cols-3 lg:grid-cols-4">
        {items.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {/* Toplam ürün sayısı (tasarımdaki gibi) */}
      <p className="mt-8 text-center text-sm text-muted">
        Toplam {total} ürün görüntüleniyor
      </p>

      {/* SAYFALAMA: her numara ?page=N adresine giden bir link.
          Link'e tıklanınca loader tekrar çalışır ve o sayfanın verisi gelir. */}
      <div className="mt-6 flex justify-center gap-2">
        {pages.map((p) => (
          <Link
            key={p}
            to={`/urunler?page=${p}`}
            className={
              'flex h-10 w-10 items-center justify-center rounded border text-sm font-semibold transition-colors ' +
              (p === page
                ? 'border-brand-dark bg-brand-dark text-white'
                : 'border-gray-300 text-ink hover:border-brand-dark')
            }
          >
            {p}
          </Link>
        ))}
      </div>
    </div>
  )
}

export default ProductList
