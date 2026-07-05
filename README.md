# OJS Nutrition — E-Commerce Frontend

A fully responsive e-commerce frontend for a sports nutrition brand, built from a Figma design. Graduation project focused on a clean, component-driven React architecture.

> **Note:** The provided academy API is currently offline, so the app runs on built-in mock data. Flipping a single flag (`USE_MOCK = false` in `src/api/products.ts`) switches it back to the real API — no other changes needed.

## ✨ Features

- **Home** — hero banner, category cards, best-sellers slider (blaze-slider), customer reviews, guarantee section
- **Product listing** — all products with pagination (`offset = (page - 1) * 12`) + a dedicated **Protein** category page
- **Product detail** — aroma & size selection via the `useProductVariants` hook (price/photo update per variant), quantity, collapsible sections
- **Cart** — slide-in drawer with add / update quantity / remove, empty & filled states, live total
- **Checkout** — 3-step flow (Address → Shipping → Payment) with order summary and a success screen (payment is a visual demo — no real charge)
- **Authentication** — login / register, protected account routes
- **Account** — account info, orders + order detail, addresses (add / edit / delete)
- **Static pages** — Contact, FAQ (accordion + tabs), About (certificates + reviews)
- **Responsive** — desktop / tablet / mobile with a hamburger menu

## 🛠️ Tech Stack

- **React 19** + **TypeScript**
- **Vite** (build tool) · **pnpm** (package manager)
- **Tailwind CSS v4** (styling)
- **React Router v7** (routing + loaders)
- **blaze-slider** (carousels)

## 🚀 Getting Started

```bash
# install dependencies
pnpm install

# start the dev server (http://localhost:5173)
pnpm dev

# production build
pnpm build

# preview the production build
pnpm preview
```

## 📁 Project Structure

```
src/
├── main.tsx          # app entry (RouterProvider)
├── router.tsx        # route tree (URL → page)
├── index.css         # Tailwind + theme colors (@theme)
├── layout/           # RootProviders, Layout, Header, Footer
├── pages/            # each page (Home, ProductDetail, Checkout, ...)
├── components/       # reusable parts (ProductCard, CartDrawer, ...)
├── context/          # global state (AuthContext, CartContext)
├── hooks/            # custom hooks (useProductVariants, useBlazeSlider)
├── api/              # data layer (products.ts — single source of truth)
├── data/             # static/mock data (orders, faq)
└── types/            # TypeScript types (product.ts)
```

## 🧠 Architecture Highlights

- **Single data layer** — every product read goes through `src/api/products.ts`, so switching mock ↔ real API touches one file only.
- **Global state via Context** — cart and auth live in `CartContext` / `AuthContext`, available anywhere without prop drilling.
- **Router loaders** — pages fetch data *before* they render (`useLoaderData`), avoiding empty-state flashes.
- **Prop-driven components** — one `ProductCard` renders any product; repeated UI is never copy-pasted.
- **Nested layouts** — the main site (`Layout`) and the checkout page use different chrome but share the same global state.

---
---

# OJS Nutrition — E-Ticaret Frontend (Türkçe)

Bir spor besin markası için Figma tasarımından geliştirilmiş, tamamen responsive bir e-ticaret frontend'i. Temiz ve component tabanlı bir React mimarisine odaklanan bir bitirme projesi.

> **Not:** Verilen academy API'si şu an kapalı olduğu için uygulama dahili mock (sahte) veriyle çalışır. Tek bir bayrağı değiştirmek (`src/api/products.ts` içinde `USE_MOCK = false`) gerçek API'ye geri döndürür — başka hiçbir değişiklik gerekmez.

## ✨ Özellikler

- **Ana Sayfa** — hero banner, kategori kartları, çok satanlar slider'ı (blaze-slider), müşteri yorumları, garanti bölümü
- **Ürün Listesi** — sayfalamalı tüm ürünler (`offset = (sayfa - 1) * 12`) + ayrı bir **Protein** kategori sayfası
- **Ürün Detay** — `useProductVariants` hook'u ile aroma & boyut seçimi (seçime göre fiyat/foto güncellenir), adet, açılır-kapanır bölümler
- **Sepet** — sağdan açılan panel; ekle / adet değiştir / sil, boş & dolu durumlar, canlı toplam
- **Ödeme** — 3 adımlı akış (Adres → Kargo → Ödeme) + sipariş özeti ve başarı ekranı (ödeme görsel demodur — gerçek tahsilat yoktur)
- **Kimlik Doğrulama** — giriş / üye ol, korumalı hesap rotaları
- **Hesabım** — hesap bilgileri, siparişler + sipariş detayı, adresler (ekle / düzenle / sil)
- **Statik Sayfalar** — İletişim, S.S.S (accordion + sekmeler), Hakkımızda (sertifikalar + yorumlar)
- **Responsive** — masaüstü / tablet / mobil, hamburger menü

## 🛠️ Kullanılan Teknolojiler

- **React 19** + **TypeScript**
- **Vite** (build aracı) · **pnpm** (paket yöneticisi)
- **Tailwind CSS v4** (stil)
- **React Router v7** (yönlendirme + loader)
- **blaze-slider** (carousel)

## 🚀 Başlangıç

```bash
# bağımlılıkları kur
pnpm install

# geliştirme sunucusunu başlat (http://localhost:5173)
pnpm dev

# production build al
pnpm build

# production build'i önizle
pnpm preview
```

## 📁 Proje Yapısı

```
src/
├── main.tsx          # uygulama girişi (RouterProvider)
├── router.tsx        # rota ağacı (URL → sayfa)
├── index.css         # Tailwind + tema renkleri (@theme)
├── layout/           # RootProviders, Layout, Header, Footer
├── pages/            # her sayfa (Home, ProductDetail, Checkout, ...)
├── components/       # tekrar kullanılan parçalar (ProductCard, CartDrawer, ...)
├── context/          # global durum (AuthContext, CartContext)
├── hooks/            # özel hook'lar (useProductVariants, useBlazeSlider)
├── api/              # veri katmanı (products.ts — tek veri kaynağı)
├── data/             # sabit/mock veri (orders, faq)
└── types/            # TypeScript tipleri (product.ts)
```

## 🧠 Mimari Öne Çıkanlar

- **Tek veri katmanı** — tüm ürün verisi `src/api/products.ts` üzerinden geçer; mock ↔ gerçek API geçişi tek dosyayı etkiler.
- **Context ile global durum** — sepet ve giriş `CartContext` / `AuthContext`'te tutulur, prop drilling olmadan her yerden erişilir.
- **Router loader'ları** — sayfalar veriyi render'dan *önce* çeker (`useLoaderData`), boş ekran titremesi olmaz.
- **Prop tabanlı component'ler** — tek `ProductCard` her ürünü çizer; tekrar eden arayüz asla kopyala-yapıştır yapılmaz.
- **İç içe layout'lar** — ana site (`Layout`) ile ödeme sayfası farklı çerçeve kullanır ama aynı global duruma bağlıdır.
