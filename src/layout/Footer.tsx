import { Link } from 'react-router-dom'

// Footer'daki her sütunu veri olarak tutuyoruz -> tekrar eden JSX yazmıyoruz.
const footerColumns = [
  {
    title: 'OJS NUTRITION',
    links: [
      'İletişim',
      'Hakkımızda',
      'Sıkça Sorulan Sorular',
      'KVKK',
      'Çalışma Prensiplerimiz',
      'Satış Sözleşmesi',
      'Garanti ve İade Koşulları',
      'Gerçek Müşteri Yorumları',
      'Blog',
    ],
  },
  {
    title: 'Kategoriler',
    links: [
      'Protein',
      'Spor Gıdaları',
      'Sağlık',
      'Gıda',
      'Vitamin',
      'Tüm Ürünler',
      'Paketler',
      'Laktozsuz Özel Fırsatlar',
    ],
  },
  {
    title: 'Popüler Ürünler',
    links: [
      'Whey Protein',
      'Cream of Rice',
      'Creatine',
      'BCAA+',
      'Pre-Workout',
      'Fitness Paketi',
      'Collagen',
      'Günlük Vitamin Paketi',
      'ZMA',
    ],
  },
]

function Footer() {
  return (
    <footer className="mt-16 border-t border-gray-200 bg-brand-dark">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-8 px-4 py-12 sm:grid-cols-3">
        {footerColumns.map((column) => (
          <div key={column.title}>
            <h4 className="mb-4 text-sm font-bold uppercase text-brand">
              {column.title}
            </h4>
            <ul className="space-y-2">
              {column.links.map((link) => (
                <li key={link}>
                  <Link
                    to={
                      link === 'İletişim'
                        ? '/iletisim'
                        : link === 'Sıkça Sorulan Sorular'
                          ? '/sss'
                          : link === 'Hakkımızda'
                            ? '/hakkimizda'
                            : '/'
                    }
                    className="text-sm text-gray-200 transition-colors hover:text-brand"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Alt telif satırı */}
      <div className=" border-gray-100 py-4 text-center text-xs text-gray-400">
        Copyright © OJS Nutrition — Tüm hakları saklıdır.
      </div>
    </footer>
  )
}

export default Footer
