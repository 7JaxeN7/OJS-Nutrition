import { useLoaderData, Link } from 'react-router-dom'
import ProductSlider from '../components/ProductSlider'
import CategoryGrid from '../components/home/CategoryGrid'
import Reviews from '../components/home/Reviews'
import type { Product } from '../types/product'

function Home() {
  const { bestSellers } = useLoaderData() as { bestSellers: Product[] }

  return (
    <>
      {/* HERO BANNER (tam genişlik) */}
      <section>
        <img
          src="/img/banner.jpg"
          alt="OJS Nutrition"
          className="w-full object-cover"
        />
      </section>

      {/* KATEGORİ KARTLARI */}
      <section className="mx-auto max-w-[1200px] px-4 py-10">
        <CategoryGrid />
      </section>

      {/* ÇOK SATANLAR (slider) */}
      <section className="mx-auto max-w-[1200px] px-4 pb-6">
        <h2 className="mb-6 text-center text-2xl font-bold text-ink">
          Çok Satanlar
        </h2>
        <ProductSlider products={bestSellers} />
        <div className="mt-8 text-center">
          <Link
            to="/urunler"
            className="inline-block rounded bg-brand-dark px-8 py-3 font-semibold text-white transition-opacity hover:opacity-90"
          >
            Tüm Ürünleri Gör
          </Link>
        </div>
      </section>

      {/* MARKA BANNER (tam genişlik) */}
      <section className="mt-6">
        <img
          src="/img/brand-banner.png"
          alt="OJS Nutrition"
          className="w-full object-cover"
        />
      </section>

      {/* MÜŞTERİ YORUMLARI */}
      <Reviews />

      {/* GARANTİ BÖLÜMÜ (koyu) */}
      <section className="bg-brand-dark text-white">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-8 px-4 py-14 md:grid-cols-2">
          <div>
            <p className="text-brand">
              ★★★★★{' '}
              <span className="text-sm text-gray-300">(140.000+)</span>
            </p>
            <h2 className="mt-4 text-2xl font-bold leading-snug">
              LABORATUVAR TESTLİ ÜRÜNLER
              <br />
              AYNI GÜN &amp; ÜCRETSİZ KARGO
              <br />
              MEMNUNİYET GARANTİSİ
            </h2>
          </div>
          <p className="self-center leading-relaxed text-gray-300">
            200.000'den fazla ürün yorumumuza dayanarak, ürünlerimizi
            seveceğinize eminiz. Eğer herhangi bir sebeple memnun kalmazsan,
            bizimle iletişime geçtiğinde çözüme kavuşturacağız.
          </p>
        </div>
      </section>
    </>
  )
}

export default Home
