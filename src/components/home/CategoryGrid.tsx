import { Link } from 'react-router-dom'

// 6 kategori kartı. Her biri veri olarak tutuluyor (tekrar eden JSX yok).
const categories = [
  { title: 'PROTEİN', img: '/img/products/whey.png', bg: 'bg-sky-100', to: '/urunler' },
  { title: 'VİTAMİNLER', img: '/img/products/creatine.png', bg: 'bg-orange-50', to: '/urunler' },
  { title: 'SAĞLIK', img: '/img/products/broccoli.png', bg: 'bg-gray-100', to: '/urunler' },
  { title: 'SPOR GIDALARI', img: '/img/products/bcaa.png', bg: 'bg-gray-200', to: '/urunler' },
  { title: 'GIDA', img: '/img/products/betaine.png', bg: 'bg-sky-50', to: '/urunler' },
  { title: 'TÜM ÜRÜNLER', img: '/img/products/creatine.png', bg: 'bg-sky-100', to: '/urunler' },
]

function CategoryGrid() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {categories.map((cat) => (
        <Link
          key={cat.title}
          to={cat.to}
          className={`flex items-center gap-3 overflow-hidden rounded-lg p-4 transition-transform hover:scale-[1.02] ${cat.bg}`}
        >
          <img
            src={cat.img}
            alt={cat.title}
            className="h-24 w-24 shrink-0 object-contain"
          />
          <div className="flex-1">
            <h3 className="text-lg font-bold leading-tight text-ink">
              {cat.title}
            </h3>
            <span className="mt-2 inline-block rounded bg-brand-dark px-6 py-2 text-xs font-semibold text-white">
              İNCELE
            </span>
          </div>
        </Link>
      ))}
    </div>
  )
}

export default CategoryGrid
