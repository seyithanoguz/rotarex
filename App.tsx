import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import AIQuote from './components/AIQuote';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-primary-500 selection:text-white font-sans">
      <Header />
      <main>
        <Hero />
        <Services />
        {/* Features section inserted as a smaller banner for better flow */}
        <section className="bg-primary-600 py-16 text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
          <div className="container mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center relative z-10">
             <div className="p-4 rounded-xl hover:bg-white/10 transition-colors cursor-default">
               <div className="text-4xl md:text-5xl font-extrabold mb-2 tracking-tight">15+</div>
               <div className="text-primary-100 font-medium">Yıllık Tecrübe</div>
             </div>
             <div className="p-4 rounded-xl hover:bg-white/10 transition-colors cursor-default">
               <div className="text-4xl md:text-5xl font-extrabold mb-2 tracking-tight">10k+</div>
               <div className="text-primary-100 font-medium">Mutlu Müşteri</div>
             </div>
             <div className="p-4 rounded-xl hover:bg-white/10 transition-colors cursor-default">
               <div className="text-4xl md:text-5xl font-extrabold mb-2 tracking-tight">81</div>
               <div className="text-primary-100 font-medium">İle Hizmet</div>
             </div>
             <div className="p-4 rounded-xl hover:bg-white/10 transition-colors cursor-default">
               <div className="text-4xl md:text-5xl font-extrabold mb-2 tracking-tight">25</div>
               <div className="text-primary-100 font-medium">Son Model Araç</div>
             </div>
          </div>
        </section>
        <AIQuote />
        <Testimonials />
        
        {/* Contact CTA before Footer */}
        <section className="py-24 bg-slate-100 relative">
           <div className="container mx-auto px-6 max-w-5xl">
             <div className="bg-white rounded-[2.5rem] p-10 md:p-16 shadow-2xl shadow-slate-200/50 text-center border border-slate-100 relative overflow-hidden">
                {/* Decorative circles */}
                <div className="absolute top-0 left-0 w-32 h-32 bg-primary-100 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
                <div className="absolute bottom-0 right-0 w-32 h-32 bg-accent-100 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
                
                <div className="relative z-10">
                  <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6">Taşınmaya Hazır mısınız?</h2>
                  <p className="text-slate-600 mb-10 max-w-2xl mx-auto text-lg leading-relaxed">
                    Profesyonel ekibimiz ve geniş araç filomuzla size en iyi hizmeti sunmak için bekliyoruz. 
                    Hemen arayın veya WhatsApp üzerinden iletişime geçin.
                  </p>
                  <div className="flex flex-col sm:flex-row justify-center gap-5">
                    <button className="bg-primary-600 hover:bg-primary-700 text-white px-10 py-4 rounded-2xl font-bold text-lg shadow-xl shadow-primary-500/30 transition-all hover:-translate-y-1 hover:shadow-primary-600/40">
                      +90 555 123 45 67
                    </button>
                    <button className="bg-white border-2 border-slate-200 hover:border-green-500 hover:text-green-600 text-slate-700 px-10 py-4 rounded-2xl font-bold text-lg transition-all hover:-translate-y-1 hover:shadow-lg">
                      Whatsapp Hattı
                    </button>
                  </div>
                </div>
             </div>
           </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default App;