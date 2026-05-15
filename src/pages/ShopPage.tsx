import { motion } from 'motion/react';
import { PRODUCTS } from '../constants';
import { ShoppingCart, Check, Star, ArrowLeft, Filter, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';

import { useInquiry } from '../context/InquiryContext';

export default function ShopPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');
  const { openInquiry } = useInquiry();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const categories = ['All', 'Split Unit', 'Floor Standing', 'Window Unit', 'Cassette Unit', 'Ducted System'];
  
  const filteredProducts = PRODUCTS.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         p.brand.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeFilter === 'All' || p.type === activeFilter;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <Link to="/" className="inline-flex items-center gap-2 text-brand-accent font-bold hover:gap-3 transition-all mb-8 group">
            <ArrowLeft size={20} />
            Back to Home
          </Link>
          
          <h1 className="text-5xl md:text-7xl font-display font-medium text-brand-primary mb-6">
            Elite <span className="text-brand-accent italic">Cooling Systems.</span>
          </h1>
          <p className="text-gray-500 max-w-2xl text-lg mb-12">
            Premium air conditioning units curated for durability and performance. Includes professional installation by Arccubed expert engineers.
          </p>

          <div className="flex flex-col md:flex-row gap-6 items-center justify-between bg-white p-4 rounded-[2rem] shadow-sm border border-gray-100">
            <div className="relative w-full md:w-96">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="Search models or brands..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-transparent rounded-xl focus:border-brand-accent focus:bg-white outline-none transition-all"
              />
            </div>

            <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 w-full md:w-auto scrollbar-hide">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveFilter(cat)}
                  className={`px-5 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition-all ${
                    activeFilter === cat 
                    ? 'bg-brand-primary text-white shadow-lg shadow-brand-primary/20' 
                    : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.05 }}
              className="group bg-white rounded-[2.5rem] p-8 border border-gray-100 hover:shadow-2xl hover:shadow-brand-accent/5 transition-all duration-500 flex flex-col"
            >
              <div className="relative aspect-[4/3] mb-8 overflow-hidden rounded-3xl bg-gray-50">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 bg-brand-orange text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">
                  Premium Quality
                </div>
              </div>

              <div className="mb-6 flex justify-between items-start">
                <div>
                  <div className="text-brand-accent text-xs font-bold tracking-widest uppercase mb-1">{product.brand}</div>
                  <h4 className="text-2xl font-display font-medium text-brand-primary">{product.name}</h4>
                  <div className="text-sm text-gray-400 mt-1">{product.type}</div>
                </div>
                <div className="text-2xl font-bold text-brand-primary">{product.price}</div>
              </div>

              <div className="space-y-3 mb-8 flex-grow">
                {product.features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-3 text-sm text-gray-600">
                    <div className="w-5 h-5 rounded-full bg-brand-accent/10 flex items-center justify-center text-brand-accent">
                      <Check size={12} />
                    </div>
                    {feature}
                  </div>
                ))}
              </div>

              <button 
                onClick={() => openInquiry(`Order & Installation: ${product.name}`)}
                className="w-full py-4 bg-brand-primary text-white rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-brand-accent transition-all transform active:scale-[0.98] shadow-xl shadow-brand-primary/10"
              >
                <ShoppingCart size={20} />
                Order & Setup
              </button>
            </motion.div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-20 bg-white rounded-[3rem] border border-dashed border-gray-200">
            <div className="text-gray-300 mb-4 flex justify-center">
              <Search size={64} strokeWidth={1} />
            </div>
            <h3 className="text-2xl font-display font-medium text-brand-primary mb-2">No matching units found</h3>
            <p className="text-gray-400">Try adjusting your filters or search keywords.</p>
            <button 
              onClick={() => { setSearchTerm(''); setActiveFilter('All'); }}
              className="mt-6 text-brand-accent font-bold underline"
            >
              Clear all filters
            </button>
          </div>
        )}

        <div className="mt-20 flex flex-col md:flex-row items-center justify-between p-10 rounded-[3rem] bg-brand-primary text-white gap-8 overflow-hidden relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-accent/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
          <div className="relative flex items-center gap-8">
            <div className="w-20 h-20 rounded-3xl bg-brand-accent flex items-center justify-center text-white shrink-0 shadow-2xl">
              <Star size={40} fill="currentColor" />
            </div>
            <div>
              <h5 className="text-3xl font-display font-medium mb-2">Corporate Procurement</h5>
              <p className="text-gray-400 max-w-md">B2B cooling solutions for offices, hotels, and industrial complexes. Personalized bulk quotations.</p>
            </div>
          </div>
          <button 
            onClick={() => openInquiry('Corporate Procurement Request')}
            className="relative px-10 py-5 bg-white text-brand-primary rounded-[1.5rem] font-bold hover:bg-brand-accent hover:text-white transition-all shadow-xl"
          >
            Get Corporate Pricing
          </button>
        </div>
      </div>
    </div>
  );
}
