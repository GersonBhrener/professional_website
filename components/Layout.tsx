import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Linkedin, Mail } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Sobre Mim', path: '/sobre-mim' },
    { name: 'Formação', path: '/formacao' },
    { name: 'Experiência', path: '/experiencia' },
    { name: 'Skills', path: '/skills' },
    { name: 'Projetos', path: '/projetos' },
    { name: 'Blog', path: '/blog' },
  ];

  const isActive = (path: string) => {
    // Active if exact match OR if it's the projects section and we are in a detail view
    if (location.pathname === path) return true;
    if (path === '/projetos' && location.pathname.startsWith('/projetos/')) return true;
    return false;
  };

  return (
    <div className="min-h-screen flex flex-col font-sans text-gray-200">
      {/* Navbar */}
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          isScrolled ? 'bg-brand-dark/90 backdrop-blur-md shadow-lg py-4' : 'bg-transparent py-6'
        }`}
      >
        <div className="container mx-auto px-6 relative flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="text-[2.34rem] font-bold tracking-tighter z-10">
            GB<span className="text-brand-gold">.</span>
          </Link>

          {/* Desktop Menu - Centered */}
          <div className="hidden md:flex absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 space-x-6 lg:space-x-8 items-center">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`relative text-sm lg:text-base font-bold uppercase tracking-widest whitespace-nowrap transition-colors hover:text-brand-gold ${
                  isActive(link.path) ? 'text-brand-gold' : 'text-gray-200'
                }`}
              >
                {link.name}
                {isActive(link.path) && (
                  <motion.div
                    layoutId="underline"
                    className="absolute -bottom-1 left-0 w-full h-[2px] bg-brand-gold"
                  />
                )}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white z-10"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Desktop Right Spacer/Actions (Empty for now to keep logo left, menu center) */}
          <div className="hidden md:block w-8"></div>
        </div>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-brand-gray border-b border-gray-800"
            >
              <div className="flex flex-col p-6 space-y-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`text-lg font-medium ${
                      isActive(link.path) ? 'text-brand-gold' : 'text-gray-300'
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Main Content */}
      <main className="flex-grow relative">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-brand-gray/50 py-8 mt-auto border-t border-white/5 backdrop-blur-sm">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
          <div className="text-gray-500 text-sm mb-4 md:mb-0">
            © 2025 Todos os direitos reservados.
          </div>
          
          <div className="flex space-x-6">
             <a href="mailto:gersonbhrener@outlook.com" className="text-gray-400 hover:text-brand-gold transition-colors">
               <Mail size={20} />
             </a>
             <a href="https://www.linkedin.com/in/gersonbhrener" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-brand-gold transition-colors">
               <Linkedin size={20} />
             </a>
          </div>

          <div className="text-gray-500 text-sm mt-4 md:mt-0">
            Design por <span className="text-brand-gold">Gerson Bhrener Silva</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;