import { useEffect } from 'react';
import { Zap, Shield, Headphones, Truck, Award, Clock } from 'lucide-react';
import AOS from 'aos';
import 'aos/dist/aos.css';

const features = [
  {
    icon: Zap,
    title: 'Fast Delivery',
    description: 'Get your products delivered within 1-3 business days',
    color: 'bg-yellow-100 text-yellow-600',
  },
  {
    icon: Shield,
    title: 'Quality Guarantee',
    description: 'All products come with quality assurance and warranty',
    color: 'bg-blue-100 text-blue-600',
  },
  {
    icon: Headphones,
    title: '24/7 Support',
    description: 'Our customer service team is always ready to help',
    color: 'bg-purple-100 text-purple-600',
  },
  {
    icon: Truck,
    title: 'Free Shipping',
    description: 'Free shipping for orders above Rp 5,000,000',
    color: 'bg-green-100 text-green-600',
  },
  {
    icon: Award,
    title: 'Best Price',
    description: 'Competitive pricing with special discounts for bulk orders',
    color: 'bg-red-100 text-red-600',
  },
  {
    icon: Clock,
    title: 'Quick Response',
    description: 'Get instant quotes and fast response via WhatsApp',
    color: 'bg-indigo-100 text-indigo-600',
  },
];

export function Features() {
  useEffect(() => {
    AOS.init({ duration: 700, once: true });
  }, []);

  return (
    <div className="max-w-7xl mx-auto" data-aos="fade-up">
      <div className="text-center mb-12" data-aos="fade-down" data-aos-delay="50">
        <h2 className="text-gray-900 mb-4">Why Choose Us</h2>
        <p className="text-gray-600">We provide the best service for your business needs</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg transition-shadow group"
              data-aos="zoom-in"
              data-aos-delay={index * 80}
            >
              <div className={`w-12 h-12 ${feature.color} rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <Icon className="w-6 h-6" />
              </div>
              <h3 className="text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
