import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiPlusCircle, FiMinusCircle, FiCheck } from 'react-icons/fi';
import { Ingredient } from '../types/types';

interface SaladComposerProps {
  ingredients: Ingredient[];
  onAddToCart: (ingredients: Ingredient[]) => void;
}

const SaladComposer: React.FC<SaladComposerProps> = ({ ingredients, onAddToCart }) => {
  const [activeCategory, setActiveCategory] = useState<'base' | 'protein' | 'topping' | 'sauce'>('base');
  const [selectedIngredients, setSelectedIngredients] = useState<Ingredient[]>([]);
  const [currentStep, setCurrentStep] = useState<number>(1);
  
  const categories = [
    { id: 'base', name: 'Base', step: 1 },
    { id: 'protein', name: 'Protéines', step: 2 },
    { id: 'topping', name: 'Garnitures', step: 3 },
    { id: 'sauce', name: 'Sauces', step: 4 }
  ];

  const filteredIngredients = ingredients.filter(
    (ing) => ing.category === activeCategory && ing.available
  );

  const isIngredientSelected = (ingredient: Ingredient): boolean => {
    return selectedIngredients.some(item => item.id === ingredient.id);
  };

  const getTotalPrice = (): number => {
    return selectedIngredients.reduce((total, item) => {
      const quantity = item.doubled ? 2 : 1;
      return total + (item.price * quantity);
    }, 0);
  };

  const handleAddIngredient = (ingredient: Ingredient) => {
    if (isIngredientSelected(ingredient)) return;
    
    setSelectedIngredients([...selectedIngredients, { ...ingredient, doubled: false }]);
  };

  const handleRemoveIngredient = (id: string) => {
    setSelectedIngredients(selectedIngredients.filter(item => item.id !== id));
  };

  const handleDoubleIngredient = (id: string) => {
    setSelectedIngredients(
      selectedIngredients.map(item => 
        item.id === id ? { ...item, doubled: !item.doubled } : item
      )
    );
  };

  const handleNextStep = () => {
    const nextIndex = categories.findIndex(cat => cat.id === activeCategory) + 1;
    if (nextIndex < categories.length) {
      setActiveCategory(categories[nextIndex].id as 'base' | 'protein' | 'topping' | 'sauce');
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevStep = () => {
    const prevIndex = categories.findIndex(cat => cat.id === activeCategory) - 1;
    if (prevIndex >= 0) {
      setActiveCategory(categories[prevIndex].id as 'base' | 'protein' | 'topping' | 'sauce');
      setCurrentStep(currentStep - 1);
    }
  };

  const handleFinish = () => {
    if (selectedIngredients.length > 0) {
      onAddToCart(selectedIngredients);
      // Reset composer
      setSelectedIngredients([]);
      setActiveCategory('base');
      setCurrentStep(1);
    }
  };

  return (
    <section id="composer" className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-block bg-green-100 text-green-800 text-sm font-medium px-3 py-1 rounded-full mb-3">
            Personnalisation
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Composez votre salade
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Créez la salade de vos rêves en sélectionnant vos ingrédients préférés parmi notre sélection de produits frais.
          </p>
        </motion.div>

        {/* Progress Stepper */}
        <div className="mb-10">
          <div className="flex justify-between items-center max-w-2xl mx-auto">
            {categories.map((category, index) => (
              <div key={category.id} className="flex flex-col items-center relative">
                <motion.div
                  className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    currentStep >= category.step ? 'bg-green-600 text-white' : 'bg-gray-200 text-gray-500'
                  }`}
                  whileHover={{ scale: 1.1 }}
                  onClick={() => {
                    // Only allow going back
                    if (category.step < currentStep) {
                      setActiveCategory(category.id as 'base' | 'protein' | 'topping' | 'sauce');
                      setCurrentStep(category.step);
                    }
                  }}
                  style={{ cursor: category.step < currentStep ? 'pointer' : 'default' }}
                >
                  {currentStep > category.step ? (
                    <FiCheck className="text-lg" />
                  ) : (
                    <span>{category.step}</span>
                  )}
                </motion.div>
                <span className={`text-sm mt-2 ${currentStep >= category.step ? 'text-green-600 font-medium' : 'text-gray-500'}`}>
                  {category.name}
                </span>
                {index < categories.length - 1 && (
                  <div 
                    className={`absolute top-5 w-full h-0.5 left-1/2 ${
                      currentStep > category.step ? 'bg-green-600' : 'bg-gray-200'
                    }`}
                    style={{
                      width: '100%',
                      transform: 'translateY(-50%)'
                    }}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Ingredients Selection */}
          <div className="md:col-span-2">
            <div className="bg-white rounded-xl shadow p-6">
              <h3 className="text-xl font-semibold text-gray-800 mb-6">
                Sélectionnez vos {activeCategory === 'base' ? 'bases' : 
                                  activeCategory === 'protein' ? 'protéines' : 
                                  activeCategory === 'topping' ? 'garnitures' : 'sauces'}
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {filteredIngredients.map((ingredient) => (
                  <motion.div
                    key={ingredient.id}
                    whileHover={{ y: -3 }}
                    className={`p-4 rounded-lg cursor-pointer ${
                      isIngredientSelected(ingredient) 
                        ? 'bg-green-50 border-2 border-green-500' 
                        : 'bg-gray-50 border border-gray-200'
                    }`}
                    onClick={() => handleAddIngredient(ingredient)}
                  >
                    <div className="flex items-center">
                      <div className="w-20 h-20 rounded-lg overflow-hidden mr-4">
                        <img 
                          src={ingredient.image} 
                          alt={ingredient.name} 
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-grow">
                        <h4 className="font-medium text-gray-800">{ingredient.name}</h4>
                        <p className="text-sm text-gray-500 line-clamp-2">{ingredient.description}</p>
                        <div className="flex justify-between items-center mt-2">
                          <span className="text-green-600 font-medium">{ingredient.price.toFixed(2)} €</span>
                          {isIngredientSelected(ingredient) ? (
                            <FiCheck className="text-green-600 text-lg" />
                          ) : (
                            <FiPlusCircle className="text-gray-400 hover:text-green-600 text-lg" />
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}

                {filteredIngredients.length === 0 && (
                  <div className="col-span-full p-8 bg-gray-50 rounded-lg text-center">
                    <p className="text-gray-600">
                      Aucun ingrédient disponible dans cette catégorie actuellement.
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-8 flex justify-between">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  disabled={currentStep === 1}
                  onClick={handlePrevStep}
                  className={`px-6 py-2 rounded ${
                    currentStep === 1
                      ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  Précédent
                </motion.button>
                
                {currentStep < categories.length ? (
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleNextStep}
                    className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700"
                  >
                    Suivant
                  </motion.button>
                ) : (
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleFinish}
                    className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700"
                  >
                    Ajouter au panier
                  </motion.button>
                )}
              </div>
            </div>
          </div>

          {/* Selected Ingredients Summary */}
          <div className="md:col-span-1">
            <div className="bg-white rounded-xl shadow p-6 sticky top-24">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Votre salade</h3>
              
              {selectedIngredients.length === 0 ? (
                <div className="py-8 text-center text-gray-500">
                  <p>Vous n'avez pas encore sélectionné d'ingrédients.</p>
                </div>
              ) : (
                <>
                  <div className="space-y-3 max-h-80 overflow-y-auto mb-4">
                    <AnimatePresence>
                      {selectedIngredients.map((ingredient) => (
                        <motion.div
                          key={ingredient.id}
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -20 }}
                          className="flex items-center justify-between bg-gray-50 p-3 rounded-lg"
                        >
                          <div className="flex items-center">
                            <img 
                              src={ingredient.image} 
                              alt={ingredient.name} 
                              className="w-10 h-10 rounded object-cover mr-3"
                            />
                            <div>
                              <p className="text-sm font-medium">{ingredient.name}</p>
                              <div className="flex items-center text-xs text-gray-500">
                                {ingredient.doubled ? (
                                  <span className="text-green-600">Quantité: x2</span>
                                ) : (
                                  <span>Quantité: x1</span>
                                )}
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center">
                            <span className="text-sm font-medium mr-2">
                              {(ingredient.price * (ingredient.doubled ? 2 : 1)).toFixed(2)} €
                            </span>
                            <div className="flex space-x-1">
                              <button 
                                onClick={() => handleDoubleIngredient(ingredient.id)}
                                className={`p-1 rounded ${ingredient.doubled ? 'bg-green-100 text-green-700' : 'bg-gray-200 text-gray-600'} hover:bg-green-200`}
                              >
                                {ingredient.doubled ? <FiMinusCircle /> : <FiPlusCircle />}
                              </button>
                              <button 
                                onClick={() => handleRemoveIngredient(ingredient.id)}
                                className="p-1 rounded bg-red-100 text-red-600 hover:bg-red-200"
                              >
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                  <polyline points="3 6 5 6 21 6"></polyline>
                                  <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"></path>
                                  <line x1="10" y1="11" x2="10" y2="17"></line>
                                  <line x1="14" y1="11" x2="14" y2="17"></line>
                                </svg>
                              </button>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>

                  <div className="border-t pt-4">
                    <div className="flex justify-between items-center text-gray-800">
                      <span className="font-medium">Sous-total:</span>
                      <span className="font-bold text-lg">{getTotalPrice().toFixed(2)} €</span>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SaladComposer;
