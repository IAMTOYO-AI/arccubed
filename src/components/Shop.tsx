import { motion } from 'motion/react';
import { PRODUCTS } from '../constants';
import { ShoppingCart, Star, Check, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useInquiry } from '../context/InquiryContext';

export default function Shop() {
  const { openInquiry } = useInquiry();
  return (
    <section id="shop" className="py-24 bg-brand-primary dark:bg-white/[0.02] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6 text-left">
          <div className="max-w-3xl">
            <h2 className="text-brand-orange font-semibold tracking-[0.2em] uppercase text-xs mb-4">Premium AC Sales</h2>
            <h3 className="text-4xl md:text-5xl font-display font-medium mb-6 leading-tight">
              Engineered Cooling for <span className="text-brand-accent italic">Maximum Comfort.</span>
            </h3>
          </div>
          <Link to="/shop" className="flex items-center gap-2 px-6 py-3 border border-white/20 dark:border-white/10 rounded-full hover:bg-white hover:text-brand-primary transition-all font-bold text-sm tracking-widest group">
            VISIT FULL SHOP
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {PRODUCTS.slice(0, 3).map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: idx * 0.1 }}
              className="group bg-white/5 dark:bg-white/[0.05] border border-white/10 dark:border-white/5 rounded-3xl p-8 hover:bg-white/10 transition-all duration-500 relative flex flex-col"
            >
              <div className="relative aspect-[4/3] mb-8 overflow-hidden rounded-2xl">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 bg-brand-orange text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">
                  Best Seller
                </div>
              </div>

              <div className="mb-6 flex justify-between items-start">
                <div>
                  <div className="text-brand-accent text-xs font-bold tracking-widest uppercase mb-1">{product.brand}</div>
                  <h4 className="text-2xl font-display font-medium">{product.name}</h4>
                  <div className="text-sm text-gray-400 mt-1">{product.type}</div>
                </div>
                <div className="text-2xl font-bold text-white">{product.price}</div>
              </div>

              <div className="space-y-3 mb-8 flex-grow">
                {product.features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-3 text-sm text-gray-300">
                    <div className="w-5 h-5 rounded-full bg-brand-accent/20 flex items-center justify-center text-brand-accent">
                      <Check size={12} />
                    </div>
                    {feature}
                  </div>
                ))}
              </div>

              <button 
                onClick={() => openInquiry(`Order for Installation: ${product.name}`)}
                className="w-full py-4 bg-white text-brand-primary rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-brand-accent hover:text-white transition-all transform active:scale-[0.98]"
              >
                <ShoppingCart size={20} />
                Order for Installation
              </button>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 flex flex-col md:flex-row items-center justify-between p-8 rounded-3xl bg-brand-accent/10 border border-brand-accent/20 gap-8">
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 rounded-2xl bg-brand-accent flex items-center justify-center text-white">
              <Star size={32} fill="currentColor" />
            </div>
            <div>
              <h5 className="text-xl font-bold mb-1">Corporate Solutions</h5>
              <p className="text-gray-400 text-sm">Bulk AC procurement and central cooling for offices.</p>
            </div>
          </div>
          <button 
            onClick={() => openInquiry('Bulk Pricing Request')}
            className="px-8 py-4 border-2 border-white/20 rounded-2xl font-bold hover:bg-white hover:text-brand-primary transition-all"
          >
            Get Bulk Pricing
          </button>
        </div>
      </div>
    </section>
  );
}
