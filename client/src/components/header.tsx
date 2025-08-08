import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md shadow-lg border-b border-lime-green/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-3">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-forest-green rounded-full flex items-center justify-center">
              <i className="fas fa-seedling text-white text-xl"></i>
            </div>
            <div>
              <h1 className="font-poppins font-bold text-xl forest-green">Ashapura</h1>
              <p className="text-xs lime-green font-medium">NURSERY</p>
            </div>
          </div>
          
          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection('home')}
              className="font-poppins font-medium forest-green hover:lime-green transition-colors"
              data-testid="nav-home"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className="font-poppins font-medium forest-green hover:lime-green transition-colors"
              data-testid="nav-about"
            >
              About Us
            </button>
            <button
              onClick={() => scrollToSection('plants')}
              className="font-poppins font-medium forest-green hover:lime-green transition-colors"
              data-testid="nav-plants"
            >
              Our Plants
            </button>
            <button
              onClick={() => scrollToSection('gallery')}
              className="font-poppins font-medium forest-green hover:lime-green transition-colors"
              data-testid="nav-gallery"
            >
              Gallery
            </button>
            <button
              onClick={() => scrollToSection('why-choose')}
              className="font-poppins font-medium forest-green hover:lime-green transition-colors"
              data-testid="nav-why-choose"
            >
              Why Choose Us
            </button>
            <button
              onClick={() => scrollToSection('testimonials')}
              className="font-poppins font-medium forest-green hover:lime-green transition-colors"
              data-testid="nav-testimonials"
            >
              Testimonials
            </button>
            <button
              onClick={() => scrollToSection('location')}
              className="font-poppins font-medium forest-green hover:lime-green transition-colors"
              data-testid="nav-location"
            >
              Location
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="font-poppins font-medium forest-green hover:lime-green transition-colors"
              data-testid="nav-contact"
            >
              Contact
            </button>
          </nav>
          
          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden p-2 forest-green"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            data-testid="mobile-menu-button"
          >
            <i className={`fas ${isMenuOpen ? 'fa-times' : 'fa-bars'} text-xl`}></i>
          </Button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden py-4 border-t border-lime-green/20">
            <nav className="flex flex-col space-y-4">
              <button
                onClick={() => scrollToSection('home')}
                className="font-poppins font-medium forest-green hover:lime-green transition-colors text-left"
                data-testid="mobile-nav-home"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection('about')}
                className="font-poppins font-medium forest-green hover:lime-green transition-colors text-left"
                data-testid="mobile-nav-about"
              >
                About Us
              </button>
              <button
                onClick={() => scrollToSection('plants')}
                className="font-poppins font-medium forest-green hover:lime-green transition-colors text-left"
                data-testid="mobile-nav-plants"
              >
                Our Plants
              </button>
              <button
                onClick={() => scrollToSection('gallery')}
                className="font-poppins font-medium forest-green hover:lime-green transition-colors text-left"
                data-testid="mobile-nav-gallery"
              >
                Gallery
              </button>
              <button
                onClick={() => scrollToSection('why-choose')}
                className="font-poppins font-medium forest-green hover:lime-green transition-colors text-left"
                data-testid="mobile-nav-why-choose"
              >
                Why Choose Us
              </button>
              <button
                onClick={() => scrollToSection('testimonials')}
                className="font-poppins font-medium forest-green hover:lime-green transition-colors text-left"
                data-testid="mobile-nav-testimonials"
              >
                Testimonials
              </button>
              <button
                onClick={() => scrollToSection('location')}
                className="font-poppins font-medium forest-green hover:lime-green transition-colors text-left"
                data-testid="mobile-nav-location"
              >
                Location
              </button>
              <button
                onClick={() => scrollToSection('contact')}
                className="font-poppins font-medium forest-green hover:lime-green transition-colors text-left"
                data-testid="mobile-nav-contact"
              >
                Contact
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
