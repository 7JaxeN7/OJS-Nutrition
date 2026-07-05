import { useState } from 'react'

// İletişim formu — hem İletişim sayfasında hem S.S.S sayfasında kullanılıyor.
function ContactForm() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault() // sayfa yenilenmesin
    setSubmitted(true)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* İsim + Soyad (yan yana) */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <input
          type="text"
          required
          placeholder="İsim *"
          className="rounded border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none focus:border-gray-400"
        />
        <input
          type="text"
          placeholder="Soyad"
          className="rounded border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none focus:border-gray-400"
        />
      </div>

      <input
        type="email"
        placeholder="E-Posta"
        className="w-full rounded border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none focus:border-gray-400"
      />

      <textarea
        placeholder="Mesaj"
        rows={5}
        className="w-full resize-none rounded border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none focus:border-gray-400"
      />

      <div className="text-center">
        <button
          type="submit"
          className="rounded bg-brand-dark px-10 py-3 font-bold text-white transition-opacity hover:opacity-90"
        >
          GÖNDER
        </button>
        {submitted && (
          <p className="mt-3 text-sm font-medium text-emerald-600">
            Mesajınız alındı, teşekkürler! En kısa sürede dönüş yapacağız.
          </p>
        )}
      </div>
    </form>
  )
}

export default ContactForm
