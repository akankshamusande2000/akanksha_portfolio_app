import React, { useState } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';
import { scroller } from 'react-scroll';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Home', to: 'hero' },
    { label: 'About', to: 'about' },
    { label: 'Skills', to: 'skills' },
    { label: 'Experience', to: 'experience' },
    { label: 'Education', to: 'education' },
    { label: 'Contact', to: 'contact' },
  ];

  const handleNavClick = (to) => {
    scroller.scrollTo(to, {
      duration: 800,
      delay: 0,
      smooth: 'easeInOutQuart',
    });
    setIsMenuOpen(false);
  };

  return (
    <header className="fixed w-full top-0 z-50 glass-effect border-b border-slate-700/30 backdrop-blur-md">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="text-2xl font-bold gradient-text">AM</div>
          <div className="hidden sm:block text-xs text-slate-400">
            <p className="font-semibold text-slate-200">Akanksha Musande</p>
            <p>AI/ML Engineer</p>
          </div>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex gap-8">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => handleNavClick(link.to)}
              className="text-slate-300 hover:text-blue-400 transition-colors duration-300 font-medium text-sm uppercase tracking-wide"
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-slate-300 hover:text-blue-400 transition-colors"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <FiX size={26} /> : <FiMenu size={26} />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden bg-gradient-to-b from-slate-900 to-slate-800 border-t border-slate-700/30 px-6 py-4 space-y-2">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => handleNavClick(link.to)}
              className="block w-full text-left py-3 px-4 text-slate-300 hover:text-blue-400 hover:bg-blue-500/10 rounded-lg transition-all duration-300 font-medium"
            >
              {link.label}
            </button>
          ))}
        </div>
      )}
    </header>
  );
};

export default Header;
