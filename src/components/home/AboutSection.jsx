import React from "react";
import { motion } from "framer-motion";
import { Award, Users, Heart } from "lucide-react";

export default function AboutSection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative overflow-hidden rounded-2xl shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1562322140-8baeececf3df?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Salon La Cannebi' Hair"
                className="w-full h-96 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            </div>
            
            {/* Floating Stats */}
            <div className="absolute -bottom-8 -right-8 bg-white rounded-2xl shadow-xl p-6 max-w-xs">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">2000+</p>
                  <p className="text-gray-600 text-sm">Clients satisfaits</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                L'Excellence au Cœur de 
                <span className="text-yellow-600"> Marseille</span>
              </h2>
              
              <p className="text-xl text-gray-600 leading-relaxed mb-6">
                Depuis plus de 15 ans, La Cannebi' Hair incarne l'art de la coiffure moderne 
                sur la mythique Canebière. Notre passion : révéler votre beauté unique à travers 
                des créations sur-mesure.
              </p>
              
              <p className="text-gray-600 leading-relaxed">
                Dans notre salon au design contemporain, nous combinons techniques traditionnelles 
                et innovations pour vous offrir une expérience exceptionnelle. Chaque coupe, 
                chaque couleur est pensée pour exprimer votre personnalité.
              </p>
            </div>

            {/* Values */}
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Award className="w-5 h-5 text-yellow-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Expertise Reconnue</h3>
                  <p className="text-gray-600">Formation continue et maîtrise des dernières tendances</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Heart className="w-5 h-5 text-yellow-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Passion & Créativité</h3>
                  <p className="text-gray-600">Chaque création est unique et reflète votre style</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}