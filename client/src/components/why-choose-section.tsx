export default function WhyChooseSection() {
  const benefits = [
    {
      icon: "fas fa-seedling",
      title: "Wide Variety",
      description: "Over 60+ different species of healthy plants including flowering, foliage, fruit trees, and medicinal plants"
    },
    {
      icon: "fas fa-tags",
      title: "Affordable Prices",
      description: "Best prices in the region without compromising on quality. We believe everyone deserves beautiful plants"
    },
    {
      icon: "fas fa-user-graduate",
      title: "Expert Guidance",
      description: "15+ years of experience in plant care. Free consultation on plant selection, care, and maintenance"
    },
    {
      icon: "fas fa-truck",
      title: "Local Delivery",
      description: "Convenient delivery service across Mandvi, Kutch region. Safe transportation of your plants"
    }
  ];

  const additionalBenefits = [
    "Plant health guarantee",
    "Care instruction cards",
    "Soil & fertilizer advice",
    "Seasonal plant recommendations",
    "WhatsApp support",
    "Local varieties expertise"
  ];

  return (
    <section id="why-choose" className="py-20 text-white bg-gradient-to-br from-emerald-900 via-emerald-800 to-emerald-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="font-poppins font-bold text-4xl md:text-5xl mb-6" data-testid="why-choose-title">
            Why Choose Ashapura Nursery?
          </h2>
          <p className="text-xl opacity-90 max-w-3xl mx-auto" data-testid="why-choose-subtitle">
            Our commitment to quality, expertise, and customer satisfaction sets us apart
          </p>
        </div>

        {/* USPs Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {benefits.map((benefit, index) => (
            <div key={index} className="text-center group" data-testid={`benefit-${index}`}>
              <div className="bg-white/20 backdrop-blur-md rounded-3xl p-8 mb-4 group-hover:bg-white/30 transition-all duration-300 hover:scale-105">
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className={`${benefit.icon} text-2xl text-white`}></i>
                </div>
                <h3 className="font-poppins font-semibold text-xl mb-3" data-testid={`benefit-title-${index}`}>
                  {benefit.title}
                </h3>
                <p className="text-sm opacity-90 leading-relaxed" data-testid={`benefit-description-${index}`}>
                  {benefit.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Benefits */}
        <div className="text-center">
          <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 max-w-4xl mx-auto">
            <h3 className="font-poppins font-semibold text-2xl mb-6" data-testid="additional-benefits-title">
              Additional Benefits
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
              {additionalBenefits.map((benefit, index) => (
                <div key={index} className="flex items-center space-x-3" data-testid={`additional-benefit-${index}`}>
                  <i className="fas fa-check-circle golden text-xl"></i>
                  <span>{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
