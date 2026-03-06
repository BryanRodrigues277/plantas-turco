const CHECKOUT_URL = 'https://pay.hotmart.com/P103510388G?checkoutMode=10&bid=1766800071532';

export default function FAQCTA() {
  return (
    <section className="py-16 bg-gradient-to-br from-green-50 to-white">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 leading-tight">
            Şimdi 100\'den fazla tarif içeren rehberinizi sadece $14,00 karşılığında garanti altına alın!
          </h2>

          <a
            href={CHECKOUT_URL}
            className="checkout bg-green-600 hover:bg-green-700 text-white px-10 py-5 rounded-full text-xl font-bold shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300 inline-flex items-center justify-center gap-2"
          >
            <span className="text-2xl">✅</span>
            ŞİMDİ GARANTİ ALTINA ALMAK İSTİYORUM!
          </a>

          <p className="text-sm text-gray-500 mt-6">
            🔒 %100 güvenli ödeme • Anında erişim • 7 gün garanti
          </p>
        </div>
      </div>
    </section>
  );
}
