import { useEffect } from 'react';
import { ArrowRight, Star } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { ImageWithFallback } from './figma/ImageWithFallback.tsx';
import AOS from 'aos';
import 'aos/dist/aos.css';

export function Hero() {
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  const handleWhatsAppClick = () => {
    window.open('https://wa.me/6281234567890?text=Hello', '_blank');
  };

  const scrollToProducts = () => {
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6" data-aos="fade-up">
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full" data-aos="zoom-in" data-aos-delay="100">
              <Star className="w-4 h-4 fill-current" />
              <span className="text-sm">Trusted by 1000+ Customers</span>
            </div>
            
            <h1 className="text-gray-900" data-aos="fade-up" data-aos-delay="200">
              Quality Products for Your Business Needs
            </h1>
            
            <p className="text-gray-600" data-aos="fade-up" data-aos-delay="300">
              We provide high-quality products and exceptional service to help your business grow. 
              Get instant quotes, browse our catalog, and connect with us directly via WhatsApp.
            </p>

            <div className="flex flex-wrap gap-4" data-aos="fade-up" data-aos-delay="400">
              <button 
                onClick={scrollToProducts}
                className="flex items-center gap-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-3 rounded-lg hover:shadow-lg transition-shadow cursor-pointer"
              >
                Browse Products
                <ArrowRight className="w-5 h-5" />
              </button>
              
              <button 
                onClick={handleWhatsAppClick}
                className="flex items-center gap-2 bg-green-500 text-white px-6 py-3 rounded-lg hover:shadow-lg transition-shadow cursor-pointer"
              >
                <FaWhatsapp className="w-5 h-5" />
                Chat on WhatsApp
              </button>
            </div>

            <div className="flex gap-8 pt-8 border-t border-gray-200" data-aos="fade-up" data-aos-delay="500">
              <div>
                <div className="text-blue-600">1000+</div>
                <div className="text-gray-600 text-sm">Happy Clients</div>
              </div>
              <div>
                <div className="text-blue-600">500+</div>
                <div className="text-gray-600 text-sm">Products</div>
              </div>
              <div>
                <div className="text-blue-600">24/7</div>
                <div className="text-gray-600 text-sm">Support</div>
              </div>
            </div>
          </div>

          <div className="relative" data-aos="fade-left" data-aos-delay="200">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-3xl transform rotate-6"></div>
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1553531384-cc64ac80f931?w=800&h=600&fit=crop"
              alt="Business products"
              className="relative rounded-3xl shadow-2xl w-full h-auto"
            />
          </div>
        </div>
      </div>
    </div>
  );
}