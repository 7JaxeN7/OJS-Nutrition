import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import type { Address } from '../context/AuthContext'

const emptyForm = {
  title: '',
  firstName: '',
  lastName: '',
  address: '',
  city: '',
  district: '',
  phone: '',
}

const inputClass =
  'w-full rounded border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none focus:border-gray-400'

function Adreslerim() {
  const { addresses, addAddress, updateAddress, removeAddress } = useAuth()
  const hasAddresses = addresses.length > 0

  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [form, setForm] = useState(emptyForm)

  // Adres yoksa form hep görünür; varsa "Yeni adres ekle" ile açılır.
  const formVisible = !hasAddresses || showForm

  const set =
    (key: keyof typeof emptyForm) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((f) => ({ ...f, [key]: e.target.value }))

  function startNew() {
    setForm(emptyForm)
    setEditingId(null)
    setShowForm(true)
  }
  function startEdit(a: Address) {
    const { id, ...rest } = a
    setForm(rest)
    setEditingId(id)
    setShowForm(true)
  }
  function closeForm() {
    setShowForm(false)
    setEditingId(null)
    setForm(emptyForm)
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (editingId) updateAddress(editingId, form)
    else addAddress(form)
    closeForm()
  }

  // --- LİSTE GÖRÜNÜMÜ (adres varken) ---
  if (!formVisible) {
    return (
      <div>
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-xl font-bold text-ink">
            Adreslerim ({addresses.length})
          </h1>
          <button
            onClick={startNew}
            className="flex items-center gap-2 text-sm font-medium text-ink hover:text-brand-dark"
          >
            <span className="text-lg">＋</span> Yeni adres ekle
          </button>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {addresses.map((a) => (
            <div
              key={a.id}
              className="flex flex-col rounded-lg border border-gray-200 p-6"
            >
              <p className="font-semibold text-ink">{a.title}</p>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-gray-600">
                {a.firstName} {a.lastName}
                <br />
                {a.address}, {a.district}, {a.city}, Türkiye
              </p>
              <div className="mt-4 flex items-center justify-between">
                <button
                  onClick={() => removeAddress(a.id)}
                  className="flex items-center gap-1 text-sm text-gray-500 hover:text-red-600"
                >
                  🗑 Sil
                </button>
                <button
                  onClick={() => startEdit(a)}
                  className="text-sm text-gray-500 hover:text-ink"
                >
                  Adresi Düzenle
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  // --- FORM GÖRÜNÜMÜ (adres yokken veya ekle/düzenle) ---
  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-xl font-bold text-ink">
          {editingId ? 'Adresi Düzenle' : 'Adres Oluştur'}
        </h1>
        {hasAddresses && (
          <button
            onClick={closeForm}
            className="text-sm text-gray-500 hover:text-ink"
          >
            ← Vazgeç
          </button>
        )}
      </div>

      {!hasAddresses && (
        <div className="mb-6 rounded-lg border border-indigo-200 bg-indigo-50 px-5 py-4 text-sm text-gray-700">
          Kayıtlı bir adresiniz yok. Lütfen aşağıdaki kısımdan adres oluşturunuz.
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="mb-2 block text-sm text-ink">*Adres Başlığı</label>
          <input
            required
            placeholder="ev, iş vb..."
            value={form.title}
            onChange={set('title')}
            className={inputClass}
          />
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm text-ink">*Ad</label>
            <input
              required
              value={form.firstName}
              onChange={set('firstName')}
              className={inputClass}
            />
          </div>
          <div>
            <label className="mb-2 block text-sm text-ink">*Soyad</label>
            <input
              required
              value={form.lastName}
              onChange={set('lastName')}
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm text-ink">*Adres</label>
          <textarea
            required
            rows={2}
            value={form.address}
            onChange={set('address')}
            className={inputClass + ' resize-none'}
          />
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm text-ink">Şehir</label>
            <input
              value={form.city}
              onChange={set('city')}
              className={inputClass}
            />
          </div>
          <div>
            <label className="mb-2 block text-sm text-ink">*İlçe</label>
            <input
              required
              value={form.district}
              onChange={set('district')}
              className={inputClass}
            />
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm text-ink">Telefon</label>
          <div className="flex">
            <span className="flex items-center gap-1 rounded-l border border-r-0 border-gray-200 bg-gray-50 px-3 text-sm text-gray-600">
              🇹🇷 +90
            </span>
            <input
              value={form.phone}
              onChange={set('phone')}
              className={inputClass + ' rounded-l-none'}
            />
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="rounded bg-brand-dark px-10 py-3 font-bold text-white transition-opacity hover:opacity-90"
          >
            Kaydet
          </button>
        </div>
      </form>
    </div>
  )
}

export default Adreslerim
