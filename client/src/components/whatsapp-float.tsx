import { whatsappMessages } from "@/data/plants";

export default function WhatsappFloat() {
  const openWhatsApp = () => {
    const encodedMessage = encodeURIComponent(whatsappMessages.buyPlants);
    window.open(`https://wa.me/919586566500?text=${encodedMessage}`, '_blank');
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <button
        onClick={openWhatsApp}
        className="bg-green-500 hover:bg-green-600 text-white rounded-full p-4 shadow-lg transition-all duration-300 hover:scale-110 animate-float"
        data-testid="whatsapp-float-button"
        aria-label="Contact us on WhatsApp"
      >
        <i className="fab fa-whatsapp text-2xl"></i>
      </button>
    </div>
  );
}
