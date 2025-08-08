export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-gradient-to-b from-white to-green-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="relative z-10">
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                alt="Jayeshbhai Sanghar - Nursery Owner" 
                className="rounded-3xl shadow-2xl w-full h-96 object-cover"
                data-testid="owner-image"
              />
            </div>
            {/* Decorative botanical elements */}
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-lime-green/20 rounded-full animate-leaf-sway"></div>
            <div className="absolute -bottom-6 -right-6 w-16 h-16 bg-golden/30 organic-shape"></div>
          </div>
          
          <div>
            <div className="mb-6">
              <span className="inline-block px-4 py-2 bg-forest-green/10 forest-green rounded-full font-poppins font-medium text-sm mb-4">
                Meet Our Expert
              </span>
              <h2 className="font-poppins font-bold text-4xl md:text-5xl forest-green mb-4" data-testid="owner-name">
                Jayeshbhai Sanghar
              </h2>
              <p className="font-dancing text-xl lime-green mb-6" data-testid="owner-title">
                Passionate Plant Expert & Nursery Owner
              </p>
            </div>
            
            <div className="space-y-4 text-lg leading-relaxed" data-testid="owner-story">
              <p>
                With over <strong className="forest-green">15 years of dedication</strong> to nurturing plants and serving plant lovers across Kutch, I've built Ashapura Nursery as a trusted destination for premium quality plants.
              </p>
              <p>
                Rooted in the beautiful village of <strong className="forest-green">Bidada, Mandvi</strong>, our nursery represents a deep connection to the land and a commitment to bringing nature's beauty to every home.
              </p>
              <p>
                What makes our plants special? Each plant is carefully selected, lovingly nurtured, and backed by expert guidance to ensure it thrives in your space.
              </p>
            </div>
            
            <div className="mt-8 grid grid-cols-2 gap-6">
              <div className="text-center p-4 bg-white rounded-2xl shadow-lg botanical-card" data-testid="stat-experience">
                <div className="text-3xl font-bold forest-green">15+</div>
                <div className="text-sm text-gray-600">Years Experience</div>
              </div>
              <div className="text-center p-4 bg-white rounded-2xl shadow-lg botanical-card" data-testid="stat-customers">
                <div className="text-3xl font-bold forest-green">1000+</div>
                <div className="text-sm text-gray-600">Happy Customers</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
