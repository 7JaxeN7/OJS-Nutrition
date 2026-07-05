import ContactForm from '../components/ContactForm'

function Contact() {
  return (
    <div className="mx-auto max-w-[800px] px-4 py-14">
      {/* Başlık */}
      <h1 className="text-center text-4xl font-extrabold text-ink">
        Bize Ulaşın
      </h1>
      <p className="mt-8 text-sm text-gray-600">
        Bize aşağıdaki iletişim ulaşabilirsiniz.
      </p>

      <div className="mt-4">
        <ContactForm />
      </div>

      {/* Bilgi metni */}
      <div className="mt-10 space-y-4 text-center text-sm text-gray-600">
        <p>
          *Aynı gün kargo hafta içi 16:00, Cumartesi ise 11:00' a kadar verilen
          siparişler için geçerlidir. Siparişler kargoya verilince e-posta ve
          sms ile bilgilendirme yapılır.
        </p>
        <p>
          Telefon ile <strong className="text-ink">0850 303 29 89</strong>{' '}
          numarasını arayarak da bizlere sesli mesaj bırakabilirsiniz. Sesli
          mesajlarınıza hafta içi saat{' '}
          <strong className="text-ink">09:00-17:00</strong> arasında dönüş
          sağlanmaktadır.
        </p>
      </div>
    </div>
  )
}

export default Contact
