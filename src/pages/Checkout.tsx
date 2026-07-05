import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'

const inputClass =
  'w-full rounded border border-gray-300 px-4 py-3 text-sm outline-none focus:border-gray-500'

function Checkout() {
  const { items, total } = useCart()
  const { user, addresses, addAddress } = useAuth()

  const [step, setStep] = useState(1) // 1 Adres, 2 Kargo, 3 Ödeme
  const [selectedAddressId, setSelectedAddressId] = useState(
    addresses[0]?.id ?? 'new',
  )
  const [shipping, setShipping] = useState('standart')
  const [completed, setCompleted] = useState(false)

  // Yeni adres formu (kayıtlı adres yoksa veya "Yeni Adres" seçilince)
  const [newAddr, setNewAddr] = useState({
    title: '',
    address: '',
    city: '',
    district: '',
    phone: '',
  })

  const shippingFee = shipping === 'hizli' ? 29 : 0
  const grandTotal = total + shippingFee

  // --- SİPARİŞ TAMAMLANDI EKRANI ---
  if (completed) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
        <div className="text-5xl">🎉</div>
        <h1 className="text-2xl font-bold text-ink">Siparişiniz Alındı!</h1>
        <p className="text-gray-600">
          Sipariş numaranız:{' '}
          <strong>#{Math.floor(100000 + Math.random() * 900000)}</strong>
        </p>
        <p className="max-w-md text-sm text-gray-500">
          Siparişin kargoya verildiğinde e-posta ve SMS ile bilgilendirileceksin.
          (Bu bir demo — gerçek tahsilat yapılmaz.)
        </p>
        <Link
          to="/"
          className="mt-4 rounded bg-brand-dark px-8 py-3 font-semibold text-white"
        >
          Alışverişe Devam Et
        </Link>
      </div>
    )
  }

  function completeAddressStep() {
    // "Yeni Adres" seçiliyse formu kaydet
    if (selectedAddressId === 'new' && newAddr.title) {
      addAddress({
        title: newAddr.title,
        firstName: user?.name ?? '',
        lastName: '',
        address: newAddr.address,
        city: newAddr.city,
        district: newAddr.district,
        phone: newAddr.phone,
      })
    }
    setStep(2)
  }

  return (
    <div className="flex min-h-screen flex-col">
      {/* SADE HEADER */}
      <header className="flex items-center justify-between border-b border-gray-100 px-8 py-6">
        <Link to="/" className="text-xl font-extrabold leading-none">
          OJS
          <br />
          NUTRITION
        </Link>
        <div className="text-right">
          <p className="font-bold text-ink">{user?.name ?? 'Misafir'}</p>
          <p className="text-sm text-gray-500">
            {user?.email ?? 'misafir@ojs.com'}
          </p>
        </div>
      </header>

      {/* İÇERİK: solda adımlar, sağda özet */}
      <div className="grid flex-1 grid-cols-1 md:grid-cols-[1fr_420px]">
        {/* SOL: adımlar */}
        <div className="px-8 py-10 lg:px-16">
          {/* 1. ADRES */}
          <StepHeader n={1} title="Adres" active={step === 1} done={step > 1} />
          {step === 1 && (
            <div className="mb-8 ml-11">
              <h3 className="mb-4 font-semibold text-ink">Teslimat Adresi</h3>

              <div className="space-y-3">
                {addresses.map((a) => (
                  <label
                    key={a.id}
                    className={
                      'block cursor-pointer rounded-lg border p-4 ' +
                      (selectedAddressId === a.id
                        ? 'border-blue-600 bg-blue-50/40'
                        : 'border-gray-200')
                    }
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="adres"
                        checked={selectedAddressId === a.id}
                        onChange={() => setSelectedAddressId(a.id)}
                      />
                      <span className="font-semibold text-ink">{a.title}</span>
                    </div>
                    <p className="mt-2 pl-7 text-sm text-gray-500">
                      {a.address}, {a.district}, {a.city}, Türkiye
                    </p>
                  </label>
                ))}

                {/* Yeni Adres seçeneği */}
                <label
                  className={
                    'block cursor-pointer rounded-lg border p-4 ' +
                    (selectedAddressId === 'new'
                      ? 'border-blue-600 bg-blue-50/40'
                      : 'border-gray-200')
                  }
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="adres"
                      checked={selectedAddressId === 'new'}
                      onChange={() => setSelectedAddressId('new')}
                    />
                    <span className="font-semibold text-ink">Yeni Adres</span>
                  </div>
                </label>

                {/* Yeni adres formu */}
                {selectedAddressId === 'new' && (
                  <div className="space-y-3 rounded-lg border border-gray-200 p-4">
                    <input
                      placeholder="Adres Başlığı (ev, iş...)"
                      value={newAddr.title}
                      onChange={(e) =>
                        setNewAddr({ ...newAddr, title: e.target.value })
                      }
                      className={inputClass}
                    />
                    <input
                      placeholder="Adres"
                      value={newAddr.address}
                      onChange={(e) =>
                        setNewAddr({ ...newAddr, address: e.target.value })
                      }
                      className={inputClass}
                    />
                    <div className="grid grid-cols-2 gap-3">
                      <input
                        placeholder="İl"
                        value={newAddr.city}
                        onChange={(e) =>
                          setNewAddr({ ...newAddr, city: e.target.value })
                        }
                        className={inputClass}
                      />
                      <input
                        placeholder="İlçe"
                        value={newAddr.district}
                        onChange={(e) =>
                          setNewAddr({ ...newAddr, district: e.target.value })
                        }
                        className={inputClass}
                      />
                    </div>
                    <input
                      placeholder="Telefon"
                      value={newAddr.phone}
                      onChange={(e) =>
                        setNewAddr({ ...newAddr, phone: e.target.value })
                      }
                      className={inputClass}
                    />
                  </div>
                )}
              </div>

              <button
                onClick={completeAddressStep}
                className="mt-5 w-full rounded bg-brand-dark py-4 font-bold text-white transition-opacity hover:opacity-90"
              >
                Kargo ile Devam Et
              </button>
            </div>
          )}
          <div className="mb-8 border-b border-gray-200" />

          {/* 2. KARGO */}
          <StepHeader n={2} title="Kargo" active={step === 2} done={step > 2} />
          {step === 2 && (
            <div className="mb-8 ml-11">
              <div className="space-y-3">
                <label
                  className={
                    'flex items-center justify-between rounded-lg border p-4 ' +
                    (shipping === 'standart'
                      ? 'border-blue-600 bg-blue-50/40'
                      : 'border-gray-200')
                  }
                >
                  <span className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="kargo"
                      checked={shipping === 'standart'}
                      onChange={() => setShipping('standart')}
                    />
                    Standart Teslimat (2-4 iş günü)
                  </span>
                  <span className="font-semibold text-emerald-600">Ücretsiz</span>
                </label>
                <label
                  className={
                    'flex items-center justify-between rounded-lg border p-4 ' +
                    (shipping === 'hizli'
                      ? 'border-blue-600 bg-blue-50/40'
                      : 'border-gray-200')
                  }
                >
                  <span className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="kargo"
                      checked={shipping === 'hizli'}
                      onChange={() => setShipping('hizli')}
                    />
                    Aynı Gün Teslimat
                  </span>
                  <span className="font-semibold text-ink">29 TL</span>
                </label>
              </div>
              <button
                onClick={() => setStep(3)}
                className="mt-5 w-full rounded bg-brand-dark py-4 font-bold text-white transition-opacity hover:opacity-90"
              >
                Ödeme ile Devam Et
              </button>
            </div>
          )}
          <div className="mb-8 border-b border-gray-200" />

          {/* 3. ÖDEME */}
          <StepHeader n={3} title="Ödeme" active={step === 3} done={false} />
          {step === 3 && (
            <div className="ml-11">
              <div className="space-y-3">
                <input placeholder="Kart Üzerindeki İsim" className={inputClass} />
                <input placeholder="Kart Numarası (0000 0000 0000 0000)" className={inputClass} />
                <div className="grid grid-cols-2 gap-3">
                  <input placeholder="Son Kullanma (AA/YY)" className={inputClass} />
                  <input placeholder="CVV" className={inputClass} />
                </div>
              </div>
              <p className="mt-3 text-xs text-gray-400">
                🔒 Bu bir demo ödeme formudur, gerçek tahsilat yapılmaz.
              </p>
              <button
                onClick={() => setCompleted(true)}
                className="mt-5 w-full rounded bg-brand-dark py-4 font-bold text-white transition-opacity hover:opacity-90"
              >
                Siparişi Tamamla
              </button>
            </div>
          )}
        </div>

        {/* SAĞ: sipariş özeti */}
        <aside className="bg-gray-50 px-8 py-10">
          {items.length === 0 ? (
            <p className="text-sm text-gray-500">
              Sepetiniz boş.{' '}
              <Link to="/urunler" className="text-blue-600 underline">
                Alışverişe başla
              </Link>
            </p>
          ) : (
            <>
              <div className="space-y-5">
                {items.map((item) => (
                  <div key={item.id} className="flex items-center gap-4">
                    <div className="relative">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-14 w-14 rounded object-contain"
                      />
                      <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-xs text-white">
                        {item.quantity}
                      </span>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-bold text-ink">{item.name}</p>
                      <p className="text-xs text-gray-500">
                        {item.aroma} / {item.size}
                      </p>
                    </div>
                    <span className="text-sm font-semibold text-ink">
                      {item.price * item.quantity} TL
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-6 space-y-2 border-t border-gray-200 pt-6 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>Ara Toplam</span>
                  <span>{total} TL</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Kargo</span>
                  <span>
                    {shippingFee === 0 ? 'Ücretsiz' : `${shippingFee} TL`}
                  </span>
                </div>
              </div>

              <div className="mt-4 flex justify-between border-t border-gray-200 pt-4 text-lg font-bold text-ink">
                <span>Toplam</span>
                <span>{grandTotal} TL</span>
              </div>
            </>
          )}
        </aside>
      </div>

      {/* SADE FOOTER */}
      <footer className="border-t border-gray-100 py-6 text-center text-xs text-gray-400">
        Para İade Politikası &nbsp;•&nbsp; Gizlilik Politikası &nbsp;•&nbsp;
        Hizmet Şartları
      </footer>
    </div>
  )
}

// Adım başlığı (numaralı daire + başlık)
function StepHeader({
  n,
  title,
  active,
  done,
}: {
  n: number
  title: string
  active: boolean
  done: boolean
}) {
  return (
    <div className="mb-5 flex items-center gap-3">
      <span
        className={
          'flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold ' +
          (active || done
            ? 'bg-brand-dark text-white'
            : 'border border-gray-300 text-gray-400')
        }
      >
        {done ? '✓' : n}
      </span>
      <h2
        className={
          'text-xl font-bold ' + (active || done ? 'text-ink' : 'text-gray-400')
        }
      >
        {title}
      </h2>
    </div>
  )
}

export default Checkout
