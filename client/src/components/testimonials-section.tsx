import { testimonials } from "@/data/plants";
import { whatsappMessages } from "@/data/plants";

export default function TestimonialsSection() {
  const openWhatsApp = (message: string) => {
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/919586566500?text=${encodedMessage}`, '_blank');
  };

  return (
    <section id="testimonials" className="py-20 bg-gradient-to-b from-green-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-lime-green/10 lime-green rounded-full font-poppins font-medium text-sm mb-4">
            Customer Love
          </span>
          <h2 className="font-poppins font-bold text-4xl md:text-5xl forest-green mb-6" data-testid="testimonials-title">
            What Our Customers Say
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto" data-testid="testimonials-subtitle">
            Hear from plant lovers who've transformed their spaces with our plants
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="botanical-card rounded-3xl p-8 text-center" data-testid={`testimonial-${testimonial.id}`}>
              <img 
                src={testimonial.image} 
                alt={`${testimonial.name} - Happy Customer`}
                className="w-16 h-16 rounded-full object-cover mx-auto mb-4 border-2 border-lime-green"
                data-testid={`testimonial-image-${testimonial.id}`}
              />
              <div className="flex justify-center mb-4">
                <div className="flex space-x-1" data-testid={`testimonial-rating-${testimonial.id}`}>
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <i key={i} className="fas fa-star golden"></i>
                  ))}
                </div>
              </div>
              <p className="text-gray-600 mb-4 italic" data-testid={`testimonial-message-${testimonial.id}`}>
                "{testimonial.message}"
              </p>
              <h4 className="font-poppins font-semibold forest-green" data-testid={`testimonial-name-${testimonial.id}`}>
                {testimonial.name}
              </h4>
              <p className="text-sm text-gray-500" data-testid={`testimonial-location-${testimonial.id}`}>
                {testimonial.location}
              </p>
            </div>
          ))}
          
          {/* Additional testimonial for even grid */}
          <div className="botanical-card rounded-3xl p-8 text-center lg:col-span-1" data-testid="testimonial-additional">
            <img 
              src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=300" 
              alt="Neha Joshi - Happy Customer"
              className="w-16 h-16 rounded-full object-cover mx-auto mb-4 border-2 border-lime-green"
            />
            <div className="flex justify-center mb-4">
              <div className="flex space-x-1">
                <i className="fas fa-star golden"></i>
                <i className="fas fa-star golden"></i>
                <i className="fas fa-star golden"></i>
                <i className="fas fa-star golden"></i>
                <i className="fas fa-star golden"></i>
              </div>
            </div>
            <p className="text-gray-600 mb-4 italic">
              "Fantastic customer service! They helped me choose the right plants for my apartment. Everything is growing beautifully."
            </p>
            <h4 className="font-poppins font-semibold forest-green">Neha Joshi</h4>
            <p className="text-sm text-gray-500">Anjar</p>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <p className="text-lg text-gray-600 mb-6" data-testid="testimonials-cta-text">
            Join hundreds of happy customers!
          </p>
          <button
            onClick={() => openWhatsApp("Hi, I would like to share my experience with Ashapura Nursery plants.")}
            className="inline-flex items-center px-8 py-4 bg-forest-green hover:bg-lime-green text-white rounded-full font-poppins font-semibold transition-colors"
            data-testid="button-share-experience"
          >
            <i className="fab fa-whatsapp mr-2"></i>
            Share Your Experience
          </button>
        </div>
      </div>
    </section>
  );
}
