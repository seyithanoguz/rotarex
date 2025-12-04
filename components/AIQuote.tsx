import React, { useState } from 'react';
import { Sparkles, Loader2, Bot } from 'lucide-react';
import { getMovingEstimate } from '../services/geminiService';

const AIQuote: React.FC = () => {
  const [details, setDetails] = useState('');
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleEstimate = async () => {
    if (!details.trim()) return;
    
    setLoading(true);
    setResult(null);
    try {
      const aiResponse = await getMovingEstimate(details);
      setResult(aiResponse);
    } catch (err) {
      setResult("Bir hata oluştu. Lütfen daha sonra tekrar deneyin.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="ai-quote" className="py-24 relative overflow-hidden">
      {/* Deep Dark Background with Mesh Gradients */}
      <div className="absolute inset-0 bg-slate-900 z-0">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary-600/20 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent-600/20 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 items-start">
          
          {/* Left Content */}
          <div className="lg:w-1/2 text-white pt-8">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-400/20 text-indigo-300 text-sm font-medium mb-8 backdrop-blur-md">
              <Bot size={16} />
              <span className="animate-pulse">Yapay Zeka Destekli Ekspertiz</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight tracking-tight">
              Taşınma Planınızı <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 via-primary-200 to-accent-300">
                Saniyeler İçinde
              </span> Oluşturun
            </h2>
            <p className="text-slate-300 text-lg mb-10 leading-relaxed max-w-xl">
              Rotarex AI teknolojisi ile taşınma detaylarınızı yazın, yapay zeka size anında tahmini hacim, araç önerisi ve paketleme ipuçları sunsun.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-start gap-5 group">
                <div className="w-12 h-12 rounded-2xl bg-slate-800 border border-slate-700 flex items-center justify-center text-white font-bold text-xl group-hover:bg-primary-600 group-hover:border-primary-500 transition-colors shadow-lg">1</div>
                <div>
                  <h4 className="font-bold text-xl text-white mb-1">Detayları Yazın</h4>
                  <p className="text-slate-400 leading-relaxed">Örn: "İstanbul Kadıköy'den Ankara Çankaya'ya 3+1 ev, 3. kattan 5. kata, asansör lazım."</p>
                </div>
              </div>
              <div className="flex items-start gap-5 group">
                <div className="w-12 h-12 rounded-2xl bg-slate-800 border border-slate-700 flex items-center justify-center text-white font-bold text-xl group-hover:bg-accent-500 group-hover:border-accent-400 transition-colors shadow-lg">2</div>
                <div>
                  <h4 className="font-bold text-xl text-white mb-1">Anında Analiz</h4>
                  <p className="text-slate-400 leading-relaxed">Yapay zeka eşya yoğunluğunu, araç tipini ve lojistik gereksinimleri saniyeler içinde hesaplar.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content - Interactive Card */}
          <div className="lg:w-1/2 w-full">
            <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl p-8 md:p-10 shadow-2xl relative overflow-hidden group">
              {/* Card Glow Effect */}
              <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary-500/20 rounded-full blur-3xl group-hover:bg-primary-500/30 transition-colors"></div>
              
              <div className="relative z-10">
                <label className="block text-white text-lg font-semibold mb-4">
                  Taşınma Detaylarınız
                </label>
                <div className="relative">
                  <textarea
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="Örn: 2+1 ev eşyası, beyaz eşyalar dahil. Salon takımı büyük. İstanbul'dan İzmir'e taşınacağız..."
                    className="w-full h-40 bg-slate-900/60 border border-slate-700 rounded-2xl p-6 text-white placeholder-slate-500 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none resize-none transition-all text-base leading-relaxed hover:bg-slate-900/80"
                  />
                  <div className="absolute bottom-4 right-4 text-xs text-slate-500 pointer-events-none">
                    AI Rotarex
                  </div>
                </div>
                
                <button
                  onClick={handleEstimate}
                  disabled={loading || !details}
                  className={`mt-6 w-full py-5 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 transition-all transform active:scale-[0.98] ${
                    loading || !details
                      ? 'bg-slate-700 text-slate-400 cursor-not-allowed'
                      : 'bg-gradient-to-r from-primary-600 to-primary-500 hover:from-primary-500 hover:to-primary-400 text-white shadow-xl hover:shadow-primary-500/30'
                  }`}
                >
                  {loading ? <Loader2 className="animate-spin" /> : <Sparkles size={20} />}
                  {loading ? 'Analiz Ediliyor...' : 'Yapay Zeka ile Analiz Et'}
                </button>

                {result && (
                  <div className="mt-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="bg-gradient-to-b from-slate-800/80 to-slate-900/80 border border-slate-700 rounded-2xl p-6 text-slate-200 text-sm leading-relaxed whitespace-pre-wrap shadow-inner relative overflow-hidden">
                      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-accent-500 to-primary-500"></div>
                      <h3 className="text-accent-400 font-bold mb-4 flex items-center gap-2 text-lg">
                        <Sparkles size={18} />
                        AI Analiz Sonucu
                      </h3>
                      {result}
                    </div>
                    <div className="mt-4 text-center">
                       <p className="text-xs text-slate-500 mb-2">Bu bir ön tahmindir. Kesin fiyat için ekibimiz sizi arayacaktır.</p>
                       <a href="#contact" className="text-primary-400 hover:text-white underline text-sm font-bold transition-colors">
                         Hemen Randevu Oluşturun
                       </a>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AIQuote;