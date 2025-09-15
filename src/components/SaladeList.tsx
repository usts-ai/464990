import React from 'react';
import { motion } from 'framer-motion';
import { Salade } from '../types/types';
import { FiPlus } from 'react-icons/fi';

interface SaladeListProps {
  salades: Salade[];
  onSaladeClick: (salade: Salade) => void;
}

const SaladeList: React.FC<SaladeListProps> = ({ salades, onSaladeClick }) => {
  return (
    <section id="salades" className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-block bg-green-100 text-green-800 text-sm font-medium px-3 py-1 rounded-full mb-3">
            Nos recettes
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Salades préparées avec soin
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Découvrez nos recettes exclusives, préparées avec des ingrédients frais et de qualité.
            Vous pouvez également personnaliser ces recettes selon vos envies !
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {salades.map((salade, index) => (
            <motion.div
              key={salade.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-xl shadow-md overflow-hidden"
            >
              <div className="relative">
                <img 
                  src={salade.image} 
                  alt={salade.name}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <motion.div 
                  className="absolute bottom-3 left-3 bg-green-600 text-white font-bold px-3 py-1 rounded-full text-sm"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 500, delay: index * 0.1 + 0.2 }}
                >
                  {salade.price.toFixed(2)} €
                </motion.div>
              </div>

              <div className="p-5">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">{salade.name}</h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{salade.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {salade.ingredients.slice(0, 3).map((ingredient, idx) => (
                    <span key={idx} className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded-full">
                      {ingredient.name}
                    </span>
                  ))}
                  {salade.ingredients.length > 3 && (
                    <span className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded-full">
                      +{salade.ingredients.length - 3}
                    </span>
                  )}
                </div>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => onSaladeClick(salade)}
                  className="w-full flex items-center justify-center bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 transition-colors duration-300"
                >
                  <FiPlus className="mr-2" />
                  Ajouter au panier
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SaladeList;
