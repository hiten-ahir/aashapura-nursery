import { useState, useEffect } from "react";
import { Leaf, Menu, X, Phone, MapPin } from "lucide-react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const openWhatsApp = () => {
    window.open("https://wa.me/919586566500", "_blank");
  };

  const openMaps = () => {
    window.open("https://maps.google.com", "_blank");
  };

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'plants', label: 'Plants' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'why-choose', label: 'Why Us' },
    { id: 'testimonials', label: 'Reviews' },
    { id: 'location', label: 'Location' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <>
      <header 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-emerald-200' 
            : 'bg-white/90 backdrop-blur-sm shadow-md'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-3 lg:py-4">
            {/* Enhanced Logo */}
            <div 
              className="flex items-center space-x-3 cursor-pointer group"
              onClick={() => scrollToSection('home')}
            >
              <div className="relative">
                <div className="w-12 h-12 lg:w-14 lg:h-14 bg-gradient-to-br from-emerald-500 to-emerald-700 rounded-full flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300 group-hover:scale-105">
                  <Leaf className="text-white w-6 h-6 lg:w-7 lg:h-7 group-hover:rotate-12 transition-transform duration-300" />
                </div>
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-300 rounded-full animate-pulse"></div>
              </div>
              <div className="group-hover:scale-105 transition-transform duration-300">
                <h1 className="font-poppins font-bold text-xl lg:text-2xl text-emerald-800 leading-tight">
                  Ashapura
                </h1>
                <p className="text-xs lg:text-sm text-emerald-600 font-semibold tracking-wider">
                  NURSERY
                </p>
              </div>
            </div>
            
            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="relative px-4 py-2 font-poppins font-medium text-emerald-700 hover:text-emerald-900 transition-all duration-300 rounded-lg hover:bg-emerald-50 group"
                  data-testid={`nav-${item.id}`}
                >
                  {item.label}
                  <div className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-emerald-500 group-hover:w-full group-hover:left-0 transition-all duration-300 rounded-full"></div>
                </button>
              ))}
            </nav>

            {/* Desktop Action Buttons */}
            <div className="hidden lg:flex items-center space-x-3">
              <button
                onClick={openMaps}
                className="flex items-center gap-2 px-4 py-2 text-emerald-700 hover:text-emerald-900 hover:bg-emerald-50 rounded-lg transition-all duration-300 font-medium"
              >
                <MapPin className="w-4 h-4" />
                <span className="text-sm">Visit</span>
              </button>
              <button
                onClick={openWhatsApp}
                className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 rounded-lg font-semibold transition-all duration-300 hover:scale-105 shadow-md hover:shadow-lg"
              >
                <Phone className="w-4 h-4" />
                <span className="text-sm">Call Now</span>
              </button>
            </div>
            
            {/* Enhanced Mobile Menu Button */}
            <button
              className="lg:hidden relative p-2 text-emerald-700 hover:text-emerald-900 hover:bg-emerald-50 rounded-lg transition-all duration-300"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              data-testid="mobile-menu-button"
            >
              <div className="relative w-6 h-6">
                <Menu 
                  className={`absolute inset-0 w-6 h-6 transition-all duration-300 ${
                    isMenuOpen ? 'opacity-0 rotate-180' : 'opacity-100 rotate-0'
                  }`} 
                />
                <X 
                  className={`absolute inset-0 w-6 h-6 transition-all duration-300 ${
                    isMenuOpen ? 'opacity-100 rotate-0' : 'opacity-0 -rotate-180'
                  }`} 
                />
              </div>
            </button>
          </div>
        </div>

        {/* Enhanced Mobile Menu */}
        <div 
          className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            isMenuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="bg-white/98 backdrop-blur-md border-t border-emerald-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
              <nav className="space-y-1">
                {navItems.map((item, index) => (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className="w-full text-left px-4 py-3 font-poppins font-medium text-emerald-700 hover:text-emerald-900 hover:bg-emerald-50 rounded-lg transition-all duration-300 flex items-center justify-between group"
                    data-testid={`mobile-nav-${item.id}`}
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <span>{item.label}</span>
                    <div className="w-2 h-2 bg-emerald-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </button>
                ))}
              </nav>
              
              {/* Mobile Action Buttons */}
              <div className="mt-6 pt-4 border-t border-emerald-200 space-y-3">
                <button
                  onClick={openMaps}
                  className="w-full flex items-center justify-center gap-3 px-4 py-3 text-emerald-700 hover:text-emerald-900 hover:bg-emerald-50 rounded-lg transition-all duration-300 font-medium border border-emerald-200"
                >
                  <MapPin className="w-5 h-5" />
                  <span>Visit Our Nursery</span>
                </button>
                <button
                  onClick={openWhatsApp}
                  className="w-full flex items-center justify-center gap-3 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-[1.02] shadow-md"
                >
                  <Phone className="w-5 h-5" />
                  <span>Call Now - 9586566500</span>
                </button>
              </div>
              
              {/* Mobile Contact Info */}
              <div className="mt-4 pt-4 border-t border-emerald-200 text-center">
                <p className="text-sm text-emerald-600 font-medium">
                  "Har Ghar Hariyali" 🌱
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  Kutch's Trusted Nursery
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}