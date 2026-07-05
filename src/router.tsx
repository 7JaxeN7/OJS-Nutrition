import { createBrowserRouter } from 'react-router-dom'
import RootProviders from './layout/RootProviders'
import Layout from './layout/Layout'
import Checkout from './pages/Checkout'
import Home from './pages/Home'
import ProductList from './pages/ProductList'
import ProteinList from './pages/ProteinList'
import ProductDetail from './pages/ProductDetail'
import Contact from './pages/Contact'
import Faq from './pages/Faq'
import About from './pages/About'
import Auth from './pages/Auth'
import AccountLayout from './pages/AccountLayout'
import Adreslerim from './pages/Adreslerim'
import AccountInfo from './pages/AccountInfo'
import Orders from './pages/Orders'
import OrderDetail from './pages/OrderDetail'
import { Navigate } from 'react-router-dom'
import {
  getBestSellers,
  getAllProducts,
  getProteinProducts,
  getProductBySlug,
} from './api/products'

// LOADER'LAR: Sayfa render edilmeden ÖNCE çalışır, veriyi hazırlar.
// Böylece sayfa açıldığında veri zaten elimizde olur (loading yönetimi kolay).

export const router = createBrowserRouter([
  {
    // Provider'lar en üstte (ana site + ödeme ortak sepet/giriş durumu)
    element: <RootProviders />,
    children: [
      // Ödeme sayfası — sade layout (ana Header/Footer/menü YOK)
      { path: 'odeme', element: <Checkout /> },
      // Ana site (Header + Footer + Sepet paneli)
      {
        element: <Layout />,
        children: [
          // Ana sayfa "/"
      {
        index: true,
        element: <Home />,
        loader: async () => {
          const bestSellers = await getBestSellers()
          return { bestSellers }
        },
      },
      // Tüm ürünler "/urunler?page=N"
      {
        path: 'urunler',
        element: <ProductList />,
        loader: async ({ request }) => {
          // URL'deki ?page= değerini oku (yoksa 1)
          const url = new URL(request.url)
          const page = Number(url.searchParams.get('page')) || 1
          return await getAllProducts(page)
        },
      },
      // İletişim "/iletisim"
      {
        path: 'iletisim',
        element: <Contact />,
      },
      // S.S.S "/sss"
      {
        path: 'sss',
        element: <Faq />,
      },
      // Hakkımızda "/hakkimizda"
      {
        path: 'hakkimizda',
        element: <About />,
      },
      // Giriş Yap / Üye Ol "/giris"
      {
        path: 'giris',
        element: <Auth />,
      },
      // Hesabım "/hesabim" (korumalı — AccountLayout giriş yoksa /giris'e atar)
      {
        path: 'hesabim',
        element: <AccountLayout />,
        children: [
          { index: true, element: <Navigate to="/hesabim/adreslerim" replace /> },
          { path: 'adreslerim', element: <Adreslerim /> },
          { path: 'hesap-bilgilerim', element: <AccountInfo /> },
          { path: 'siparislerim', element: <Orders /> },
          { path: 'siparislerim/:id', element: <OrderDetail /> },
        ],
      },
      // Protein kategorisi "/protein" (tasarımdaki PROTEİN sayfası)
      {
        path: 'protein',
        element: <ProteinList />,
        loader: async () => {
          const products = await getProteinProducts()
          return { products }
        },
      },
      // Ürün detay "/urun/:slug"  (:slug dinamik parametre, örn: whey-protein)
      {
        path: 'urun/:slug',
        element: <ProductDetail />,
        loader: async ({ params }) => {
          const product = await getProductBySlug(params.slug!)
          // Ürün bulunamazsa 404 fırlat (React Router hata sayfasına düşer)
          if (!product) throw new Response('Ürün bulunamadı', { status: 404 })
          return { product }
        },
      },
        ],
      },
    ],
  },
])
