import { Facebook, Twitter, Instagram, Linkedin, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="bg-white dark:bg-brand-primary border-t border-gray-100 dark:border-white/10 pt-24 pb-12 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-4 gap-12 mb-20">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-8">
              <div className="bg-brand-primary dark:bg-brand-accent p-2 rounded">
                <span className="text-white font-display font-bold text-xl leading-none">A³</span>
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-xl tracking-tight leading-none text-brand-primary dark:text-white">ARCCUBED</span>
                <span className="text-[10px] text-brand-accent tracking-[.2em] font-medium">CONCEPT</span>
              </div>
            </div>
            <p className="text-gray-500 dark:text-gray-400 max-w-sm leading-relaxed mb-8">
              Excellence in engineering, commitment to safety, and innovation in every project. Part of the Arccubed family of companies.
            </p>
            <div className="flex gap-4">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-gray-50 dark:bg-white/5 flex items-center justify-center text-gray-400 dark:text-gray-500 hover:bg-brand-accent hover:text-white transition-all">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h6 className="font-bold text-brand-primary dark:text-white uppercase tracking-[.15em] text-xs mb-8">Quick Links</h6>
            <ul className="space-y-4">
              {['Services', 'Past Projects', 'Our Clients', 'Privacy Policy', 'Terms of Service'].map((link) => (
                <li key={link}>
                  <a href="#" className="text-gray-500 dark:text-gray-400 hover:text-brand-accent transition-colors text-sm font-medium">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h6 className="font-bold text-brand-primary dark:text-white uppercase tracking-[.15em] text-xs mb-8">Careers</h6>
            <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed mb-6">
              Looking for professional engineering opportunities? Join our team of experts.
            </p>
            <a href="mailto:careers@arccubed.com" className="text-brand-accent font-bold text-sm tracking-widest border-b-2 border-brand-accent/20 pb-1">
              JOIN THE TEAM
            </a>
          </div>
        </div>

        <div className="pt-12 border-t border-gray-100 dark:border-white/10 flex flex-col md:flex-row items-center justify-between gap-8">
          <p className="text-gray-400 dark:text-gray-500 text-xs tracking-wide">
            © {new Date().getFullYear()} ARCCUBED CONCEPT LTD. ALL RIGHTS RESERVED.
          </p>
          <button
            onClick={scrollToTop}
            className="group flex items-center gap-3 text-xs font-bold tracking-[.2em] text-brand-primary dark:text-white uppercase hover:text-brand-accent transition-colors"
          >
            Back to Top
            <div className="p-2 rounded-lg bg-gray-100 dark:bg-white/5 group-hover:bg-brand-accent group-hover:text-white transition-all">
              <ArrowUp size={16} />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
}
