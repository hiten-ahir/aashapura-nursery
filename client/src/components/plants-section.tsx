import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { plantCategories } from "@/data/plants";
import type { Plant } from "@shared/schema";

export default function PlantsSection() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const plantsPerPage = 8; // Adjust as needed

  const { data: plants = [], isLoading } = useQuery<Plant[]>({
    queryKey: ["/api/plants"],
  });

  const filteredPlants = plants.filter(plant => {
    if (selectedCategory === "all") return true;
    return plant.tags.some(tag => 
      tag.toLowerCase().includes(selectedCategory.toLowerCase())
    );
  });

  // Reset to page 1 when category changes
  const handleCategoryChange = (categoryId: string) => {
    setSelectedCategory(categoryId);
    setCurrentPage(1);
  };

  // Pagination logic
  const indexOfLastPlant = currentPage * plantsPerPage;
  const indexOfFirstPlant = indexOfLastPlant - plantsPerPage;
  const currentPlants = filteredPlants.slice(indexOfFirstPlant, indexOfLastPlant);
  const totalPages = Math.ceil(filteredPlants.length / plantsPerPage);

  const getTagColor = (tag: string) => {
    const lowercaseTag = tag.toLowerCase();
    if (lowercaseTag.includes('flowering')) return 'bg-pink-100 text-pink-700';
    if (lowercaseTag.includes('foliage')) return 'bg-green-100 text-green-700';
    if (lowercaseTag.includes('fruit')) return 'bg-orange-100 text-orange-700';
    if (lowercaseTag.includes('medicinal')) return 'bg-blue-100 text-blue-700';
    if (lowercaseTag.includes('palm')) return 'bg-green-100 text-green-700';
    if (lowercaseTag.includes('climber')) return 'bg-green-100 text-green-700';
    if (lowercaseTag.includes('aromatic') || lowercaseTag.includes('spice')) return 'bg-yellow-100 text-yellow-700';
    if (lowercaseTag.includes('fragrant')) return 'bg-purple-100 text-purple-700';
    return 'bg-gray-100 text-gray-700';
  };

  return (
    <section id="plants" className="py-20 bg-white leaf-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-lime-green/10 lime-green rounded-full font-poppins font-medium text-sm mb-4">
            Our Collection
          </span>
          <h2 className="font-poppins font-bold text-4xl md:text-5xl forest-green mb-6">
            Plant Categories & Showcase
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore our diverse collection of {plants.length}+ premium plants, categorized for your convenience
          </p>
        </div>

        {/* Category Tags */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {plantCategories.map((category) => (
            <Button
              key={category.id}
              onClick={() => handleCategoryChange(category.id)}
              variant={selectedCategory === category.id ? "default" : "outline"}
              className={`px-6 py-3 rounded-full font-poppins font-medium transition-colors ${
                selectedCategory === category.id
                  ? 'bg-forest-green text-white hover:bg-lime-green'
                  : 'bg-white forest-green border-forest-green hover:bg-forest-green hover:text-white'
              }`}
            >
              {category.icon} {category.name}
            </Button>
          ))}
        </div>

        {/* Plants Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {[...Array(plantsPerPage)].map((_, i) => (
              <div key={i} className="botanical-card rounded-2xl p-6 animate-pulse">
                <div className="w-full h-48 bg-gray-200 rounded-xl mb-4"></div>
                <div className="h-4 bg-gray-200 rounded mb-2"></div>
                <div className="h-3 bg-gray-200 rounded mb-2 w-3/4"></div>
                <div className="h-3 bg-gray-200 rounded w-1/2"></div>
              </div>
            ))}
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {currentPlants.map((plant) => (
                <div key={plant.id} className="botanical-card rounded-2xl p-6 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 hover-grow">
                  <img 
                    src={plant.images[0] || 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=400&h=300'} 
                    alt={plant.commonName} 
                    className="w-full h-48 object-cover rounded-xl mb-4"
                  />
                  <h3 className="font-poppins font-semibold text-lg forest-green mb-2">
                    {plant.commonName}
                  </h3>
                  <p className="text-sm text-gray-600 mb-2">
                    {plant.gujaratiName}
                  </p>
                  <p className="text-xs lime-green font-medium mb-3">
                    {plant.botanicalName}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {plant.tags.map((tag, index) => (
                      <Badge key={index} className={`px-2 py-1 rounded-full text-xs ${getTagColor(tag)}`}>
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-3 mt-10">
                <Button 
                  onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                  variant="outline"
                >
                  Previous
                </Button>
                {[...Array(totalPages)].map((_, index) => (
                  <Button
                    key={index}
                    onClick={() => setCurrentPage(index + 1)}
                    variant={currentPage === index + 1 ? "default" : "outline"}
                  >
                    {index + 1}
                  </Button>
                ))}
                <Button 
                  onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  variant="outline"
                >
                  Next
                </Button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
