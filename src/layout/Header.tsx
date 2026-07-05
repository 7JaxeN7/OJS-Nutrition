import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'

// Menü elemanlarını dizi olarak tutuyoruz -> map ile basıyoruz (tekrar yok).
const navItems = [
  { label: 'PROTEİN', path: '/protein' },
  { label: 'SPOR GIDALARI', path: '/spor-gidalari' },
  { label: 'SAĞLIK', path: '/saglik' },
  { label: 'VİTAMİN', path: '/vitamin' },
  { label: 'TÜM ÜRÜNLER', path: '/urunler' },
  { label: 'İLETİŞİM', path: '/iletisim' },
  { label: 'S.S.S', path: '/sss' },
  { label: 'HAKKIMIZDA', path: '/hakkimizda' },
]

// Arama kutusunu iki yerde (masaüstü + mobil) kullandığımız için ayrı component yaptık.
function SearchBox() {
  return (
    <div className="flex w-full overflow-hidden rounded border border-gray-300">
      <input
        type="text"
        placeholder="Aradığınız ürünü yazınız"
        className="flex-1 px-4 py-2 text-sm outline-none"
      />
      <button className="bg-brand-dark px-6 text-sm font-semibold text-white">
        ARA
      </button>
    </div>
  )
}

function Header() {
  // Mobil menü açık mı? (hamburger'a basınca değişir)
  const [menuOpen, setMenuOpen] = useState(false)
  // Sepeti açmak ve adet rozetini göstermek için
  const { openCart, count } = useCart()
  // Giriş durumu (HESAP butonunu buna göre yönlendiriyoruz)
  const { isLoggedIn, user } = useAuth()

  return (
    <header>
      {/* 1. SATIR: Logo + Arama + Hesap + Sepet */}
      <div className="border-b border-gray-100">
        <div className="mx-auto flex max-w-[1200px] items-center gap-4 px-4 py-4">
          {/* Hamburger — sadece lg altında (mobil/tablet) görünür */}
          <button
            onClick={() => setMenuOpen((open) => !open)}
            className="text-2xl leading-none lg:hidden"
            aria-label="Menüyü aç/kapat"
          >
            {menuOpen ? '✕' : '☰'}
          </button>

          {/* Logo */}
          <Link to="/" className="shrink-0 text-xl font-extrabold leading-none">
            OJS
            <br />
            NUTRITION
          </Link>

          {/* Arama — sadece md üstünde satır içinde. Mobilde alt satıra taşındı. */}
          <div className="hidden flex-1 md:flex">
            <SearchBox />
          </div>

          {/* Hesap — giriş varsa Hesabım'a, yoksa giriş sayfasına (sadece lg üstünde) */}
          <Link
            to={isLoggedIn ? '/hesabim/adreslerim' : '/giris'}
            className="hidden items-center gap-2 rounded border border-muted px-4 py-2 text-sm font-semibold text-muted lg:flex"
          >
            <span>👤</span>{' '}
            {isLoggedIn ? `Merhaba, ${user!.name}` : 'HESAP ▾'}
          </Link>

          {/* Sepet — tıklayınca panel açılır. Mobilde en sağa itmek için ml-auto */}
          <button
            onClick={openCart}
            className="relative ml-auto flex items-center gap-2 rounded bg-brand px-5 py-2 text-sm font-bold text-black lg:ml-0"
          >
            <span>🛒</span>
            <span className="hidden sm:inline">SEPET</span>
            {/* Adet rozeti */}
            {count > 0 && (
              <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-600 text-xs text-white">
                {count}
              </span>
            )}
          </button>
        </div>

        {/* Mobil arama — sadece md altında, alt satırda tam genişlik */}
        <div className="px-4 pb-3 md:hidden">
          <SearchBox />
        </div>
      </div>

      {/* 2. SATIR: Menü barı — MASAÜSTÜ (lg üstü) */}
      <nav className="hidden bg-brand-dark lg:block">
        <ul className="mx-auto flex max-w-[1200px] items-center justify-between px-4">
          {navItems.map((item) => (
            <li key={item.path}>
              <Link
                to={item.path}
                className="block px-3 py-3 text-sm font-semibold text-white transition-colors hover:text-brand"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* Menü barı — MOBİL/TABLET (hamburger açıkken açılır) */}
      {menuOpen && (
        <nav className="bg-brand-dark lg:hidden">
          <ul className="flex flex-col">
            {navItems.map((item) => (
              <li key={item.path}>
                <Link
                  to={item.path}
                  onClick={() => setMenuOpen(false)} // tıklayınca menüyü kapat
                  className="block border-b border-white/10 px-4 py-3 text-sm font-semibold text-white hover:text-brand"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            {/* Mobilde HESAP üst barda gizli; giriş/hesaba buradan erişilir */}
            <li>
              <Link
                to={isLoggedIn ? '/hesabim/adreslerim' : '/giris'}
                onClick={() => setMenuOpen(false)}
                className="block px-4 py-3 text-sm font-semibold text-brand hover:text-white"
              >
                👤 {isLoggedIn ? `HESABIM (${user!.name})` : 'GİRİŞ YAP / ÜYE OL'}
              </Link>
            </li>
          </ul>
        </nav>
      )}

      {/* 3. SATIR: Bilgi barı */}
      <div className="border-b border-gray-200 bg-gray-50">
        <div className="mx-auto flex max-w-[1200px] flex-wrap justify-center gap-x-8 gap-y-1 px-4 py-2 text-xs text-gray-600">
          <span>🚚 AYNI GÜN KARGO</span>
          <span>📦 ÜCRETSİZ KARGO — 100 TL üzeri</span>
          <span>🔒 GÜVENLİ ALIŞVERİŞ</span>
        </div>
      </div>
    </header>
  )
}

export default Header
