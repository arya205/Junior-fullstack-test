import { useEffect } from 'react';
import { Mail, MapPin, Phone, Clock } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import AOS from 'aos';
import 'aos/dist/aos.css';

export function Contact() {
  useEffect(() => {
    AOS.init({ duration: 700, once: true });
  }, []);

  const contactInfo = [
    {
      icon: Phone,
      title: 'Phone',
      value: '+62 812-3456-7890',
      link: 'tel:+6281234567890',
    },
    {
      icon: Mail,
      title: 'Email',
      value: 'info@gmail.com',
      link: 'mailto:info@gmail.com',
    },
    {
      icon: MapPin,
      title: 'Address',
      value: 'Jl. Contoh No. 123, Jakarta, Indonesia',
      link: 'https://maps.google.com',
    },
    {
      icon: Clock,
      title: 'We are open at',
      value: 'Mon-Sat: 9:00 AM - 6:00 PM',
      link: null,
    },
  ];

  const handleWhatsAppClick = () => {
    window.open('https://wa.me/6281234567890?text=Hello, I have a question!', '_blank');
  };

  return (
    <div className="max-w-7xl mx-auto" data-aos="fade-up">
      <div className="text-center mb-12" data-aos="fade-down" data-aos-delay="50">
        <h2 className="text-gray-900 mb-4">Get In Touch</h2>
        <p className="text-gray-600">We'd love to hear from you. Contact us anytime!</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-6" data-aos="fade-right" data-aos-delay="100">
          {contactInfo.map((info, index) => {
            const Icon = info.icon;
            return (
              <div
                key={index}
                className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-sm"
                data-aos="fade-up"
                data-aos-delay={index * 80}
              >
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Icon className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <h4 className="text-gray-900 mb-1">{info.title}</h4>
                  {info.link ? (
                    <a
                      href={info.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 hover:underline"
                    >
                      {info.value}
                    </a>
                  ) : (
                    <p className="text-gray-600">{info.value}</p>
                  )}
                </div>
              </div>
            );
          })}

          <div
            className="p-6 bg-gradient-to-br from-green-500 to-green-600 rounded-xl text-white"
            data-aos="zoom-in"
            data-aos-delay="400"
          >
            <h3 className="mb-2">Quick Contact via WhatsApp</h3>
            <p className="mb-4 text-green-50">
              Get instant response! Click below to chat with us on WhatsApp
            </p>
            <button
              onClick={handleWhatsAppClick}
              className="flex items-center gap-2 bg-white text-green-600 px-6 py-3 cursor-pointer rounded-lg hover:bg-green-50 transition-colors"
            >
              <FaWhatsapp className="w-5 h-5" />
              Open WhatsApp Chat
            </button>
          </div>
        </div>

        <div
          className="bg-white p-8 rounded-xl shadow-lg"
          data-aos="fade-left"
          data-aos-delay="100"
        >
          <h3 className="text-gray-900 mb-6">Send us a message</h3>
          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget);
              const message = `Name: ${formData.get('name')}\nEmail: ${formData.get('email')}\nPhone: ${formData.get('phone')}\n\nMessage:\n${formData.get('message')}`;
              window.open(`https://wa.me/6281234567890?text=${encodeURIComponent(message)}`, '_blank');
            }}
          >
            <div data-aos="fade-up" data-aos-delay="150">
              <label className="block text-gray-700 mb-2">Name</label>
              <input
                type="text"
                name="name"
                required
                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                placeholder="Your name"
              />
            </div>

            <div data-aos="fade-up" data-aos-delay="200">
              <label className="block text-gray-700 mb-2">Email</label>
              <input
                type="email"
                name="email"
                required
                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                placeholder="your@email.com"
              />
            </div>

            <div data-aos="fade-up" data-aos-delay="250">
              <label className="block text-gray-700 mb-2">Phone</label>
              <input
                type="tel"
                name="phone"
                required
                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                placeholder="+62 812-xxxx-xxxx"
              />
            </div>

            <div data-aos="fade-up" data-aos-delay="300">
              <label className="block text-gray-700 mb-2">Message</label>
              <textarea
                name="message"
                required
                rows={4}
                className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none resize-none"
                placeholder="How can we help you?"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r cursor-pointer from-blue-500 to-purple-600 text-white px-6 py-3 rounded-lg hover:shadow-lg transition-shadow"
              data-aos="fade-up"
              data-aos-delay="350"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}