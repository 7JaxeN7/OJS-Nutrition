import { useState } from 'react'
import { faqCategories } from '../data/faq'
import type { FaqItem } from '../data/faq'
import ContactForm from '../components/ContactForm'

// Tek bir SSS satırı — tıklayınca cevabı açılıp kapanır ("+"/"−").
function AccordionItem({ item }: { item: FaqItem }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="border-b border-gray-100 last:border-b-0">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between gap-4 py-4 text-left"
      >
        <span className="font-semibold text-ink">{item.q}</span>
        <span className="text-xl text-gray-400">{open ? '−' : '+'}</span>
      </button>
      {open && (
        <p className="pb-4 text-sm leading-relaxed text-gray-600">{item.a}</p>
      )}
    </div>
  )
}

function Faq() {
  // Aktif kategori sekmesi
  const [active, setActive] = useState(0)
  const category = faqCategories[active]

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-10">
      {/* Kategori sekmeleri */}
      <div className="flex gap-2 border-b border-gray-200">
        {faqCategories.map((cat, i) => (
          <button
            key={cat.id}
            onClick={() => setActive(i)}
            className={
              'rounded-t px-6 py-2 text-sm font-medium transition-colors ' +
              (i === active
                ? 'bg-brand-dark text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200')
            }
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Kategori başlığı */}
      <h2 className="mt-6 flex items-center gap-2 font-bold text-ink">
        <span>{category.icon}</span> {category.label.toUpperCase()}
      </h2>

      {/* Accordion — key ile kategori değişince sıfırlanır (açık kalanlar kapanır) */}
      <div
        key={category.id}
        className="mt-4 rounded-lg border border-gray-200 px-6"
      >
        {category.items.map((item, i) => (
          <AccordionItem key={i} item={item} />
        ))}
      </div>

      {/* İletişim formu */}
      <div className="mx-auto mt-16 max-w-[700px]">
        <p className="mb-4 text-center text-sm text-gray-600">
          Bize aşağıdaki iletişim formundan ulaşabilirsiniz.
        </p>
        <ContactForm />
      </div>
    </div>
  )
}

export default Faq
