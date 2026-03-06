import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'Rehber tığ işine yeni başlayanlar için uygun mu?',
    answer: 'Evet! Rehber hem yeni başlayanlar hem de deneyimli olanlar düşünülerek hazırlandı. Her tarif resimli adım adım anlatım ve ayrıntılı açıklamalarla birlikte gelir, bu da temelden en karmaşık modellere kadar öğrenmeyi kolaylaştırır.'
  },
  {
    question: 'Kaç tane model dahil edilmiştir?',
    answer: 'Rehberimiz, 100\'den fazla özel modelle bitki ve orman öğelerinin amigurumilerine odaklanmaktadır. Oluşturabileceğiniz çeşitli kaktüsler, sukulentler, çiçekler, mantarlar ve diğer dekoratif öğeler için pek çok seçenek bulunmaktadır.'
  },
  {
    question: 'Soru sormak için herhangi bir destek var mı?',
    answer: 'Evet! Tarifler ve teknikler hakkındaki sorularınızı sormak için özel desteğe erişiminiz olacak. Ekibimiz, öğreniminizin her aşamasında size yardımcı olmaya hazırdır.'
  },
  {
    question: 'Bu siteden alışveriş yapmak güvenli mi?',
    answer: 'Kesinlikle! Veri koruması ve şifreleme ile güvenli ve onaylı bir ödeme platformu kullanıyoruz. Ayrıca, risksiz bir şekilde denemeniz için 7 günlük garanti sunuyoruz.'
  },
  {
    question: 'Erişim ömür boyu mu?',
    answer: 'Evet! Satın aldıktan sonra rehbere ömür boyu erişiminiz olur. İstediğiniz kadar indirebilir, kaydedebilir ve başvurabilirsiniz; son kullanma tarihi veya ek ücret yoktur.'
  },
  {
    question: 'Neden bu kadar ucuz? Bu gerçek mi?',
    answer: 'Evet, gerçek! Amacımız bilgiyi mümkün olduğunca çok insan için erişilebilir kılmaktır. Dijital bir ürün olduğu için baskı veya kargo maliyetimiz yok, bu da tüm zanaatkarlara adil ve uygun bir fiyat sunmamızı sağlıyor.'
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleQuestion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-12 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Sıkça Sorulan Sorular
          </h2>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden border border-gray-200"
            >
              <button
                onClick={() => toggleQuestion(index)}
                className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
              >
                <span className="font-semibold text-gray-900 pr-4">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-green-600 flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96' : 'max-h-0'
                }`}
              >
                <div className="px-6 pb-4 text-gray-600 leading-relaxed">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
