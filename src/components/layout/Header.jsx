// src/components/layout/Header.jsx
import React, { useState, useEffect } from 'react';
import { Sun, Moon, Menu, X } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { personalInfo } from '../../data/personalData.jsx';
import LogoLight from '../../assets/logo-light.png'; // Light mode logo
import LogoDark from '../../assets/logo-dark.png';   // Dark mode logo

const navItems = [
  { name: 'Home', id: 'hero' },
  { name: 'About', id: 'about' },
  { name: 'Skills', id: 'skills' },
  { name: 'Projects', id: 'projects' },
  { name: 'Contact', id: 'contact' },
];

const Header = () => {
  const { isDarkMode, toggleDarkMode, themeClasses } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  // Choose logo based on theme
  const currentLogo = isDarkMode ? LogoDark : LogoLight;

  // Smooth scroll function
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
    setMobileMenuOpen(false); // Close mobile menu after click
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      // Track active section based on scroll position
      const sections = ['hero', 'about', 'skills', 'projects', 'contact'];
      const scrollY = window.scrollY + 100; // Offset for header height

      sections.forEach((section) => {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const height = element.offsetHeight;

          if (scrollY >= offsetTop && scrollY < offsetTop + height) {
            setActiveSection(section);
          }
        }
      });
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const baseNavLinkClass = `px-4 py-2 rounded-lg font-medium transition-all duration-300 cursor-pointer`;

  const getNavLinkClass = (itemId) => {
    const isActive = activeSection === itemId;
    const activeClass = isDarkMode 
      ? 'bg-purple-600/20 text-purple-400' 
      : 'bg-purple-100 text-purple-600';
    const defaultClass = isDarkMode 
      ? 'text-gray-300 hover:bg-white/5' 
      : 'text-gray-700 hover:bg-gray-100';
      
    return `${baseNavLinkClass} ${isActive ? activeClass : defaultClass}`;
  };

  return (
    <header className="relative z-50">
      <nav className={`fixed top-0 w-full transition-all duration-500 ${isScrolled ? themeClasses.navBg : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              {/* Logo/Branding with theme-based logo */}
              <button onClick={() => scrollToSection('hero')} className="flex items-center space-x-3">
                <div className="relative w-20 h-20 rounded-xl overflow-hidden transform hover:scale-105 transition-all duration-300">
                  <img 
                    src={currentLogo} 
                    alt={`${personalInfo.name} Logo`}
                    className="w-full h-full object-contain transition-all duration-300"
                    key={isDarkMode ? 'dark-logo' : 'light-logo'} // Force re-render on theme change
                  />
                </div>
              </button>
            </div>

            {/* Desktop Navigation & Theme Toggle */}
            <div className="hidden md:flex items-center space-x-1">
              {navItems.map((item) => (
                <button
                  key={item.name}
                  onClick={() => scrollToSection(item.id)}
                  className={getNavLinkClass(item.id)}
                >
                  {item.name}
                </button>
              ))}
              <button
                onClick={toggleDarkMode}
                className={`ml-4 p-2 rounded-lg transition-all duration-300 ${isDarkMode ? 'bg-purple-600/20 text-purple-400 hover:bg-purple-600/30' : 'bg-purple-100 text-purple-600 hover:bg-purple-200'}`}
              >
                {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`md:hidden p-2 rounded-lg ${isDarkMode ? 'bg-purple-600/20 text-purple-400' : 'bg-purple-100 text-purple-600'}`}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden transition-all duration-300 ${mobileMenuOpen ? 'max-h-96' : 'max-h-0'} overflow-hidden ${isDarkMode ? 'bg-slate-900/95' : 'bg-white/95'}`}>
          <div className="px-4 py-4 space-y-2">
            {navItems.map((item) => (
              <button
                key={item.name}
                onClick={() => scrollToSection(item.id)}
                className={`block w-full text-left px-4 py-2 rounded-lg font-medium transition-all duration-300 ${activeSection === item.id 
                  ? (isDarkMode ? 'bg-purple-600/20 text-purple-400' : 'bg-purple-100 text-purple-600')
                  : (isDarkMode ? 'text-gray-300 hover:bg-white/5' : 'text-gray-700 hover:bg-gray-100')
                }`}
              >
                {item.name}
              </button>
            ))}
            <button
              onClick={toggleDarkMode}
              className={`w-full flex items-center justify-start gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-300 ${isDarkMode ? 'text-gray-300 hover:bg-white/5' : 'text-gray-700 hover:bg-gray-100'}`}
            >
              {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              {isDarkMode ? 'Light Mode' : 'Dark Mode'}
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;