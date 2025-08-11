import React from 'react';
import { whatsappMessages } from "@/data/plants";

export default function HeroSection() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const openWhatsApp = (message: string) => {
    const encodedMessage = encodeURIComponent(message);
    window.open(
      `https://wa.me/919586566500?text=${encodedMessage}`,
      "_blank"
    );
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col justify-between overflow-hidden"
    >
      {/* Enhanced Background with better mobile optimization */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105"
        style={{
          backgroundImage: `linear-gradient(135deg, rgba(20,50,30,0.7) 0%, rgba(34,80,40,0.6) 50%, rgba(50,120,60,0.5) 100%), url('https://images.unsplash.com/photo-1416879595882-3373a0480b5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080')`,
          filter: 'brightness(0.95) contrast(1.1)',
        }}
      />

      {/* Decorative Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-20 h-20 border border-white rounded-full animate-pulse"></div>
        <div className="absolute top-40 right-16 w-12 h-12 border border-white/50 rounded-full animate-bounce delay-1000"></div>
        <div className="absolute bottom-1/3 left-8 w-16 h-16 border border-white/30 rounded-full animate-pulse delay-500"></div>
      </div>

      {/* Hero Content - Enhanced for mobile */}
      <div className="relative z-10 flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-32 pb-8">
        <div className="max-w-6xl mx-auto text-center text-white">
          <div className="space-y-6 animate-fadeInUp">
            {/* Main Title - Better mobile scaling */}
            <div className="space-y-2">
              <h1
                className="font-bold text-3xl xs:text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl leading-tight tracking-wide"
                style={{ 
                  textShadow: "0px 4px 12px rgba(0,0,0,0.5), 0px 2px 4px rgba(0,0,0,0.3)",
                  fontFamily: "'Poppins', sans-serif"
                }}
                data-testid="hero-title"
              >
                <span className="block">Ashapura</span>
                <span className="block text-emerald-300 mt-1">Nursery</span>
              </h1>
              
              <div className="flex items-center justify-center gap-2 mt-4">
                <div className="h-px bg-gradient-to-r from-transparent via-emerald-300 to-transparent flex-1 max-w-16"></div>
                <h2
                  className="font-light text-xl sm:text-2xl md:text-3xl lg:text-4xl text-emerald-200 tracking-widest"
                  style={{ 
                    textShadow: "0px 2px 8px rgba(0,0,0,0.4)",
                    fontFamily: "'Dancing Script', cursive"
                  }}
                  data-testid="hero-tagline"
                >
                  "Har Ghar Hariyali"
                </h2>
                <div className="h-px bg-gradient-to-r from-transparent via-emerald-300 to-transparent flex-1 max-w-16"></div>
              </div>
            </div>

            {/* Subtitle - Improved readability */}
            <div className="space-y-4 max-w-4xl mx-auto px-2">
              <p
                className="text-base sm:text-lg md:text-xl lg:text-2xl leading-relaxed text-gray-100 font-medium"
                style={{ textShadow: "0px 2px 6px rgba(0,0,0,0.6)" }}
                data-testid="hero-subtitle"
              >
                Bringing Nature to Your Home with Premium Plants & Trees
              </p>
              <p
                className="text-sm sm:text-base md:text-lg leading-relaxed text-gray-200 max-w-2xl mx-auto"
                style={{ textShadow: "0px 1px 4px rgba(0,0,0,0.5)" }}
                data-testid="hero-description"
              >
                Experience the finest collection of healthy plants, expert guidance,
                and affordable prices at Kutch's trusted nursery
              </p>
            </div>

            {/* Enhanced CTA Buttons */}
            <div className="pt-6">
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-lg mx-auto">
                <button
                  onClick={() => scrollToSection("location")}
                  className="group relative w-full sm:w-auto bg-white/10 backdrop-blur-md hover:bg-white/20 text-white px-8 py-4 rounded-full font-semibold text-base sm:text-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl border border-white/30 transform hover:-translate-y-1"
                  data-testid="button-visit-us"
                >
                  <span className="flex items-center justify-center gap-3">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                    </svg>
                    Visit Us Today
                  </span>
                  <div className="absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                </button>
                
                <button
                  onClick={() => openWhatsApp(whatsappMessages.buyPlants)}
                  className="group relative w-full sm:w-auto bg-emerald-600 hover:bg-emerald-500 text-white px-8 py-4 rounded-full font-semibold text-base sm:text-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl transform hover:-translate-y-1"
                  data-testid="button-whatsapp"
                >
                  <span className="flex items-center justify-center gap-3">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.488"/>
                    </svg>
                    Chat on WhatsApp
                  </span>
                  <div className="absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
                </button>
              </div>
              
              {/* Trust Indicators */}
              <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 mt-8 text-xs sm:text-sm text-emerald-200">
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <span>Quality Guaranteed</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
                  </svg>
                  <span>Free Expert Advice</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>Trusted Since Years</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Plant Highlights Strip */}
      <div className="relative z-10 bg-white/95 backdrop-blur-md border-t border-emerald-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center mb-6">
            <h3
              className="font-bold text-emerald-800 text-lg sm:text-xl mb-2"
              style={{ fontFamily: "'Poppins', sans-serif" }}
              data-testid="bestsellers-title"
            >
              🌟 Our Bestsellers
            </h3>
            <div className="h-1 w-20 bg-gradient-to-r from-emerald-400 to-emerald-600 mx-auto rounded-full"></div>
          </div>
          
          <div className="flex overflow-x-auto gap-4 sm:gap-6 pb-2 scrollbar-hide snap-x snap-mandatory md:justify-center">
            {[
              {
                name: "Money Plant",
                guj: "મની પ્લાન્ટ",
                price: "₹99",
                img: "https://images.unsplash.com/photo-1586985289906-406988974504?auto=format&fit=crop&w=300&h=300",
              },
              {
                name: "Rose",
                guj: "ગુલાબ",
                price: "₹149",
                img: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=300&h=300",
              },
              {
                name: "Holy Basil",
                guj: "તુલસી",
                price: "₹79",
                img: "https://images.unsplash.com/photo-1628556270448-4d4e4148e1f1?auto=format&fit=crop&w=300&h=300",
              },
              {
                name: "Hibiscus",
                guj: "જાસુદ",
                price: "₹129",
                img: "https://images.unsplash.com/photo-1597848212624-e133eb5d2323?auto=format&fit=crop&w=300&h=300",
              },
              {
                name: "Marigold",
                guj: "ટાગરી",
                price: "₹89",
                img: "https://images.unsplash.com/photo-1537137899-bb4bcdbe5f18?auto=format&fit=crop&w=300&h=300",
              },
            ].map((plant, idx) => (
              <div
                key={idx}
                className="flex-shrink-0 text-center snap-start group cursor-pointer hover:scale-105 transition-all duration-300 bg-white/50 rounded-2xl p-3 min-w-[100px] sm:min-w-[120px] hover:shadow-lg"
              >
                <div className="relative overflow-hidden rounded-xl mb-3">
                  <img
                    src={plant.img}
                    alt={plant.name}
                    className="w-16 h-16 sm:w-20 sm:h-20 object-cover mx-auto border-3 border-emerald-400 rounded-xl group-hover:border-emerald-500 transition-all duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-300"></div>
                </div>
                <div className="space-y-1">
                  <p className="text-xs sm:text-sm font-bold text-emerald-800 leading-tight">
                    {plant.name}
                  </p>
                  <p className="text-xs text-gray-600 leading-tight">{plant.guj}</p>
                  <p className="text-xs sm:text-sm font-bold text-emerald-600">{plant.price}</p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-6">
            <button 
              onClick={() => scrollToSection("plants")}
              className="text-emerald-600 hover:text-emerald-800 font-semibold text-sm sm:text-base underline decoration-2 underline-offset-4 hover:scale-105 transition-all duration-300"
            >
              View All Plants →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}