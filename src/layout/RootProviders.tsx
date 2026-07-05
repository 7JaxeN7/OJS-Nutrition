import { Outlet } from 'react-router-dom'
import { AuthProvider } from '../context/AuthContext'
import { CartProvider } from '../context/CartContext'

// Provider'lar en üstte: hem ana site (Layout) hem de ödeme sayfası (farklı layout)
// aynı sepet/giriş durumuna erişebilsin diye.
function RootProviders() {
  return (
    <AuthProvider>
      <CartProvider>
        <Outlet />
      </CartProvider>
    </AuthProvider>
  )
}

export default RootProviders
