import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useInquiry } from '../context/InquiryContext';
import { useTheme } from '../context/ThemeContext';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { openInquiry } = useInquiry();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', href: '/#services' },
    { name: 'Projects', href: '/projects' },
    { name: 'AC Shop', href: '/shop' },
    { name: 'Contact', href: '/#contact' },
  ];

  const handleLinkClick = (href: string) => {
    setIsOpen(false);
    if (href.startsWith('/#')) {
      const id = href.replace('/#', '');
      if (location.pathname === '/') {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      } else {
        navigate(href);
      }
    }
  };

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 dark:bg-brand-primary/90 backdrop-blur-md shadow-sm py-3' : (location.pathname === '/' ? 'bg-transparent py-6' : 'bg-white dark:bg-brand-primary shadow-sm py-3')}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-brand-primary dark:bg-brand-accent p-2 rounded">
              <span className="text-white font-display font-bold text-xl leading-none">A³</span>
            </div>
            <div className="flex flex-col">
              <span className={`font-display font-bold text-xl tracking-tight leading-none ${scrolled || location.pathname !== '/' ? 'text-brand-primary dark:text-white' : 'text-white'}`}>ARCCUBED</span>
              <span className="text-[10px] text-brand-accent tracking-[.2em] font-medium">CONCEPT</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-6">
            {navLinks.map((link) => (
              link.href.startsWith('/#') ? (
                <button
                  key={link.name}
                  onClick={() => handleLinkClick(link.href)}
                  className={`text-sm font-medium hover:text-brand-accent transition-colors ${scrolled || location.pathname !== '/' ? 'text-brand-primary dark:text-gray-300' : 'text-white'}`}
                >
                  {link.name}
                </button>
              ) : (
                <Link
                  key={link.name}
                  to={link.href}
                  className={`text-sm font-medium hover:text-brand-accent transition-colors ${scrolled || location.pathname !== '/' ? 'text-brand-primary dark:text-gray-300' : 'text-white'}`}
                >
                  {link.name}
                </Link>
              )
            ))}

            <button
              onClick={toggleTheme}
              className={`p-2 rounded-full transition-colors ${scrolled || location.pathname !== '/' ? 'hover:bg-gray-100 dark:hover:bg-white/10 text-brand-primary dark:text-white' : 'hover:bg-white/10 text-white'}`}
            >
              {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </button>

            <button
              onClick={() => openInquiry('General Consultation')}
              className="bg-brand-primary dark:bg-brand-accent text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-brand-accent dark:hover:bg-blue-600 transition-all duration-300 shadow-lg shadow-brand-primary/10"
            >
              Get a Quote
            </button>
          </div>

          {/* Mobile Overlay Toggle */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-full transition-colors ${scrolled || location.pathname !== '/' ? 'text-brand-primary dark:text-white' : 'text-white'}`}
            >
              {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 rounded-lg transition-colors ${scrolled || location.pathname !== '/' ? 'text-brand-primary dark:text-white' : 'text-white'}`}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white dark:bg-brand-primary border-b dark:border-white/10 py-6 px-4"
          >
            <div className="flex flex-col space-y-4 text-center">
              {navLinks.map((link) => (
                link.href.startsWith('/#') ? (
                  <button
                    key={link.name}
                    onClick={() => handleLinkClick(link.href)}
                    className="text-lg font-medium hover:text-brand-accent transition-colors text-brand-primary dark:text-white"
                  >
                    {link.name}
                  </button>
                ) : (
                  <Link
                    key={link.name}
                    to={link.href}
                    onClick={() => setIsOpen(false)}
                    className="text-lg font-medium hover:text-brand-accent transition-colors text-brand-primary dark:text-white"
                  >
                    {link.name}
                  </Link>
                )
              ))}
              <button 
                onClick={() => { setIsOpen(false); openInquiry('General Consultation'); }}
                className="bg-brand-primary dark:bg-brand-accent text-white px-6 py-3 rounded-full font-medium shadow-lg"
              >
                Request Consultation
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
