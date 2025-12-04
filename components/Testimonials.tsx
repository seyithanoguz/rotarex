import React, { useState } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { Testimonial } from '../types';

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Ahmet Yılmaz",
    role: "Öğretmen",
    comment: "İstanbul'dan Bursa'ya taşınırken Rotarex'i tercih ettim. Eşyalarımda tek bir çizik bile yoktu. Ekip çok güler yüzlü ve profesyoneldi.",
    avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=100&auto=format&fit=crop"
  },
  {
    id: 2,
    name: "Selin Demir",
    role: "Mimar",
    comment: "Ofis taşımacılığında çalıştık. Sabah başladılar, öğleden sonra yeni ofiste çalışmaya hazırdık. Hızlarına hayran kaldım.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop"
  },
  {
    id: 3,
    name: "Mehmet Özkan",
    role: "Mühendis",
    comment: "Asansörlü sistemleri harika. Dar merdiven derdi olmadan 10. kattaki evimi sorunsuz taşıdılar. Fiyat performans mükemmel.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop"
  },
  {
    id: 4,
    name: "Ayşe Kaya",
    role: "Ev Hanımı",
    comment: "Paketleme hizmeti aldım, mutfak eşyalarımı o kadar güzel sardılar ki, ben bile o kadar özenemezdim. Teşekkürler Rotarex.",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=100&auto=format&fit=crop"
  }
];

const Testimonials: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const next = () => setActiveIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section id="testimonials" className="py-24 bg-white relative">
      <div className="absolute inset-0 bg-slate-50/50 skew-y-3 transform origin-bottom-right z-0"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">Müşterilerimiz Ne Diyor?</h2>
          <div className="w-24 h-1.5 bg-accent-500 mx-auto rounded-full"></div>
        </div>

        <div className="max-w-5xl mx-auto relative">
          <div className="overflow-hidden py-10 px-4">
            <div 
              className="flex transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]"
              style={{ transform: `translateX(-${activeIndex * 100}%)` }}
            >
              {testimonials.map((t) => (
                <div key={t.id} className="w-full flex-shrink-0 px-4 md:px-12">
                  <div className="bg-white rounded-[2.5rem] p-10 md:p-14 relative shadow-2xl shadow-slate-200 border border-slate-100 flex flex-col items-center text-center">
                    
                    <div className="absolute top-0 -translate-y-1/2 bg-gradient-to-br from-accent-500 to-accent-600 text-white p-5 rounded-3xl shadow-lg shadow-accent-500/30">
                      <Quote size={28} fill="currentColor" />
                    </div>
                    
                    <p className="text-xl md:text-2xl text-slate-700 font-medium mb-10 leading-relaxed font-serif italic">
                      "{t.comment}"
                    </p>
                    
                    <div className="flex items-center gap-4 text-left">
                      <img 
                        src={t.avatar} 
                        alt={t.name} 
                        className="w-16 h-16 rounded-full object-cover border-4 border-white shadow-md ring-2 ring-slate-100" 
                      />
                      <div>
                        <h4 className="text-lg font-bold text-slate-900">{t.name}</h4>
                        <span className="text-primary-600 font-medium text-sm">{t.role}</span>
                        <div className="flex gap-1 mt-1 text-accent-500">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} size={14} fill="currentColor" />
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Controls */}
          <button 
            onClick={prev}
            className="hidden md:flex absolute top-1/2 -left-4 -translate-y-1/2 w-14 h-14 rounded-full bg-white shadow-xl border border-slate-100 items-center justify-center text-slate-700 hover:text-primary-600 hover:scale-110 transition-all z-20"
          >
            <ChevronLeft size={28} />
          </button>
          <button 
            onClick={next}
            className="hidden md:flex absolute top-1/2 -right-4 -translate-y-1/2 w-14 h-14 rounded-full bg-white shadow-xl border border-slate-100 items-center justify-center text-slate-700 hover:text-primary-600 hover:scale-110 transition-all z-20"
          >
            <ChevronRight size={28} />
          </button>
          
          {/* Mobile Dots */}
           <div className="flex justify-center gap-2 mt-4 md:hidden">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveIndex(idx)}
                className={`w-3 h-3 rounded-full transition-colors ${idx === activeIndex ? 'bg-accent-500' : 'bg-slate-300'}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;