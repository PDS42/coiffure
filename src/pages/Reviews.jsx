import React, { useState, useEffect } from "react";
import { Review } from "@/api/entities";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

export default function Reviews() {
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    loadReviews();
  }, []);

  const loadReviews = async () => {
    const data = await Review.list("-date");
    setReviews(data);
  };

  const renderStars = (rating) => {
    return Array(5).fill(0).map((_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
      />
    ));
  };

  const averageRating = reviews.length > 0 
    ? (reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length).toFixed(1)
    : 0;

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
              Avis <span className="text-yellow-400">Clients</span>
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed mb-8">
              Découvrez ce que nos clients pensent de leur expérience chez La Cannebi' Hair.
            </p>

            {/* Rating Summary */}
            <div className="flex justify-center items-center space-x-4">
              <div className="text-4xl font-bold text-yellow-400">{averageRating}</div>
              <div className="flex space-x-1">
                {renderStars(Math.round(averageRating))}
              </div>
              <div className="text-gray-300">({reviews.length} avis)</div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {reviews.map((review, index) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl transition-all duration-500 relative"
              >
                {/* Quote Icon */}
                <Quote className="w-8 h-8 text-yellow-400 mb-4 opacity-50" />

                {/* Rating */}
                <div className="flex items-center space-x-1 mb-4">
                  {renderStars(review.rating)}
                </div>

                {/* Comment */}
                <p className="text-gray-700 leading-relaxed mb-6 italic">
                  "{review.comment}"
                </p>

                {/* Client Info */}
                <div className="flex justify-between items-center">
                  <div>
                    <h4 className="font-semibold text-gray-900">{review.client_name}</h4>
                    {review.service_type && (
                      <p className="text-sm text-gray-500">{review.service_type}</p>
                    )}
                  </div>
                  {review.date && (
                    <div className="text-xs text-gray-400">
                      {new Date(review.date).toLocaleDateString('fr-FR')}
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          {reviews.length === 0 && (
            <div className="text-center py-16">
              <p className="text-gray-500 text-lg">Aucun avis disponible pour le moment.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}