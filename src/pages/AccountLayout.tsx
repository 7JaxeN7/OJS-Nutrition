import { NavLink, Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const menu = [
  { label: 'Hesap Bilgilerim', to: '/hesabim/hesap-bilgilerim', icon: '⚙️' },
  { label: 'Siparişlerim', to: '/hesabim/siparislerim', icon: '📦' },
  { label: 'Adreslerim', to: '/hesabim/adreslerim', icon: '📍' },
]

function AccountLayout() {
  const { isLoggedIn, logout } = useAuth()

  // KORUMA: giriş yapılmamışsa giriş sayfasına yönlendir.
  if (!isLoggedIn) {
    return <Navigate to="/giris" replace />
  }

  return (
    <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-10 px-4 py-10 md:grid-cols-[240px_1fr]">
      {/* Sol menü */}
      <aside>
        <h2 className="mb-6 text-2xl font-bold text-ink">Hesabım</h2>
        <nav className="space-y-1">
          {menu.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                'flex items-center gap-3 rounded px-2 py-2 text-sm transition-colors ' +
                (isActive
                  ? 'font-bold text-ink'
                  : 'text-gray-500 hover:text-ink')
              }
            >
              <span>{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
          <button
            onClick={logout}
            className="flex items-center gap-3 rounded px-2 py-2 text-sm text-gray-500 hover:text-ink"
          >
            <span>🚪</span> Çıkış Yap
          </button>
        </nav>
      </aside>

      {/* Sağ içerik (aktif hesap sayfası) */}
      <section>
        <Outlet />
      </section>
    </div>
  )
}

export default AccountLayout
