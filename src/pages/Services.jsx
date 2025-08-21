import React, { useState, useEffect } from "react";
import { Service } from "@/api/entities";
import { motion } from "framer-motion";
import { Clock, Euro, Scissors, Palette, Sparkles, Heart } from "lucide-react";

const categoryIcons = {
  coupe: Scissors,
  couleur: Palette,
  soin: Sparkles,
  coiffage: Heart,
  autre: Scissors
};

const categoryColors = {
  coupe: "from-blue-400 to-blue-600",
  couleur: "from-purple-400 to-purple-600",
  soin: "from-green-400 to-green-600",
  coiffage: "from-pink-400 to-pink-600",
  autre: "from-gray-400 to-gray-600"
};

export default function Services() {
  const [services, setServices] = useState([]);
  const [activeCategory, setActiveCategory] = useState("all");

  useEffect(() => {
    loadServices();
  }, []);

  const loadServices = async () => {
    const data = await Service.list();
    setServices(data);
  };

  const categories = ["all", "coupe", "couleur", "soin", "coiffage"];
  const filteredServices = activeCategory === "all" 
    ? services 
    : services.filter(service => service.category === activeCategory);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Nos <span className="text-yellow-400">Services</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Découvrez notre gamme complète de prestations, 
              conçues pour sublimer votre beauté naturelle avec expertise et créativité.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-wrap justify-center gap-4 mb-16"
          >
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-8 py-3 rounded-full font-medium transition-all duration-300 ${
                  activeCategory === category
                    ? 'bg-yellow-600 text-white shadow-lg transform scale-105'
                    : 'bg-white text-gray-700 hover:bg-yellow-50 hover:text-yellow-600 border border-gray-200'
                }`}
              >
                {category === "all" ? "Tous" : category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            ))}
          </motion.div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredServices.map((service, index) => {
              const IconComponent = categoryIcons[service.category] || Scissors;
              const gradientClass = categoryColors[service.category] || categoryColors.autre;
              
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden group hover:shadow-2xl transition-all duration-500"
                >
                  {/* Service Image */}
                  {service.image_url && (
                    <div className="h-48 overflow-hidden">
                      <img
                        src={service.image_url}
                        alt={service.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                  )}

                  <div className="p-6 space-y-4">
                    {/* Icon & Title */}
                    <div className="flex items-center space-x-4">
                      <div className={`w-12 h-12 bg-gradient-to-br ${gradientClass} rounded-xl flex items-center justify-center`}>
                        <IconComponent className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="text-xl font-bold text-gray-900">{service.name}</h3>
                    </div>

                    {/* Description */}
                    <p className="text-gray-600 leading-relaxed">{service.description}</p>

                    {/* Price & Duration */}
                    <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                      <div className="flex items-center space-x-2 text-yellow-600">
                        <Euro className="w-4 h-4" />
                        <span className="font-semibold text-lg">{service.price}</span>
                      </div>
                      {service.duration && (
                        <div className="flex items-center space-x-2 text-gray-500">
                          <Clock className="w-4 h-4" />
                          <span className="text-sm">{service.duration}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {filteredServices.length === 0 && (
            <div className="text-center py-16">
              <p className="text-gray-500 text-lg">Aucun service trouvé dans cette catégorie.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}