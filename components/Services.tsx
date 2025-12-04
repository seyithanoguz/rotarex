import React from 'react';
import { Truck, Home, Building2, Package, ArrowUpFromLine, Lock, ArrowRight } from 'lucide-react';
import { ServiceItem } from '../types';

const services: ServiceItem[] = [
  {
    id: 1,
    title: "Evden Eve Nakliyat",
    description: "Eşyalarınızı eski evinizden alıp yeni yuvanıza özenle taşıyoruz. Mobilya montaj ve demontaj dahildir.",
    icon: <Home size={32} />
  },
  {
    id: 2,
    title: "Ofis Taşımacılığı",
    description: "İş yerinizdeki elektronik cihazlar, arşivler ve mobilyalar iş kaybı yaşatmadan hızlıca taşınır.",
    icon: <Building2 size={32} />
  },
  {
    id: 3,
    title: "Asansörlü Nakliyat",
    description: "Yüksek katlar için modüler asansör sistemimizle eşyalarınız bina merdivenlerine değmeden taşınır.",
    icon: <ArrowUpFromLine size={32} />
  },
  {
    id: 4,
    title: "Eşya Depolama",
    description: "Eşyalarınızı 7/24 güvenlik kameralı, rutubetsiz ve temiz depolarımızda dilediğiniz kadar saklayın.",
    icon: <Lock size={32} />
  },
  {
    id: 5,
    title: "Parça Eşya Taşıma",
    description: "Az miktardaki eşyalarınız için ekonomik çözümler. Öğrenci evi veya yazlık taşımaları için ideal.",
    icon: <Package size={32} />
  },
  {
    id: 6,
    title: "Şehirler Arası Nakliyat",
    description: "81 ile geniş araç filomuzla, uzman şoförlerimizle güvenli uzun yol taşımacılığı.",
    icon: <Truck size={32} />
  }
];

const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-slate-50 relative">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>
      
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-primary-600 font-bold uppercase tracking-widest text-sm mb-3">Hizmetlerimiz</h2>
          <h3 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">Profesyonel Taşıma Çözümleri</h3>
          <p className="text-slate-600 text-lg leading-relaxed">
            İhtiyacınıza uygun nakliye çözümleri ile stres yaşamadan taşınmanın keyfini çıkarın. 
            Her adımda yanınızdayız.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div 
              key={service.id}
              className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100 hover:shadow-2xl hover:shadow-primary-900/10 hover:-translate-y-2 transition-all duration-300 group cursor-default relative overflow-hidden"
            >
              {/* Hover Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="relative z-10">
                <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-primary-600 mb-6 group-hover:bg-primary-600 group-hover:text-white transition-all duration-300 shadow-sm group-hover:shadow-lg group-hover:shadow-primary-500/40 group-hover:scale-110">
                  {service.icon}
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-primary-700 transition-colors">{service.title}</h4>
                <p className="text-slate-600 leading-relaxed">
                  {service.description}
                </p>
                <div className="mt-8 pt-6 border-t border-slate-100 flex items-center text-primary-600 font-bold text-sm group-hover:translate-x-2 transition-transform cursor-pointer">
                  Detaylı Bilgi <ArrowRight size={16} className="ml-2" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;