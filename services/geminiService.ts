import { GoogleGenAI, Type } from "@google/genai";

// Initialize Gemini Client
// Note: In a real production app, ensure API_KEY is set securely.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getMovingEstimate = async (details: string): Promise<string> => {
  try {
    const model = 'gemini-2.5-flash';
    
    const prompt = `
      Sen profesyonel bir evden eve nakliyat eksperi gibi davran.
      Kullanıcı sana taşınma detaylarını verecek.
      Sen de şu başlıklar altında Türkçe, kısa ve net bir özet çıkar:
      1. Tahmini Eşya Hacmi (m3 veya oda sayısı cinsinden yorumla)
      2. Önerilen Araç Tipi (Kamyonet, 6 teker, 10 teker vb.)
      3. Paketleme ve Hazırlık İçin 3 Önemli İpucu
      
      Kullanıcı Detayı: "${details}"
      
      Cevabı HTML formatında değil, sadece düzgün okunabilir metin olarak ver.
      Semboller ve maddeler kullanarak görsel olarak güzel bir format oluştur.
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
    });

    return response.text || "Üzgünüz, şu an bir tahmin oluşturulamadı.";
  } catch (error) {
    console.error("AI Estimate Error:", error);
    return "Sistem yoğunluğu nedeniyle şu an otomatik ekspertiz yapamıyoruz. Lütfen formu doldurun, biz sizi arayalım.";
  }
};