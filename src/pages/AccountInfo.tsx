import { useState } from 'react'
import { useAuth } from '../context/AuthContext'

const inputClass =
  'w-full rounded border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none focus:border-gray-400'

// Hesap Bilgilerim — Ad/Soyad/Telefon/Email + Kaydet (giriş yapan kullanıcının bilgileriyle dolu).
function AccountInfo() {
  const { user } = useAuth()
  const [ad, setAd] = useState(user?.name ?? '')
  const [soyad, setSoyad] = useState('')
  const [telefon, setTelefon] = useState('')
  const [email, setEmail] = useState(user?.email ?? '')
  const [saved, setSaved] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSaved(true)
  }

  return (
    <div>
      <h1 className="mb-6 text-xl font-bold text-ink">Hesap Bilgilerim</h1>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm text-ink">*Ad</label>
            <input
              required
              value={ad}
              onChange={(e) => setAd(e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className="mb-2 block text-sm text-ink">*Soyad</label>
            <input
              required
              value={soyad}
              onChange={(e) => setSoyad(e.target.value)}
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
              value={telefon}
              onChange={(e) => setTelefon(e.target.value)}
              className={inputClass + ' rounded-l-none'}
            />
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm text-ink">*Email</label>
          <input
            type="email"
            required
            placeholder="iletisim@onlyjs.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputClass}
          />
        </div>

        <div className="flex items-center justify-end gap-3">
          {saved && (
            <span className="text-sm text-emerald-600">Bilgiler kaydedildi.</span>
          )}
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

export default AccountInfo
