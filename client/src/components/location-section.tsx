import { Button } from "@/components/ui/button";

export default function LocationSection() {
  const openGoogleMaps = () => {
    window.open("https://maps.google.com/?q=Aashapura+vadi+Bidada+Mandvi+Kutch", "_blank");
  };

  return (
    <section id="location" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Location Info */}
          <div>
            <span className="inline-block px-4 py-2 bg-forest-green/10 forest-green rounded-full font-poppins font-medium text-sm mb-4">
              Visit Our Nursery
            </span>
            <h2 className="font-poppins font-bold text-4xl md:text-5xl forest-green mb-6" data-testid="location-title">
              Find Us in Mandvi, Kutch
            </h2>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed" data-testid="location-description">
              Located in the heart of Kutch, our nursery is easily accessible from all major towns and villages in the region.
            </p>
            
            {/* Address Details */}
            <div className="space-y-6 mb-8">
              <div className="flex items-start space-x-4" data-testid="location-address">
                <div className="w-12 h-12 bg-forest-green/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <i className="fas fa-map-marker-alt forest-green text-xl"></i>
                </div>
                <div>
                  <h3 className="font-poppins font-semibold text-lg forest-green mb-1">Address</h3>
                  <p className="text-gray-600">Aashapura vadi, Bidada, Mandvi Kutch, Gujarat</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4" data-testid="location-hours">
                <div className="w-12 h-12 bg-forest-green/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <i className="fas fa-clock forest-green text-xl"></i>
                </div>
                <div>
                  <h3 className="font-poppins font-semibold text-lg forest-green mb-1">Opening Hours</h3>
                  <p className="text-gray-600">Daily: 6:00 AM - 7:00 PM</p>
                  <p className="text-sm lime-green">Best time to visit: Morning 7-10 AM</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4" data-testid="location-accessibility">
                <div className="w-12 h-12 bg-forest-green/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <i className="fas fa-route forest-green text-xl"></i>
                </div>
                <div>
                  <h3 className="font-poppins font-semibold text-lg forest-green mb-1">Easily Reachable From</h3>
                  <p className="text-gray-600">Mandvi • Bhuj • Gandhidham • Adipur • Anjar</p>
                </div>
              </div>
            </div>
            
            {/* Navigation Button */}
            <Button
              onClick={openGoogleMaps}
              className="inline-flex items-center px-8 py-4 bg-forest-green hover:bg-lime-green text-white rounded-full font-poppins font-semibold transition-colors"
              data-testid="button-start-navigation"
            >
              <i className="fas fa-directions mr-2"></i>
              Start Navigation
            </Button>
          </div>
          
          {/* Map Container */}
          <div className="relative">
            <div className="bg-gray-200 rounded-3xl overflow-hidden shadow-2xl h-96" data-testid="map-container">
              {/* Embedded Google Map placeholder */}
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-forest-green/20 to-lime-green/20">
                <div className="text-center">
                  <i className="fas fa-map forest-green text-4xl mb-4"></i>
                  <p className="font-poppins font-semibold text-lg forest-green mb-2">Interactive Map</p>
                  <p className="text-gray-600">Click navigation for directions</p>
                </div>
              </div>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-20 h-20 bg-golden/20 rounded-full animate-float"></div>
            <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-lime-green/30 organic-shape"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
