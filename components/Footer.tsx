import React from 'react';
import { Truck, Phone, Mail, MapPin, Instagram, Facebook, Twitter } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-slate-900 text-slate-300 pt-20 pb-10 border-t border-slate-800">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand */}
          <div className="space-y-6">
            <div className="flex items-center gap-2 text-white">
              <div className="bg-primary-600 p-2 rounded-lg">
                <Truck size={24} />
              </div>
              <span className="text-2xl font-bold tracking-tight">ROTAREX</span>
            </div>
            <p className="text-slate-400 leading-relaxed">
              Yılların verdiği tecrübe ile eşyalarınızı değil, hayatınızı taşıyoruz. 
              Güven, hız ve kalite Rotarex Nakliyat'ın temel prensibidir.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 bg-slate-800 rounded-full hover:bg-primary-600 hover:text-white transition-colors"><Instagram size={20} /></a>
              <a href="#" className="p-2 bg-slate-800 rounded-full hover:bg-primary-600 hover:text-white transition-colors"><Facebook size={20} /></a>
              <a href="#" className="p-2 bg-slate-800 rounded-full hover:bg-primary-600 hover:text-white transition-colors"><Twitter size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Hızlı Erişim</h4>
            <ul className="space-y-3">
              <li><a href="#home" className="hover:text-primary-400 transition-colors">Ana Sayfa</a></li>
              <li><a href="#about" className="hover:text-primary-400 transition-colors">Kurumsal</a></li>
              <li><a href="#services" className="hover:text-primary-400 transition-colors">Hizmetlerimiz</a></li>
              <li><a href="#testimonials" className="hover:text-primary-400 transition-colors">Müşteri Yorumları</a></li>
              <li><a href="#contact" className="hover:text-primary-400 transition-colors">İletişim</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Hizmetler</h4>
            <ul className="space-y-3">
              <li><a href="#" className="hover:text-primary-400 transition-colors">Evden Eve Nakliyat</a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors">Ofis Taşımacılığı</a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors">Eşya Depolama</a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors">Parça Eşya Taşıma</a></li>
              <li><a href="#" className="hover:text-primary-400 transition-colors">Asansörlü Nakliyat</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">İletişim</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="text-primary-500 shrink-0 mt-1" size={20} />
                <span>Atatürk Mah. Nakliyeciler Sitesi A Blok No:12, Kadıköy / İstanbul</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-primary-500 shrink-0" size={20} />
                <span>+90 216 123 45 67</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-primary-500 shrink-0" size={20} />
                <span>info@rotarexnakliyat.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500">
          <p>&copy; {new Date().getFullYear()} Rotarex Nakliyat. Tüm hakları saklıdır.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">Gizlilik Politikası</a>
            <a href="#" className="hover:text-white">Kullanım Şartları</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;