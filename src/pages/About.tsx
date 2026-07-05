import { useState } from 'react'

const certificates = [
  '/img/certificates/cert1.png',
  '/img/certificates/cert2.png',
  '/img/certificates/cert3.png',
  '/img/certificates/cert4.png',
  '/img/certificates/cert5.png',
  '/img/certificates/cert6.png',
]

type Review = {
  name: string
  title: string
  text: string
  product: string
  stars: number
}

const reviews: Review[] = [
  { name: 'Mustafa Ü.', title: 'L carnitine', text: 'Gayet şeffaf ve güzel kargoyla geldi çok memnun kaldım', product: 'L-CARNITINE', stars: 5 },
  { name: 'Erol Ş.', title: 'Muhteşem tad', text: 'Tadı çok iyi. Faydasını da gördüm', product: 'CREATINE LIMITED EDITION', stars: 5 },
  { name: 'Erol Ş.', title: 'Muhteşem', text: 'Vitaminlerden çok memnunum tekrar sipariş vereceğim', product: 'GÜNLÜK VİTAMİN PAKETİ', stars: 5 },
  { name: 'BAHADIR Y.', title: 'İşe yarar', text: 'Antreman öncesi isteksizliği yorgunluğu gideriyor ve sağlam bir antreman yapmanıza katkı sağlıyor. Muhteşem terleme.', product: 'PRE-WORKOUT SUPREME', stars: 4 },
  { name: 'Yusuf A.', title: 'Süper', text: 'Harika', product: 'WHEY PROTEIN LANSMAN', stars: 5 },
  { name: 'Umut E.', title: 'Harika', text: 'Harika', product: 'INTRA WORKOUT', stars: 5 },
  { name: 'Umut E.', title: 'Harika', text: 'Öneririm', product: 'COENZYME Q10', stars: 5 },
  { name: 'Muhammet I.', title: 'Kalite', text: 'Süper', product: 'PRE-WORKOUT SUPREME LANSMAN', stars: 5 },
  { name: 'Serhat A.', title: 'süper', text: 'dehşet', product: 'PRE-WORKOUT SUPREME LANSMAN', stars: 5 },
  { name: 'Ertuğrul I.', title: 'Pump olarak gerçekten başarılı', text: 'tadı limonlu şekere benziyor, baymaz. Etki olarak güzel pump veriyor.', product: 'PRE-WORKOUT SUPREME', stars: 5 },
]

const PAGE_SIZE = 5

function About() {
  const [page, setPage] = useState(1)
  const pageCount = Math.ceil(reviews.length / PAGE_SIZE)
  const shown = reviews.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  return (
    <div className="mx-auto max-w-[1000px] px-4 py-10">
      {/* TANITIM */}
      <h1 className="text-2xl font-bold text-ink">
        Sağlıklı ve Fit Yaşamayı Zevkli ve Kolay Hale Getirmek İçin Varız
      </h1>
      <div className="mt-4 space-y-4 text-sm leading-relaxed text-gray-600">
        <p>
          2016 yılından beri sporcu gıdaları, takviye edici gıdalar ve
          fonksiyonel gıdaları üreten bir firma olarak; müşterilerimize en
          kaliteli, lezzetli, tüketilmesi kolay ürünleri sunuyoruz.
        </p>
        <p>
          Müşteri memnuniyeti ve sağlığı her zaman önceliğimiz olmuştur.
          Ürünlerimizde, yüksek kalite standartlarına bağlı olarak, sporcuların
          ve sağlıklı yaşam tutkunlarının ihtiyaçlarına yönelik besleyici
          çözümler sunuyoruz. Ürün yelpazemizdeki protein tozları, aminoasitler,
          vitamin ve mineral takviyeleri ile spor performansınızı desteklemek
          için ideal besin değerlerini sunuyoruz.
        </p>
        <p>
          Sizin için sadece en iyisinin yeterli olduğunu biliyoruz. Bu nedenle,
          inovasyon, kalite, sağlık ve güvenlik ilkelerimizi korurken, sürekli
          olarak ürünlerimizi geliştirmeye ve yenilikçi beslenme çözümleri
          sunmaya devam ediyoruz.
        </p>
        <p>
          Sporcu gıdaları konusunda lider bir marka olarak, sizin sağlığınıza ve
          performansınıza değer veriyoruz. Sağlıklı ve aktif bir yaşam için biz
          her zaman yanınızdayız.
        </p>
      </div>

      {/* MUTLU MÜŞTERİ */}
      <h2 className="mt-10 text-2xl font-bold text-ink">
        1.000.000+ den Fazla Mutlu Müşteri
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-gray-600">
        Sanatçılardan profesyonel sporculara, doktordan öğrencilere hayatın her
        alanında sağlıklı yaşamı ve beslenmeyi hedefleyen 1.000.000'den fazla
        kişiye ulaştık.
      </p>

      {/* SERTİFİKALAR */}
      <h2 className="mt-10 text-2xl font-bold text-ink">Sertifikalarımız</h2>
      <div className="mt-4 flex flex-wrap items-center gap-4">
        {certificates.map((src, i) => (
          <img
            key={i}
            src={src}
            alt="Sertifika"
            className="h-20 w-20 object-contain"
          />
        ))}
      </div>

      {/* YORUMLAR */}
      <div className="mt-12 border-t border-gray-200 pt-8">
        <div className="flex items-center gap-3">
          <span className="text-brand">★★★★★</span>
          <span className="text-sm font-semibold">196900 Yorum</span>
        </div>
        <button className="mt-4 rounded-full bg-blue-600 px-6 py-2 text-sm font-medium text-white">
          Ürün İncelemeleri
        </button>

        {/* Yorum kartları */}
        <div className="mt-6 space-y-4">
          {shown.map((r, i) => (
            <div key={i} className="rounded-lg bg-gray-50 p-6">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="text-brand">{'★'.repeat(r.stars)}<span className="text-gray-300">{'★'.repeat(5 - r.stars)}</span></span>
                    <span className="font-semibold text-ink">{r.name}</span>
                    <span className="rounded bg-emerald-100 px-2 py-0.5 text-[10px] font-medium text-emerald-700">
                      DOĞRULANMIŞ MÜŞTERİ
                    </span>
                  </div>
                  <h4 className="mt-3 font-bold text-ink">{r.title}</h4>
                  <p className="mt-1 text-sm text-gray-600">{r.text}</p>
                  <p className="mt-3 text-xs text-gray-400">
                    HAKKINDA {r.product}
                  </p>
                </div>
                <span className="shrink-0 text-xs text-gray-400">06/05/24</span>
              </div>
            </div>
          ))}
        </div>

        {/* Sayfalama */}
        <div className="mt-8 flex justify-center gap-2">
          {Array.from({ length: pageCount }, (_, i) => i + 1).map((p) => (
            <button
              key={p}
              onClick={() => setPage(p)}
              className={
                'flex h-9 w-9 items-center justify-center rounded text-sm ' +
                (p === page
                  ? 'bg-brand-dark text-white'
                  : 'text-ink hover:bg-gray-100')
              }
            >
              {p}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

export default About
