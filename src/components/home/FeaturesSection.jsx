import React from "react";
import { Scissors, Palette, Sparkles, Clock } from "lucide-react";
import { motion } from "framer-motion";

const features = [
  {
    icon: Scissors,
    title: "Coupe Experte",
    description: "Des coupes modernes et personnalisées adaptées à votre style et morphologie"
  },
  {
    icon: Palette,
    title: "Coloration Premium",
    description: "Techniques de coloration avancées avec des produits haut de gamme"
  },
  {
    icon: Sparkles,
    title: "Soins Luxueux",
    description: "Traitements capillaires sur-mesure pour révéler la beauté de vos cheveux"
  },
  {
    icon: Clock,
    title: "Service Express",
    description: "Prestations rapides et efficaces pour s'adapter à votre emploi du temps"
  }
];

export default function FeaturesSection() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Notre Savoir-Faire
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Découvrez l'excellence de nos prestations dans un cadre moderne et chaleureux, 
            où chaque détail compte pour votre satisfaction.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center group"
            >
              <div className="w-20 h-20 bg-gradient-to-br from-yellow-400 via-yellow-500 to-yellow-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <feature.icon className="w-10 h-10 text-white" />
              </div>
              
              <h3 className="text-xl font-semibold text-gray-900 mb-4">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}