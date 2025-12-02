import { useState, useEffect } from 'react';
import { Search, Filter, Heart, ShoppingCart } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback.tsx';
import Data from '../data.json';
import AOS from 'aos';
import 'aos/dist/aos.css';

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  description: string;
}

const products: Product[] = Data

const categories = ['All', ...new Set(Data.map((product: any) => product.category))];

export function ProductCatalog() {
  useEffect(() => {
    AOS.init({ duration: 700, once: true });
  }, []);

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [favorites, setFavorites] = useState<number[]>([]);

  const filteredProducts = products.filter((product) => {
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const toggleFavorite = (productId: number) => {
    setFavorites((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const handleWhatsAppOrder = (product: Product) => {
    const message = `Hi! I'm interested in ordering ${product.name} - ${formatPrice(product.price)}`;
    window.open(`https://wa.me/6281545941520?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="max-w-7xl mx-auto" data-aos="fade-up">
      <div className="text-center mb-12" data-aos="fade-down" data-aos-delay="50">
        <h2 className="text-gray-900 mb-4">Our Product Catalog</h2>
        <p className="text-gray-600">Browse our wide selection of quality products</p>
      </div>

      <div className="mb-8 space-y-4" data-aos="fade-right" data-aos-delay="100">
        <div className="relative" data-aos="fade-left" data-aos-delay="150">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-2" data-aos="fade-up" data-aos-delay="200">
          <Filter className="w-5 h-5 text-gray-600 flex-shrink-0" />
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
                selectedCategory === category
                  ? 'bg-blue-500 text-white'
                  : 'bg-white text-gray-600 border border-gray-200 hover:border-blue-500'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" data-aos="fade-up" data-aos-delay="250">
        {filteredProducts.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow overflow-hidden group"
          >
            <div className="relative overflow-hidden">
              <ImageWithFallback
                src={product.image}
                alt={product.name}
                className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <button
                onClick={() => toggleFavorite(product.id)}
                className="absolute top-4 right-4 p-2 bg-white rounded-full shadow-md hover:scale-110 transition-transform"
              >
                <Heart
                  className={`w-5 h-5 ${
                    favorites.includes(product.id)
                      ? 'fill-red-500 text-red-500'
                      : 'text-gray-400'
                  }`}
                />
              </button>
              <div className="absolute top-4 left-4 px-3 py-1 bg-blue-500 text-white text-sm rounded-full">
                {product.category}
              </div>
            </div>

            <div className="p-6">
              <h3 className="text-gray-900 mb-2">{product.name}</h3>
              <p className="text-gray-600 text-sm mb-4">{product.description}</p>
              <div className="text-blue-600 mb-4">{formatPrice(product.price)}</div>
              
              <button
                onClick={() => handleWhatsAppOrder(product)}
                className="w-full flex items-center justify-center gap-2 bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors cursor-pointer"
              >
                <ShoppingCart className="w-4 h-4" />
                Order via WhatsApp
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-12 text-gray-500" data-aos="fade-up" data-aos-delay="300">
          No products found matching your criteria.
        </div>
      )}
    </div>
  );
}
