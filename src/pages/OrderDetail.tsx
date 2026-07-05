import { useParams, Navigate } from 'react-router-dom'
import { getOrder } from '../data/orders'

function OrderDetail() {
  const { id } = useParams()
  const order = getOrder(id ?? '')

  // Sipariş bulunamazsa listeye dön
  if (!order) return <Navigate to="/hesabim/siparislerim" replace />

  return (
    <div>
      {/* Başlık */}
      <h1 className="text-xl font-bold text-ink">Sipariş {order.status}</h1>
      <p className="mt-1 border-b border-gray-200 pb-6 text-sm text-gray-500">
        {order.date} Tarihinde Sipariş Verildi - {order.id} numaralı sipariş
      </p>

      <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_300px]">
        {/* SOL: ürünler + takip */}
        <div>
          <div className="space-y-6">
            {order.items.map((item, i) => (
              <div key={i} className="flex gap-5">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-32 w-32 shrink-0 rounded bg-gray-50 object-contain p-2"
                />
                <div className="pt-2">
                  <p className="font-bold text-ink">
                    {item.name} x {item.quantity}
                  </p>
                  <p className="mt-1 text-sm text-gray-600">{item.price} TL</p>
                  <p className="mt-1 text-sm text-gray-600">
                    Boyut: {item.size}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 border-t border-gray-200 pt-4 text-sm text-gray-600">
            {order.tracking.carrier}{' '}
            <span className="ml-4">
              Takip Numarası:{' '}
              <span className="text-ink">{order.tracking.number}</span>
            </span>
          </div>
        </div>

        {/* SAĞ: adres / ödeme / özet / yardım */}
        <div className="space-y-6 text-sm">
          <div className="border-b border-gray-200 pb-6">
            <h3 className="mb-2 font-bold text-ink">Adres</h3>
            <p className="text-gray-600">{order.address.name}</p>
            {order.address.lines.map((line, i) => (
              <p key={i} className="text-gray-600">
                {line}
              </p>
            ))}
          </div>

          <div className="border-b border-gray-200 pb-6">
            <h3 className="mb-2 font-bold text-ink">Ödeme</h3>
            <p className="text-gray-600">
              {order.payment.method} - {order.payment.total} TL
            </p>
            <p className="text-gray-600">**** **** **** **{order.payment.cardLast4}</p>
          </div>

          <div className="border-b border-gray-200 pb-6">
            <h3 className="mb-3 font-bold text-ink">Özet</h3>
            <div className="space-y-2">
              <Row label="Ara Toplam" value={`${order.summary.subtotal} TL`} />
              <Row label="Kargo" value={`${order.summary.shipping} TL`} />
              <Row label="Toplam Vergi" value={`${order.summary.tax} TL`} />
              {order.summary.discount > 0 && (
                <Row
                  label="Yüzde 10 indirim!"
                  value={`- ${order.summary.discount} TL`}
                />
              )}
              <Row label="Toplam" value={`${order.summary.total} TL`} bold />
            </div>
          </div>

          <div>
            <h3 className="mb-3 font-bold text-ink">Yardıma mı ihtiyacın var?</h3>
            <p className="text-gray-600">Sıkça Sorulan Sorular</p>
            <p className="mt-2 text-gray-600">Satış Sözleşmesi</p>
          </div>
        </div>
      </div>
    </div>
  )
}

function Row({
  label,
  value,
  bold,
}: {
  label: string
  value: string
  bold?: boolean
}) {
  return (
    <div className={'flex justify-between ' + (bold ? 'font-bold text-ink' : 'text-gray-600')}>
      <span>{label}</span>
      <span>{value}</span>
    </div>
  )
}

export default OrderDetail
