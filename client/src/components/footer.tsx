import React from 'react';
import { Leaf, Phone, MessageCircle, MapPin, Clock, Home, User, Scaling as Seedling, Images, MessageSquare, Facebook, Instagram, Heart, Star, Award, Users, Calendar } from 'lucide-react';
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

  const openMaps = () => {
    window.open("https://maps.google.com/?q=Aashapura+vadi+Bidada+Mandvi+Kutch+Gujarat", "_blank");
  };

  const openFacebook = () => {
    window.open("https://facebook.com", "_blank");
  };

  const openInstagram = () => {
    window.open("https://instagram.com", "_blank");
  };

  return (
    <footer id="contact" className="relative bg-gradient-to-br from-emerald-900 via-emerald-800 to-emerald-900 text-white overflow-hidden">
      {/* Enhanced Decorative Background Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-32 h-32 bg-emerald-300 rounded-full animate-pulse"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-emerald-400 rounded-full animate-bounce" style={{animationDelay: '1s'}}></div>
        <div className="absolute bottom-20 left-1/4 w-28 h-28 bg-white rounded-full animate-pulse" style={{animationDelay: '2s'}}></div>
        <div className="absolute bottom-40 right-1/3 w-20 h-20 bg-emerald-200 rounded-full animate-bounce" style={{animationDelay: '3s'}}></div>
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/50 to-transparent"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          
          {/* Enhanced Business Info */}
          <div className="lg:col-span-2 space-y-8">
            {/* Logo Section */}
            <div className="flex items-center space-x-4 group">
              <div className="relative">
                <div className="w-16 h-16 lg:w-20 lg:h-20 bg-gradient-to-br from-emerald-500 to-emerald-700 rounded-full flex items-center justify-center shadow-xl group-hover:shadow-2xl transition-all duration-300 group-hover:scale-105">
                  <Leaf className="text-white w-8 h-8 lg:w-10 lg:h-10 group-hover:rotate-12 transition-transform duration-300" />
                </div>
                <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center animate-pulse">
                  <Star className="text-white w-3 h-3" />
                </div>
              </div>
              <div className="group-hover:scale-105 transition-transform duration-300">
                <h3 
                  className="font-poppins font-black text-2xl lg:text-4xl bg-gradient-to-r from-white via-emerald-300 to-white bg-clip-text text-transparent leading-tight" 
                  data-testid="footer-logo"
                >
                  Ashapura Nursery
                </h3>
                <p className="text-yellow-400 font-dancing text-lg lg:text-xl font-bold">
                  "Har Ghar Hariyali"
                </p>
                <div className="w-24 h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent mt-2 rounded-full"></div>
              </div>
            </div>
            
            {/* Description */}
            <div className="space-y-6">
              <p 
                className="text-lg lg:text-xl leading-relaxed text-emerald-100 font-light max-w-2xl" 
                data-testid="footer-description"
              >
                Your trusted partner in bringing nature's beauty to your home. With years of expertise and a passion for plants, we're here to help you create your dream garden.
              </p>
              
              {/* Welcome Message */}
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300">
                <p 
                  className="text-yellow-400 font-poppins font-bold text-lg lg:text-xl text-center flex items-center justify-center gap-2" 
                  data-testid="footer-welcome"
                >
                  <Heart className="w-5 h-5 text-red-400 animate-pulse" />
                  "We'd love to welcome you at our nursery!"
                  <Heart className="w-5 h-5 text-red-400 animate-pulse" />
                </p>
              </div>
              
              {/* Enhanced Stats */}
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-4 hover:bg-white/15 transition-all duration-300 group">
                  <div className="flex items-center justify-center mb-2">
                    <Calendar className="w-6 h-6 text-yellow-400 group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <div className="text-2xl font-bold text-yellow-400">15+</div>
                  <div className="text-sm text-emerald-200">Years Experience</div>
                </div>
                <div className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-4 hover:bg-white/15 transition-all duration-300 group">
                  <div className="flex items-center justify-center mb-2">
                    <Seedling className="w-6 h-6 text-emerald-400 group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <div className="text-2xl font-bold text-emerald-400">60+</div>
                  <div className="text-sm text-emerald-200">Plant Varieties</div>
                </div>
                <div className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-4 hover:bg-white/15 transition-all duration-300 group">
                  <div className="flex items-center justify-center mb-2">
                    <Users className="w-6 h-6 text-blue-400 group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <div className="text-2xl font-bold text-blue-400">1000+</div>
                  <div className="text-sm text-emerald-200">Happy Customers</div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Enhanced Contact Details */}
          <div className="bg-white/5 backdrop-blur-sm rounded-3xl p-6 lg:p-8 border border-white/10 hover:bg-white/10 transition-all duration-300">
            <div className="text-center mb-8">
              <h4 className="font-poppins font-bold text-xl lg:text-2xl mb-3" data-testid="footer-contact-title">
                <span className="bg-gradient-to-r from-emerald-300 to-yellow-400 bg-clip-text text-transparent">
                  Contact Details
                </span>
              </h4>
              <div className="w-16 h-1 bg-gradient-to-r from-emerald-400 to-yellow-400 mx-auto rounded-full"></div>
            </div>
            
            <div className="space-y-4">
              <a 
                href="tel:+919586566500"
                className="group flex items-center space-x-4 p-4 rounded-xl hover:bg-white/10 transition-all duration-300 cursor-pointer" 
                data-testid="footer-phone"
              >
                <div className="w-12 h-12 bg-emerald-500/20 rounded-full flex items-center justify-center group-hover:scale-110 group-hover:bg-emerald-500/30 transition-all duration-300">
                  <Phone className="text-emerald-400 w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm text-emerald-200">Call Us</p>
                  <p className="text-lg font-semibold group-hover:text-emerald-300 transition-colors">
                    +91 95865 66500
                  </p>
                </div>
              </a>
              
              <button
                onClick={() => openWhatsApp(whatsappMessages.generalInquiry)}
                className="group w-full flex items-center space-x-4 p-4 rounded-xl hover:bg-white/10 transition-all duration-300" 
                data-testid="footer-whatsapp"
              >
                <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center group-hover:scale-110 group-hover:bg-green-500/30 transition-all duration-300">
                  <MessageCircle className="text-green-400 w-5 h-5" />
                </div>
                <div className="text-left">
                  <p className="text-sm text-emerald-200">Message Us</p>
                  <p className="text-lg font-semibold group-hover:text-green-400 transition-colors">
                    WhatsApp Us
                  </p>
                </div>
              </button>
              
              <button
                onClick={openMaps}
                className="group w-full flex items-start space-x-4 p-4 rounded-xl hover:bg-white/10 transition-all duration-300" 
                data-testid="footer-address"
              >
                <div className="w-12 h-12 bg-red-500/20 rounded-full flex items-center justify-center group-hover:scale-110 group-hover:bg-red-500/30 transition-all duration-300 mt-1">
                  <MapPin className="text-red-400 w-5 h-5" />
                </div>
                <div className="text-left">
                  <p className="text-sm text-emerald-200 mb-1">Visit Us</p>
                  <div className="text-lg font-semibold group-hover:text-red-400 transition-colors">
                    <p>Aashapura vadi, Bidada</p>
                    <p>Mandvi Kutch, Gujarat</p>
                  </div>
                </div>
              </button>
              
              <div className="group flex items-center space-x-4 p-4 rounded-xl hover:bg-white/10 transition-all duration-300" data-testid="footer-hours">
                <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center group-hover:scale-110 group-hover:bg-blue-500/30 transition-all duration-300">
                  <Clock className="text-blue-400 w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm text-emerald-200">Open Daily</p>
                  <p className="text-lg font-semibold group-hover:text-blue-400 transition-colors">6:00 AM - 7:00 PM</p>
                  <p className="text-xs text-yellow-400">Best time: 7-10 AM</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Enhanced Quick Links */}
          <div className="bg-white/5 backdrop-blur-sm rounded-3xl p-6 lg:p-8 border border-white/10 hover:bg-white/10 transition-all duration-300">
            <div className="text-center mb-8">
              <h4 className="font-poppins font-bold text-xl lg:text-2xl mb-3" data-testid="footer-links-title">
                <span className="bg-gradient-to-r from-emerald-300 to-yellow-400 bg-clip-text text-transparent">
                  Quick Links
                </span>
              </h4>
              <div className="w-16 h-1 bg-gradient-to-r from-emerald-400 to-yellow-400 mx-auto rounded-full"></div>
            </div>
            
            <div className="space-y-2">
              {[
                { id: 'home', label: 'Home', icon: Home },
                { id: 'about', label: 'About Us', icon: User },
                { id: 'plants', label: 'Our Plants', icon: Seedling },
                { id: 'gallery', label: 'Gallery', icon: Images },
                { id: 'testimonials', label: 'Testimonials', icon: MessageSquare },
                { id: 'location', label: 'Location', icon: MapPin },
              ].map((item) => {
                const IconComponent = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className="group w-full flex items-center space-x-3 p-3 rounded-xl hover:bg-white/10 transition-all duration-300 text-left"
                    data-testid={`footer-link-${item.id}`}
                  >
                    <IconComponent className="w-5 h-5 text-emerald-400 group-hover:scale-110 group-hover:text-emerald-300 transition-all duration-300" />
                    <span className="group-hover:text-emerald-300 transition-colors font-medium">{item.label}</span>
                  </button>
                );
              })}
            </div>
            
            {/* Enhanced Social Media */}
            <div className="mt-8 pt-6 border-t border-white/20">
              <h5 className="font-poppins font-bold mb-6 text-center" data-testid="footer-social-title">
                <span className="bg-gradient-to-r from-emerald-300 to-yellow-400 bg-clip-text text-transparent">
                  Connect With Us
                </span>
              </h5>
              <div className="flex justify-center space-x-4">
                <button
                  onClick={openFacebook}
                  className="group w-12 h-12 bg-blue-600/20 rounded-full flex items-center justify-center hover:bg-blue-600 transition-all duration-300 transform hover:scale-110 hover:shadow-lg"
                  data-testid="social-facebook"
                >
                  <Facebook className="w-5 h-5 text-blue-400 group-hover:text-white transition-colors" />
                </button>
                <button
                  onClick={openInstagram}
                  className="group w-12 h-12 bg-gradient-to-br from-purple-600/20 to-pink-600/20 rounded-full flex items-center justify-center hover:bg-gradient-to-br hover:from-purple-600 hover:to-pink-600 transition-all duration-300 transform hover:scale-110 hover:shadow-lg"
                  data-testid="social-instagram"
                >
                  <Instagram className="w-5 h-5 text-pink-400 group-hover:text-white transition-colors" />
                </button>
                <button
                  onClick={() => openWhatsApp(whatsappMessages.generalInquiry)}
                  className="group w-12 h-12 bg-green-600/20 rounded-full flex items-center justify-center hover:bg-green-600 transition-all duration-300 transform hover:scale-110 hover:shadow-lg"
                  data-testid="social-whatsapp"
                >
                  <MessageCircle className="w-5 h-5 text-green-400 group-hover:text-white transition-colors" />
                </button>
              </div>
            </div>
          </div>
        </div>
        
        {/* Enhanced Bottom Bar */}
        <div className="border-t border-white/20 mt-12 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <p className="text-emerald-200 flex items-center gap-2" data-testid="footer-copyright">
              © 2024 Ashapura Nursery. Made with 
              <Heart className="w-4 h-4 text-red-400 animate-pulse" /> 
              for plant lovers.
            </p>
            <div className="flex items-center space-x-6 text-sm text-emerald-300">
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-yellow-400" />
                <span>Quality Guaranteed</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="w-4 h-4 text-yellow-400" />
                <span>Trusted Since Years</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}