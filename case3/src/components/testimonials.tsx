import { Star, Quote } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback.tsx';

const testimonials = [
  {
    id: 1,
    name: 'Budi Santoso',
    role: 'Business Owner',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop',
    rating: 5,
    text: 'Excellent service and high-quality products! The quote calculator feature makes it so easy to plan our orders. Highly recommended!',
  },
  {
    id: 2,
    name: 'Siti Rahayu',
    role: 'Procurement Manager',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop',
    rating: 5,
    text: 'Fast response via WhatsApp and competitive pricing. We have been ordering from them for 2 years and never disappointed.',
  },
  {
    id: 3,
    name: 'Ahmad Fauzi',
    role: 'Startup Founder',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop',
    rating: 5,
    text: 'The business hours indicator is very helpful! I know exactly when to contact them. Great modern website and easy to navigate.',
  },
];

export function Testimonials() {
  return (
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-gray-900 mb-4">What Our Customers Say</h2>
        <p className="text-gray-600">Don't just take our word for it</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {testimonials.map((testimonial) => (
          <div
            key={testimonial.id}
            className="bg-white p-6 rounded-xl shadow-sm hover:shadow-lg transition-shadow relative"
          >
            <Quote className="absolute top-6 right-6 w-10 h-10 text-blue-100" />
            
            <div className="flex items-center gap-4 mb-4">
              <ImageWithFallback
                src={testimonial.image}
                alt={testimonial.name}
                className="w-16 h-16 rounded-full object-cover"
              />
              <div>
                <h4 className="text-gray-900">{testimonial.name}</h4>
                <p className="text-gray-600 text-sm">{testimonial.role}</p>
              </div>
            </div>

            <div className="flex gap-1 mb-4">
              {Array.from({ length: testimonial.rating }).map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
              ))}
            </div>

            <p className="text-gray-600 relative z-10">{testimonial.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
