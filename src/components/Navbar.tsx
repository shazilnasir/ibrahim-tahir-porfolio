import { motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Education', href: '#education' },
    { name: 'Skills', href: '#skills' },
    { name: 'Works', href: '#projects' },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 flex justify-center pt-8 pointer-events-none">
      <div 
        className={`flex items-center justify-between px-8 py-3 glass rounded-full pointer-events-auto transition-all duration-500 w-[90%] max-w-5xl ${
          scrolled ? 'bg-bg-deep/80 border-white/10 shadow-2xl scale-95' : 'bg-transparent border-white/5'
        }`}
      >
        <motion.div 
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-lg font-bold tracking-tight text-white cursor-pointer"
        >
          IBRAHIM <span className="text-white/40">SINDHU</span>
        </motion.div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-12">
          {navLinks.map((link, idx) => (
            <motion.a
              key={link.name}
              href={link.href}
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/40 hover:text-white transition-colors"
            >
              {link.name}
            </motion.a>
          ))}
          <a href="#contact" className="px-6 py-2.5 bg-white text-black text-[10px] font-bold uppercase tracking-widest rounded-full hover:bg-white/90 transition-all">
            Let's Talk
          </a>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="text-white/60 p-2">
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden absolute top-24 left-6 right-6 p-10 glass z-40 rounded-3xl pointer-events-auto border-white/10 shadow-2xl"
        >
          <div className="flex flex-col space-y-8 text-center">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-xs font-bold uppercase tracking-[0.2em] text-white/40 hover:text-white transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a 
              href="#contact" 
              onClick={() => setIsOpen(false)}
              className="text-white text-[10px] font-bold uppercase tracking-widest py-4 border-t border-white/5"
            >
              Contact Me
            </a>
          </div>
        </motion.div>
      )}
    </nav>
  );
}
