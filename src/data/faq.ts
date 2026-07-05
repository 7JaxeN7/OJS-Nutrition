// S.S.S (Sıkça Sorulan Sorular) verisi — kategoriler ve her kategorinin soruları.
export type FaqItem = { q: string; a: string }
export type FaqCategory = { id: string; label: string; icon: string; items: FaqItem[] }

export const faqCategories: FaqCategory[] = [
  {
    id: 'genel',
    label: 'Genel',
    icon: '💳',
    items: [
      {
        q: 'OJS Nutrition ürünlerinin menşei neresi?',
        a: 'Ürünlerimiz Türkiye’de, uluslararası standartlara uygun tesislerde üretilmektedir.',
      },
      {
        q: 'Hangi sertifikalarınız var?',
        a: 'ISO, GMP ve gıda güvenliği sertifikalarına sahibiz. Tüm ürünlerimiz laboratuvar testlidir.',
      },
      {
        q: 'Satılan ürünler garantili midir? Değişim var mı?',
        a: 'Tüm ürünlerimiz orijinallik garantilidir. Açılmamış ürünlerde 14 gün içinde iade/değişim hakkınız vardır.',
      },
      {
        q: 'Sipariş verirken sorun yaşıyorum, ne yapmam gerekir?',
        a: '0850 303 29 89 numaralı hattımızdan veya iletişim formundan bize ulaşabilirsiniz.',
      },
      {
        q: 'OJS Nutrition ürünleri nerede satılıyor?',
        a: 'Ürünlerimiz yalnızca resmi web sitemiz üzerinden satılmaktadır.',
      },
      {
        q: 'Yüksek proteinli ürünleri kimler kullanabilir?',
        a: 'Sporcular ve günlük protein ihtiyacını karşılamak isteyen herkes kullanabilir. Kronik rahatsızlığı olanlar doktoruna danışmalıdır.',
      },
      {
        q: 'Taksit seçeneği neden yok?',
        a: 'Uygun fiyat politikamız gereği tek çekim çalışıyoruz; bazı bankalarca taksitlendirme yapılabilir.',
      },
      {
        q: 'Siparişimi nasıl iptal edebilirim?',
        a: 'Kargoya verilmeden önce Hesabım > Siparişlerim bölümünden veya müşteri hizmetlerinden iptal edebilirsiniz.',
      },
      {
        q: 'Kapağın altındaki folyo açılmış veya tam yapışmamış gibi duruyor?',
        a: 'Folyo üretim sırasında ısı ile yapıştırılır; kenarları bazen hafif kalkabilir, bu ürünün açıldığı anlamına gelmez.',
      },
      {
        q: 'Sattığınız ürünler ilaç mıdır?',
        a: 'Hayır, ürünlerimiz takviye edici gıdadır, ilaç değildir.',
      },
      {
        q: 'Siparişimi teslim alırken nelere dikkat etmeliyim?',
        a: 'Paketin dış ambalajının hasarsız olduğundan emin olun; hasarlıysa teslim almayın ve bizimle iletişime geçin.',
      },
      {
        q: 'Kapıda ödeme hizmetiniz var mı?',
        a: 'Şu an kapıda ödeme hizmetimiz bulunmamaktadır; kredi/banka kartı ile ödeme yapabilirsiniz.',
      },
      {
        q: 'Sipariş takibimi nasıl yapabilirim?',
        a: 'Kargoya verildiğinde SMS ve e-posta ile takip numaranız iletilir. Hesabım bölümünden de takip edebilirsiniz.',
      },
      {
        q: 'İptal ve İade ettiğim ürünlerin tutarı hesabıma ne zaman aktarılır?',
        a: 'İade onayından sonra 3-10 iş günü içinde ödeme yönteminize iade edilir.',
      },
    ],
  },
  {
    id: 'urunler',
    label: 'Ürünler',
    icon: '📦',
    items: [
      {
        q: 'Ürünler nasıl saklanmalı?',
        a: 'Serin, kuru ve doğrudan güneş görmeyen bir yerde saklayınız.',
      },
      {
        q: 'Ürünlerin son kullanma tarihi ne kadar?',
        a: 'Üretimden itibaren genellikle 24 aydır; kesin tarih ambalaj üzerinde belirtilir.',
      },
      {
        q: 'Aromalar arasında içerik farkı var mı?',
        a: 'Temel besin değerleri aynıdır; yalnızca aroma vericiler farklıdır.',
      },
      {
        q: 'Vegan ürünleriniz var mı?',
        a: 'Evet, bitkisel kaynaklı (soya, bezelye) protein ürünlerimiz vegan dostudur.',
      },
    ],
  },
  {
    id: 'kargo',
    label: 'Kargo',
    icon: '🚚',
    items: [
      {
        q: 'Kargo ücreti ne kadar?',
        a: '100 TL ve üzeri siparişlerde kargo ücretsizdir.',
      },
      {
        q: 'Siparişim ne zaman kargoya verilir?',
        a: 'Hafta içi 16:00, Cumartesi 11:00’a kadar verilen siparişler aynı gün kargolanır.',
      },
      {
        q: 'Hangi kargo firması ile çalışıyorsunuz?',
        a: 'Anlaşmalı kargo firmalarımızla, adresinize en hızlı ulaşacak şekilde teslimat yapılır.',
      },
    ],
  },
]
