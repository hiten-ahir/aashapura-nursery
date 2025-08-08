import { whatsappMessages } from "@/data/plants";

export default function WhatsappSection() {
  const openWhatsApp = (message: string) => {
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/919586566500?text=${encodedMessage}`, '_blank');
  };

  return (
    <section className="py-20 bg-green-600 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="animate-float">
          <i className="fab fa-whatsapp text-6xl mb-6"></i>
          <h2 className="font-poppins font-bold text-4xl md:text-5xl mb-6" data-testid="whatsapp-title">
            Have a Question?
          </h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto opacity-90" data-testid="whatsapp-description">
            Send us a WhatsApp message for instant plant advice, availability, or any queries
          </p>
          
          {/* WhatsApp CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 mb-12">
            <button
              onClick={() => openWhatsApp(whatsappMessages.buyPlants)}
              className="bg-white text-green-600 px-8 py-4 rounded-full font-poppins font-semibold hover:bg-gray-100 transition-colors flex items-center"
              data-testid="button-buy-plants"
            >
              <i className="fab fa-whatsapp mr-2"></i>
              I want to buy plants
            </button>
            <button
              onClick={() => openWhatsApp(whatsappMessages.plantAdvice)}
              className="bg-white/20 backdrop-blur-md text-white border border-white/30 px-8 py-4 rounded-full font-poppins font-semibold hover:bg-white/30 transition-colors flex items-center"
              data-testid="button-plant-advice"
            >
              <i className="fas fa-question-circle mr-2"></i>
              I need plant advice
            </button>
          </div>
          
          {/* Contact Number */}
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 max-w-md mx-auto" data-testid="contact-number">
            <p className="text-sm opacity-75 mb-2">Or call directly:</p>
            <a href="tel:+919586566500" className="text-2xl font-poppins font-bold">
              +91 95865 66500
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
