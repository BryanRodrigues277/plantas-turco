import { memo } from 'react';
import { Sparkles, Clock, TrendingUp, BookOpen, Heart, DollarSign } from 'lucide-react';

const benefits = [
  {
    icon: BookOpen,
    title: '100\'den Fazla Özel Model',
    description: 'Ayrıntılı talimatlar içeren bitki ve orman temalı amigurumilerin tam koleksiyonu',
    image: 'https://i.postimg.cc/qvK0jwG6/amigurumi-perfeito-504015105_18054338360593173_3190097520732841079_n-300x300.webp'
  },
  {
    icon: Clock,
    title: 'Anında ve Ömür Boyu Erişim',
    description: 'Her şeyi saniyeler içinde e-postanıza alın ve aylık ücret ödemeden sonsuza dek erişin',
    image: 'https://i.postimg.cc/hGqnwmC8/d05a8c76-5375-49de-8639-9a6c0b72464b-1-300x300.webp'
  },
  {
    icon: Sparkles,
    title: 'Resimli Adım Adım Anlatım',
    description: 'Her model fotoğraflar ve net açıklamalarla gelir, yeni başlayanlar ve ileri düzeydekiler için mükemmeldir',
    image: 'https://i.postimg.cc/rpLTb4hn/df2ad2fb-4c8e-4e58-a35b-336f4f72791e-300x300.webp'
  },
  {
    icon: DollarSign,
    title: 'Ek Gelir Elde Edin',
    description: 'Hazır parçalarınızı satın veya kişiye özel siparişler alarak yeteneğinizden kazanç sağlayın',
    image: 'https://i.postimg.cc/htmgps08/c66e2a9e-fb50-435d-b8e4-c30f6466b748-300x300.webp'
  },
  {
    icon: TrendingUp,
    title: 'Yükselen Trend',
    description: 'Bitki amigurumileri sosyal medyada büyük başarı yakalıyor ve online ortamda çok iyi satılıyor',
    image: 'https://i.postimg.cc/9Q9VJbBC/2-5-1024x1024.webp'
  },
  {
    icon: Heart,
    title: 'Destek ve Topluluk',
    description: 'Özel zanaatkar grubuna katılın ve ihtiyacınız olduğunda ipuçları, ilham ve yardım alın',
    image: 'https://i.postimg.cc/3xG7n1Zh/4-8-1024x1024.webp'
  }
];

function Benefits() {
  return (
    <section className="py-16 bg-gradient-to-br from-amber-50 to-rose-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
            Neden “Amigurumi Bitki & Orman Rehberi” <span className="text-rose-600">ihtiyacınız olan tek şey?</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Amigurumi sanatında ustalaşmak ve hobinizi bir işe dönüştürmek için ihtiyacınız olan her şey
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden"
              >
                <div className="h-48 overflow-hidden">
                  <img
                    src={benefit.image}
                    alt={benefit.title}
                    loading="lazy"
                    width="300"
                    height="300"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <div className="w-14 h-14 bg-rose-100 rounded-full flex items-center justify-center mb-4">
                    <Icon className="w-7 h-7 text-rose-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default memo(Benefits);
