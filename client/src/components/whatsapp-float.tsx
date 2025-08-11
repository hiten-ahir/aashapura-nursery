export default function WhatsappFloat() {
  const openWhatsApp = () => {
    const encodedMessage = encodeURIComponent("Hi! I want to buy plants.");
    window.open(`https://wa.me/919586566500?text=${encodedMessage}`, "_blank");
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <button
        onClick={openWhatsApp}
        className="w-14 h-14 flex items-center justify-center bg-green-500 hover:bg-green-600 text-white rounded-full shadow-lg transition-transform duration-300 hover:scale-110"
        aria-label="Contact us on WhatsApp"
      >
        <i className="fab fa-whatsapp text-2xl"></i>
      </button>
    </div>
  );
}
