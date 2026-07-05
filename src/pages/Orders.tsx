import { Link } from 'react-router-dom'
import { orders } from '../data/orders'

// Siparişlerim — sipariş satırları (görsel + durum + başlık + tarih + no + Detayı Görüntüle).
function Orders() {
  return (
    <div>
      <h1 className="mb-8 text-xl font-bold text-ink">
        Siparişlerim ({orders.length})
      </h1>

      <div className="divide-y divide-gray-200">
        {orders.map((order) => (
          <div
            key={order.id}
            className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center"
          >
            {/* Görsel */}
            <img
              src={order.image}
              alt={order.title}
              className="h-16 w-16 shrink-0 object-contain"
            />

            {/* Bilgiler */}
            <div className="flex-1">
              <p className="text-sm font-medium text-emerald-600">
                {order.status}
              </p>
              <p className="mt-1 font-bold text-ink">{order.title}</p>
              <p className="mt-1 text-sm text-gray-500">
                {order.date} Tarihinde Sipariş Verildi
              </p>
              <p className="text-sm text-gray-500">
                {order.id} numaralı sipariş
              </p>
            </div>

            {/* Detay butonu */}
            <Link
              to={`/hesabim/siparislerim/${order.id}`}
              className="shrink-0 rounded border border-gray-300 px-6 py-2 text-sm font-medium text-ink transition-colors hover:border-brand-dark"
            >
              Detayı Görüntüle
            </Link>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Orders
