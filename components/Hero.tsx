import React, { useState, useEffect } from 'react';
import { ArrowRight, Box, ShieldCheck, Clock } from 'lucide-react';

const slides = [
  {
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop", // Modern House
    title: "Evinizi Güvenle Taşıyoruz",
    subtitle: "Profesyonel kadro, sigortalı taşımacılık ve zamanında teslimat garantisi ile yeni yuvanıza huzurla geçin.",
  },
  {
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2053&auto=format&fit=crop", // Clean boxes/moving
    title: "Premium Paketleme Hizmeti",
    subtitle: "Eşyalarınız bizim için değerli. Özel ambalaj malzemeleri ile kırılma, çizilme riskini sıfıra indiriyoruz.",
  },
  {
    image: "https://images.unsplash.com/photo-1519003722824-194d4455a60c?q=80&w=2075&auto=format&fit=crop", // Highway/Transport
    title: "Şehirler Arası VIP Nakliyat",
    subtitle: "Türkiye'nin her yerine asansörlü, sigortalı ve sözleşmeli nakliyat hizmeti.",
  }
];

const Hero: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000); // Slightly longer for better reading
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" className="relative h-screen w-full overflow-hidden bg-slate-900">
      {/* Background Slider */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {/* Image with Zoom Effect */}
          <div className={`w-full h-full transition-transform duration-[8000ms] ease-out transform ${
             index === currentSlide ? 'scale-110' : 'scale-100'
          }`}>
             <img 
              src={slide.image} 
              alt="Nakliyat Slider" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/70 to-transparent"></div>
        </div>
      ))}

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 h-full flex flex-col justify-center">
        {/* We use a key here to force re-render of animation when slide changes */}
        <div key={currentSlide} className="max-w-3xl space-y-8 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent-500/20 border border-accent-500/30 text-accent-400 text-sm font-semibold backdrop-blur-sm shadow-lg shadow-accent-500/10">
            <span className="w-2 h-2 rounded-full bg-accent-500 animate-pulse"></span>
            Rotarex Güvencesiyle Tanışın
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-[1.1] tracking-tight drop-shadow-2xl">
            {slides[currentSlide].title}
          </h1>
          
          <p className="text-lg md:text-2xl text-slate-200 max-w-2xl font-light leading-relaxed drop-shadow-md">
            {slides[currentSlide].subtitle}
          </p>

          <div className="flex flex-col sm:flex-row gap-5 pt-6">
            <a 
              href="#ai-quote"
              className="group px-8 py-4 bg-primary-600 hover:bg-primary-500 text-white rounded-xl font-bold text-lg transition-all duration-300 transform hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary-600/40 flex items-center justify-center gap-2"
            >
              Fiyat Teklifi Al
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href="#contact"
              className="px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/20 text-white rounded-xl font-bold text-lg backdrop-blur-md transition-all duration-300 hover:border-white/40 flex items-center justify-center"
            >
              Bize Ulaşın
            </a>
          </div>
        </div>
      </div>

      {/* Features Floating Bar */}
      <div className="absolute bottom-0 left-0 right-0 z-20 bg-white/10 backdrop-blur-xl border-t border-white/10 hidden md:block">
        <div className="container mx-auto px-6 py-8 grid grid-cols-3 gap-8">
          <div className="flex items-center gap-5 text-white group cursor-default">
            <div className="p-4 bg-accent-500 rounded-2xl text-white shadow-lg shadow-accent-500/30 group-hover:scale-110 transition-transform duration-300">
              <Box size={28} />
            </div>
            <div>
              <h3 className="font-bold text-xl mb-1">Hassas Paketleme</h3>
              <p className="text-sm text-slate-300">Özel ambalaj materyalleri</p>
            </div>
          </div>
          <div className="flex items-center gap-5 text-white group cursor-default">
             <div className="p-4 bg-primary-500 rounded-2xl text-white shadow-lg shadow-primary-500/30 group-hover:scale-110 transition-transform duration-300">
              <ShieldCheck size={28} />
            </div>
            <div>
              <h3 className="font-bold text-xl mb-1">Sigortalı Taşıma</h3>
              <p className="text-sm text-slate-300">AXA Sigorta güvencesi</p>
            </div>
          </div>
          <div className="flex items-center gap-5 text-white group cursor-default">
             <div className="p-4 bg-emerald-500 rounded-2xl text-white shadow-lg shadow-emerald-500/30 group-hover:scale-110 transition-transform duration-300">
              <Clock size={28} />
            </div>
            <div>
              <h3 className="font-bold text-xl mb-1">Zamanında Teslim</h3>
              <p className="text-sm text-slate-300">Söz verdiğimiz saatte</p>
            </div>
          </div>
        </div>
      </div>

      {/* Slider Controls */}
      <div className="absolute bottom-10 right-10 flex gap-3 z-20">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            className={`h-2 rounded-full transition-all duration-500 ${
              idx === currentSlide ? 'bg-accent-500 w-12' : 'bg-white/30 w-3 hover:bg-white/80'
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;