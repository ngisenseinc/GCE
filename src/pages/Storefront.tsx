import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Search, Filter, ShoppingCart, ShieldCheck, Truck, MessageCircle, RefreshCw } from 'lucide-react';
import { useStore } from '../store/useStore';

export function Storefront() {
  const { products, addToCart } = useStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [timeLeft, setTimeLeft] = useState({ hours: 8, minutes: 47, seconds: 0 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const categories = ['All', ...Array.from(new Set(products.map(p => p.category)))];

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <Helmet>
        <title>Gods Choice Enterprise | Premium Auto Parts & Accessories</title>
        <meta name="description" content="Shop premium auto parts, brakes, engine components, and accessories. Fast WhatsApp checkout and delivery." />
      </Helmet>

      {/* Hero Section */}
      <div className="bg-black text-white py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 opacity-30 bg-[url('https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?q=80&w=1920&auto=format&fit=crop')] bg-cover bg-center" />
        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4">
            Gods Choice <br className="hidden md:block" />
            <span className="text-red-600">Enterprise</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-8">
            Find the exact parts you need. Order directly via WhatsApp for instant support and fast delivery.
          </p>
          
          {/* Search Bar */}
          <div className="max-w-xl mx-auto relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              className="block w-full pl-10 pr-3 py-4 border border-transparent rounded-lg leading-5 bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-red-600 sm:text-lg shadow-lg"
              placeholder="Search for parts, brands, or categories..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Categories */}
        <div className="flex items-center gap-4 mb-8 overflow-x-auto pb-2 scrollbar-hide">
          <Filter className="w-5 h-5 text-gray-500 flex-shrink-0" />
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                selectedCategory === category 
                  ? 'bg-red-600 text-white' 
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-xl text-gray-500">No products found matching your criteria.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map(product => (
              <div key={product.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow group flex flex-col">
                <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {product.stock < 10 && product.stock > 0 && (
                    <div className="absolute top-2 left-2 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded">
                      Only {product.stock} left!
                    </div>
                  )}
                  {product.stock === 0 && (
                    <div className="absolute top-2 left-2 bg-gray-800 text-white text-xs font-bold px-2 py-1 rounded">
                      Out of Stock
                    </div>
                  )}
                </div>
                
                <div className="p-5 flex flex-col flex-1">
                  <div className="text-xs text-red-600 font-semibold uppercase tracking-wider mb-1">
                    {product.category}
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-1">{product.name}</h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2 flex-1">{product.description}</p>
                  
                  <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-100">
                    <span className="text-2xl font-black text-gray-900">GH₵ {product.price.toFixed(2)}</span>
                    <button
                      onClick={() => addToCart(product)}
                      disabled={product.stock === 0}
                      className={`p-3 rounded-full flex items-center justify-center transition-colors ${
                        product.stock === 0 
                          ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                          : 'bg-black text-white hover:bg-red-600'
                      }`}
                      aria-label="Add to cart"
                    >
                      <ShoppingCart className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Promo Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="bg-black rounded-3xl overflow-hidden flex flex-col md:flex-row relative">
          <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=1920&auto=format&fit=crop')] bg-cover bg-center mix-blend-luminosity" />
          <div className="p-8 md:p-12 relative z-10 flex-1 flex flex-col justify-center">
            <span className="text-red-500 font-bold tracking-wider uppercase text-sm mb-2">Flash Deal — Limited Time</span>
            <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-4 leading-tight">
              Lighting Clearance <br />Sale. Don't Miss Out.
            </h2>
            <p className="text-gray-300 mb-8 max-w-md">
              All headlights, fog lights and tail lights at slashed prices. Stock is moving fast — grab yours now.
            </p>
            <div className="flex gap-4 mb-8">
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-3 text-center min-w-[70px]">
                <span className="block text-2xl font-bold text-white">{String(timeLeft.hours).padStart(2, '0')}</span>
                <span className="text-[10px] uppercase tracking-wider text-gray-400">Hours</span>
              </div>
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-3 text-center min-w-[70px]">
                <span className="block text-2xl font-bold text-white">{String(timeLeft.minutes).padStart(2, '0')}</span>
                <span className="text-[10px] uppercase tracking-wider text-gray-400">Mins</span>
              </div>
              <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-3 text-center min-w-[70px]">
                <span className="block text-2xl font-bold text-white">{String(timeLeft.seconds).padStart(2, '0')}</span>
                <span className="text-[10px] uppercase tracking-wider text-gray-400">Secs</span>
              </div>
            </div>
            <div>
              <button className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-full font-bold transition-colors">
                Shop the Sale &rarr;
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Brands Section */}
      <div className="bg-white py-16 border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-8">Compatible with All Major Brands</h3>
          <div className="flex flex-wrap justify-center gap-3 md:gap-4">
            {['Toyota', 'Honda', 'Nissan', 'Hyundai', 'Kia', 'Volkswagen', 'Ford', 'Mercedes-Benz', 'BMW', 'Mitsubishi'].map(brand => (
              <span key={brand} className="px-6 py-3 rounded-full border border-gray-200 text-gray-700 font-semibold hover:border-red-600 hover:text-red-600 hover:bg-red-50 transition-all cursor-pointer">
                {brand}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Why Choose Us */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <span className="text-red-600 font-bold tracking-wider uppercase text-sm">Why Choose Us</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-2">The Gods Choice Difference</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="text-center p-6 rounded-2xl border border-gray-100 bg-white hover:shadow-xl hover:border-red-100 transition-all">
            <div className="w-16 h-16 mx-auto bg-red-50 rounded-2xl flex items-center justify-center mb-6 border border-red-100">
              <ShieldCheck className="w-8 h-8 text-red-600" />
            </div>
            <h4 className="text-lg font-bold text-gray-900 mb-3">Genuine Quality</h4>
            <p className="text-gray-600 text-sm leading-relaxed">Every part is sourced from trusted suppliers and vetted for quality and fitment before hitting our shelves.</p>
          </div>
          <div className="text-center p-6 rounded-2xl border border-gray-100 bg-white hover:shadow-xl hover:border-red-100 transition-all">
            <div className="w-16 h-16 mx-auto bg-red-50 rounded-2xl flex items-center justify-center mb-6 border border-red-100">
              <Truck className="w-8 h-8 text-red-600" />
            </div>
            <h4 className="text-lg font-bold text-gray-900 mb-3">Same-Day Dispatch</h4>
            <p className="text-gray-600 text-sm leading-relaxed">In-stock orders placed before 2PM are dispatched the same day across Accra and surroundings.</p>
          </div>
          <div className="text-center p-6 rounded-2xl border border-gray-100 bg-white hover:shadow-xl hover:border-red-100 transition-all">
            <div className="w-16 h-16 mx-auto bg-red-50 rounded-2xl flex items-center justify-center mb-6 border border-red-100">
              <MessageCircle className="w-8 h-8 text-red-600" />
            </div>
            <h4 className="text-lg font-bold text-gray-900 mb-3">Expert Advice</h4>
            <p className="text-gray-600 text-sm leading-relaxed">Not sure which part fits your car? Our knowledgeable team is ready on WhatsApp to guide you.</p>
          </div>
          <div className="text-center p-6 rounded-2xl border border-gray-100 bg-white hover:shadow-xl hover:border-red-100 transition-all">
            <div className="w-16 h-16 mx-auto bg-red-50 rounded-2xl flex items-center justify-center mb-6 border border-red-100">
              <RefreshCw className="w-8 h-8 text-red-600" />
            </div>
            <h4 className="text-lg font-bold text-gray-900 mb-3">Easy Returns</h4>
            <p className="text-gray-600 text-sm leading-relaxed">Bought the wrong part? We offer hassle-free returns and exchanges within 7 days — no questions asked.</p>
          </div>
        </div>
      </div>

      {/* Newsletter */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="bg-gradient-to-br from-red-50 to-white border border-red-100 rounded-3xl p-8 md:p-16 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">Get Deals Before Anyone Else</h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-8">Subscribe to our newsletter and get exclusive offers, new arrival alerts, and restocking notifications straight to your inbox.</p>
          <form className="max-w-md mx-auto flex flex-col sm:flex-row gap-3" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Enter your email address..." 
              className="flex-1 px-6 py-4 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent"
              required
            />
            <button type="submit" className="bg-black hover:bg-red-600 text-white px-8 py-4 rounded-full font-bold transition-colors whitespace-nowrap">
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-black text-white py-12 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              Gods Choice <span className="text-red-600">Enterprise</span>
            </h3>
            <p className="text-gray-400">
              Your trusted source for premium auto parts and accessories. Fast delivery and expert support via WhatsApp.
            </p>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-red-600 transition-colors">Home</a></li>
              <li><a href="#" className="hover:text-red-600 transition-colors">Shop All</a></li>
              <li><a href="#" className="hover:text-red-600 transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-red-600 transition-colors">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-4">Contact Us</h4>
            <ul className="space-y-2 text-gray-400">
              <li>Email: support@godschoiceenterprise.com</li>
              <li>Phone: +233 00 000 0000</li>
              <li>Address: Ring Road Central, Accra, Ghana</li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-gray-800 text-center text-gray-500">
          <p>&copy; {new Date().getFullYear()} Gods Choice Enterprise. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
