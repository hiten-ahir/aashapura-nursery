import { whatsappMessages } from "@/data/plants";

export default function HeroSection() {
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
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden leaf-pattern">
      {/* Hero Background with Plants */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat" 
        style={{
          backgroundImage: `linear-gradient(rgba(45,92,62,0.4), rgba(125,179,66,0.3)), url('https://images.unsplash.com/photo-1416879595882-3373a0480b5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080')`
        }}
      />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        <div className="animate-float">
          {/* Logo Icon */}
          <div className="mb-6">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 backdrop-blur-md rounded-full">
              <i className="fas fa-seedling text-3xl text-white"></i>
            </div>
          </div>
          
          <h1 className="font-poppins font-bold text-5xl md:text-7xl mb-4" data-testid="hero-title">
            Ashapura Nursery
          </h1>
          <h2 className="font-dancing text-2xl md:text-3xl mb-6 golden" data-testid="hero-tagline">
            "Har Ghar Hariyali"
          </h2>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto leading-relaxed" data-testid="hero-subtitle">
            Bringing Nature to Your Home with Premium Plants & Trees
          </p>
          <p className="text-lg mb-12 max-w-2xl mx-auto opacity-90" data-testid="hero-description">
            Experience the finest collection of healthy plants, expert guidance, and affordable prices at Gujarat's trusted nursery
          </p>
          
          {/* Premium CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <button
              onClick={() => scrollToSection('location')}
              className="group relative premium-btn text-white px-8 py-4 rounded-full font-poppins font-semibold transition-all duration-300 hover:scale-105 border border-white/30"
              data-testid="button-visit-us"
            >
              <i className="fas fa-map-marker-alt mr-2"></i>
              Visit Us Today
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </button>
            <button
              onClick={() => openWhatsApp(whatsappMessages.buyPlants)}
              className="group relative bg-green-600/80 backdrop-blur-md hover:bg-green-600/90 text-white px-8 py-4 rounded-full font-poppins font-semibold transition-all duration-300 hover:scale-105"
              data-testid="button-whatsapp"
            >
              <i className="fab fa-whatsapp mr-2"></i>
              Chat on WhatsApp
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </button>
          </div>
        </div>
      </div>

      {/* Plant Highlights Strip */}
      <div className="absolute bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md py-6 border-t border-lime-green/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-4">
            <h3 className="font-poppins font-semibold forest-green text-lg" data-testid="bestsellers-title">
              🌟 Our Bestsellers
            </h3>
          </div>
          <div className="flex justify-center items-center space-x-8 overflow-x-auto">
            {/* Money Plant */}
            <div className="flex-shrink-0 text-center" data-testid="bestseller-money-plant">
              <img 
                src="https://images.unsplash.com/photo-1586985289906-406988974504?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300" 
                alt="Money Plant" 
                className="w-16 h-16 rounded-full object-cover mb-2 mx-auto border-2 border-lime-green"
              />
              <p className="text-sm font-medium forest-green">Money Plant</p>
              <p className="text-xs text-gray-600">મની પ્લાન્ટ</p>
            </div>
            
            {/* Rose */}
            <div className="flex-shrink-0 text-center" data-testid="bestseller-rose">
              <img 
                src="https://images.unsplash.com/photo-1518895949257-7621c3c786d7?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300" 
                alt="Rose" 
                className="w-16 h-16 rounded-full object-cover mb-2 mx-auto border-2 border-lime-green"
              />
              <p className="text-sm font-medium forest-green">Rose</p>
              <p className="text-xs text-gray-600">ગુલાબ</p>
            </div>
            
            {/* Tulsi */}
            <div className="flex-shrink-0 text-center" data-testid="bestseller-tulsi">
              <img 
                src="https://pixabay.com/get/g71ae8da527e0a6ff8db163ebdbe267bf142ad7a5c3ddec00781fb9e68563360556592b7dcc93362d9e6b7b551dd59501d5bb4bf074dc4907e46f0593e0717251_1280.jpg" 
                alt="Tulsi" 
                className="w-16 h-16 rounded-full object-cover mb-2 mx-auto border-2 border-lime-green"
              />
              <p className="text-sm font-medium forest-green">Holy Basil</p>
              <p className="text-xs text-gray-600">તુલસી</p>
            </div>
            
            {/* Hibiscus */}
            <div className="flex-shrink-0 text-center" data-testid="bestseller-hibiscus">
              <img 
                src="https://pixabay.com/get/g3cd44d4a67c1fd6a34ee1958a8af189ca96a5b2a4dea30a1e41710015a4d9f53ffe0c88f00c0e158280e2a6dc8cde2c3e18d4ba325d4b4d0cf5373547d58a8e5_1280.jpg" 
                alt="Hibiscus" 
                className="w-16 h-16 rounded-full object-cover mb-2 mx-auto border-2 border-lime-green"
              />
              <p className="text-sm font-medium forest-green">Hibiscus</p>
              <p className="text-xs text-gray-600">જાસુદ</p>
            </div>
            
            {/* Marigold */}
            <div className="flex-shrink-0 text-center" data-testid="bestseller-marigold">
              <img 
                src="https://pixabay.com/get/gd61af5d85fa7fe1f6dfa34aaa916f7848d1771fdb5ac916fecdfba67114f975b0406cc4fa08e384a46cac2d138a809e228f0cfd62053af3ca56b70004294074d_1280.jpg" 
                alt="Marigold" 
                className="w-16 h-16 rounded-full object-cover mb-2 mx-auto border-2 border-lime-green"
              />
              <p className="text-sm font-medium forest-green">Marigold</p>
              <p className="text-xs text-gray-600">ટાગરી</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
