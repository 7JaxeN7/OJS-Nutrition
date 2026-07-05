import { Outlet } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import CartDrawer from '../components/CartDrawer'

// Ana site çerçevesi (Header + Footer + Sepet paneli).
// Provider'lar artık RootProviders'ta (ödeme sayfası da erişebilsin diye).
function Layout() {
  return (
    <>
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1">
          <Outlet />
        </main>
        <Footer />
      </div>
      <CartDrawer />
    </>
  )
}

export default Layout
