import { whatsappMessages } from "@/data/plants";

export default function Footer() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const openWhatsApp = (message: string) => {
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/919586566500?text=${encodedMessage}`, '_blank');
  };

  return (
    <footer id="contact" className="bg-forest-green text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-4 gap-12">
          
          {/* Business Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                <i className="fas fa-seedling text-white text-xl"></i>
              </div>
              <div>
                <h3 className="font-poppins font-bold text-2xl" data-testid="footer-logo">Ashapura Nursery</h3>
                <p className="lime-green font-dancing text-lg">"Har Ghar Hariyali"</p>
              </div>
            </div>
            <p className="text-lg mb-6 opacity-90 leading-relaxed" data-testid="footer-description">
              Your trusted partner in bringing nature's beauty to your home. With 15+ years of expertise and a passion for plants, we're here to help you create your dream garden.
            </p>
            <p className="golden font-poppins font-semibold text-lg" data-testid="footer-welcome">
              "We'd love to welcome you at our nursery!"
            </p>
          </div>
          
          {/* Contact Details */}
          <div>
            <h4 className="font-poppins font-semibold text-xl mb-6 lime-green" data-testid="footer-contact-title">Contact Details</h4>
            <div className="space-y-4">
              <div className="flex items-center space-x-3" data-testid="footer-phone">
                <i className="fas fa-phone lime-green text-lg w-6"></i>
                <a href="tel:+919586566500" className="hover:lime-green transition-colors">+91 95865 66500</a>
              </div>
              <div className="flex items-center space-x-3" data-testid="footer-whatsapp">
                <i className="fab fa-whatsapp lime-green text-lg w-6"></i>
                <button
                  onClick={() => openWhatsApp(whatsappMessages.generalInquiry)}
                  className="hover:lime-green transition-colors text-left"
                >
                  WhatsApp Us
                </button>
              </div>
              <div className="flex items-start space-x-3" data-testid="footer-address">
                <i className="fas fa-map-marker-alt lime-green text-lg w-6 mt-1"></i>
                <div>
                  <p>Aashapura vadi, Bidada</p>
                  <p>Mandvi Kutch, Gujarat</p>
                </div>
              </div>
              <div className="flex items-center space-x-3" data-testid="footer-hours">
                <i className="fas fa-clock lime-green text-lg w-6"></i>
                <p>Daily: 6:00 AM - 7:00 PM</p>
              </div>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h4 className="font-poppins font-semibold text-xl mb-6 lime-green" data-testid="footer-links-title">Quick Links</h4>
            <div className="space-y-3">
              <button
                onClick={() => scrollToSection('home')}
                className="block hover:lime-green transition-colors text-left"
                data-testid="footer-link-home"
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection('about')}
                className="block hover:lime-green transition-colors text-left"
                data-testid="footer-link-about"
              >
                About Us
              </button>
              <button
                onClick={() => scrollToSection('plants')}
                className="block hover:lime-green transition-colors text-left"
                data-testid="footer-link-plants"
              >
                Our Plants
              </button>
              <button
                onClick={() => scrollToSection('gallery')}
                className="block hover:lime-green transition-colors text-left"
                data-testid="footer-link-gallery"
              >
                Gallery
              </button>
              <button
                onClick={() => scrollToSection('testimonials')}
                className="block hover:lime-green transition-colors text-left"
                data-testid="footer-link-testimonials"
              >
                Testimonials
              </button>
              <button
                onClick={() => scrollToSection('location')}
                className="block hover:lime-green transition-colors text-left"
                data-testid="footer-link-location"
              >
                Location
              </button>
            </div>
            
            {/* Social Media */}
            <div className="mt-8">
              <h5 className="font-poppins font-semibold mb-4" data-testid="footer-social-title">Follow Us</h5>
              <div className="flex space-x-4">
                <a
                  href="#"
                  className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-lime-green transition-colors"
                  data-testid="social-facebook"
                >
                  <i className="fab fa-facebook text-lg"></i>
                </a>
                <a
                  href="#"
                  className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-lime-green transition-colors"
                  data-testid="social-instagram"
                >
                  <i className="fab fa-instagram text-lg"></i>
                </a>
                <button
                  onClick={() => openWhatsApp(whatsappMessages.generalInquiry)}
                  className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center hover:bg-lime-green transition-colors"
                  data-testid="social-whatsapp"
                >
                  <i className="fab fa-whatsapp text-lg"></i>
                </button>
              </div>
            </div>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="border-t border-white/20 mt-12 pt-8 text-center">
          <p className="opacity-75" data-testid="footer-copyright">
            © 2024 Ashapura Nursery. Made with <i className="fas fa-heart text-red-400"></i> for plant lovers.
          </p>
        </div>
      </div>
    </footer>
  );
}
