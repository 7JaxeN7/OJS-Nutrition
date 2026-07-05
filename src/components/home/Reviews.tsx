// Müşteri yorumları bölümü (GERÇEK MÜŞTERİ YORUMLARI).
// Yorumlar şimdilik dummy; ileride API'den çekilebilir.
const reviews = Array.from({ length: 4 }, (_, i) => ({
  id: i,
  date: '03/05/24',
  title: 'Beğendim gayet güzeldi',
  text: 'Ürün gayet güzel ama ekşiliği bi süreden sonra bayabiliyor insanı teşekkürler.',
}))

function Reviews() {
  return (
    <section className="mx-auto max-w-[1200px] px-4 py-12">
      {/* Başlık + puan */}
      <div className="flex items-center justify-between border-b border-gray-200 pb-4">
        <h2 className="text-lg font-bold text-ink">GERÇEK MÜŞTERİ YORUMLARI</h2>
        <div className="flex items-center gap-3">
          <span className="text-brand">★★★★★</span>
          <span className="text-sm font-semibold underline">198453 Yorum</span>
          <div className="flex gap-1">
            <button className="flex h-7 w-7 items-center justify-center rounded-full border border-gray-300 text-sm">
              ‹
            </button>
            <button className="flex h-7 w-7 items-center justify-center rounded-full border border-gray-300 text-sm">
              ›
            </button>
          </div>
        </div>
      </div>

      {/* Yorum kartları */}
      <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {reviews.map((review) => (
          <div key={review.id}>
            <p className="text-xs italic text-gray-400">{review.date}</p>
            <h4 className="mt-2 font-bold text-ink">{review.title}</h4>
            <p className="mt-2 text-sm italic leading-relaxed text-gray-500">
              {review.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Reviews
