import { galleryImages } from "@/data/plants";

export default function GallerySection() {
  const openImageModal = (image: typeof galleryImages[0]) => {
    // In a real implementation, this would open a proper lightbox
    window.open(image.src, '_blank');
  };

  return (
    <section id="gallery" className="py-20 bg-gradient-to-b from-white to-green-50 leaf-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-lime-green/10 lime-green rounded-full font-poppins font-medium text-sm mb-4">
            Our Gallery
          </span>
          <h2 className="font-poppins font-bold text-4xl md:text-5xl forest-green mb-6" data-testid="gallery-title">
            Visual Trust & Plant Gallery
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto" data-testid="gallery-description">
            Take a virtual tour of our nursery and see the quality of our plants
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {galleryImages.map((image, index) => (
            <div
              key={image.id}
              className={`cursor-pointer ${index === 0 ? 'md:col-span-2 lg:col-span-1 lg:row-span-2' : index === 5 ? 'md:col-span-2 lg:col-span-1' : ''}`}
              onClick={() => openImageModal(image)}
              data-testid={`gallery-image-${image.id}`}
            >
              <img 
                src={image.src} 
                alt={image.alt} 
                className={`w-full object-cover rounded-2xl shadow-lg hover:scale-105 transition-transform duration-300 ${
                  index === 0 ? 'h-full' : 'h-64'
                }`}
              />
            </div>
          ))}
        </div>

        {/* Before/After Section */}
        <div className="bg-white rounded-3xl p-8 shadow-xl botanical-card mb-12">
          <h3 className="font-poppins font-bold text-2xl forest-green text-center mb-8" data-testid="growth-journey-title">
            Plant Growth Journey
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="text-center" data-testid="growth-before">
              <img 
                src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300" 
                alt="Plant Before" 
                className="w-full h-48 object-cover rounded-xl mb-4"
              />
              <h4 className="font-poppins font-semibold text-lg forest-green mb-2">Day 1: From Our Nursery</h4>
              <p className="text-gray-600">Healthy, well-rooted plants ready for transplanting</p>
            </div>
            <div className="text-center" data-testid="growth-after">
              <img 
                src="https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300" 
                alt="Plant After" 
                className="w-full h-48 object-cover rounded-xl mb-4"
              />
              <h4 className="font-poppins font-semibold text-lg forest-green mb-2">6 Months Later: In Your Garden</h4>
              <p className="text-gray-600">Thriving plants with proper care guidance</p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <p className="text-lg text-gray-600 mb-6" data-testid="gallery-cta-text">
            Want to see more? Visit us in person!
          </p>
          <button
            onClick={() => {
              const element = document.getElementById('location');
              if (element) element.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center px-8 py-4 bg-forest-green hover:bg-lime-green text-white rounded-full font-poppins font-semibold transition-colors"
            data-testid="button-visit-nursery"
          >
            <i className="fas fa-camera mr-2"></i>
            Visit Our Nursery
          </button>
        </div>
      </div>
    </section>
  );
}
