import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'

// Sağdan açılan sepet paneli (tasarımdaki "SEPETİM" drawer'ı).
function CartDrawer() {
  const { items, isOpen, closeCart, updateQty, removeItem, total } = useCart()
  const navigate = useNavigate()

  return (
    <>
      {/* Arka plan karartması (overlay) — tıklayınca kapanır */}
      <div
        onClick={closeCart}
        className={
          'fixed inset-0 z-40 bg-black/40 transition-opacity ' +
          (isOpen ? 'opacity-100' : 'pointer-events-none opacity-0')
        }
      />

      {/* Panel — sağdan kayarak açılır */}
      <aside
        className={
          'fixed right-0 top-0 z-50 flex h-full w-full max-w-[420px] flex-col bg-white shadow-2xl transition-transform duration-300 ' +
          (isOpen ? 'translate-x-0' : 'translate-x-full')
        }
      >
        {/* Başlık */}
        <div className="relative border-b border-gray-200 p-4">
          <h2 className="text-center font-bold text-ink">SEPETİM</h2>
          <button
            onClick={closeCart}
            aria-label="Kapat"
            className="absolute right-4 top-4 text-lg text-gray-400 hover:text-ink"
          >
            ✕
          </button>
        </div>

        {/* İçerik */}
        <div className="flex-1 overflow-y-auto bg-gray-50">
          {items.length === 0 ? (
            <p className="mt-40 text-center text-sm text-gray-500">
              Sepetinizde Ürün Bulunmamaktadır
            </p>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="flex items-center gap-3 border-b border-gray-200 bg-white p-4"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-16 w-16 shrink-0 object-contain"
                />
                <div className="flex-1">
                  <p className="font-bold text-ink">{item.name}</p>
                  <p className="text-sm text-gray-400">{item.aroma}</p>
                  <p className="text-sm text-gray-400">{item.size}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-ink">
                    {item.price * item.quantity} TL
                  </p>
                  {/* Adet kontrolü: sol buton adet 1 ise siler (çöp kutusu), değilse azaltır */}
                  <div className="mt-2 flex items-center rounded border border-gray-300">
                    <button
                      onClick={() =>
                        item.quantity === 1
                          ? removeItem(item.id)
                          : updateQty(item.id, -1)
                      }
                      className="px-3 py-1 text-sm"
                      aria-label={item.quantity === 1 ? 'Kaldır' : 'Azalt'}
                    >
                      {item.quantity === 1 ? '🗑' : '−'}
                    </button>
                    <span className="w-6 text-center text-sm">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQty(item.id, 1)}
                      className="px-3 py-1 text-sm"
                      aria-label="Artır"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Alt: toplam + devam et */}
        <div className="border-t border-gray-200 p-4">
          <p className="mb-3 text-right font-bold text-ink">TOPLAM {total} TL</p>
          <button
            onClick={() => {
              closeCart()
              navigate('/odeme')
            }}
            className="w-full rounded bg-brand-dark py-3 font-bold text-white transition-opacity hover:opacity-90"
          >
            DEVAM ET ▶
          </button>
        </div>
      </aside>
    </>
  )
}

export default CartDrawer
