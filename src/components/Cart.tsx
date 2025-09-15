import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CartItem } from '../types/types';
import { FiShoppingBag, FiPlus, FiMinus, FiTrash2, FiX, FiCreditCard } from 'react-icons/fi';

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (id: string, quantity: number) => void;
  onRemoveItem: (id: string) => void;
}

const Cart: React.FC<CartProps> = ({ isOpen, onClose, cartItems, onUpdateQuantity, onRemoveItem }) => {
  const [paymentMethod, setPaymentMethod] = useState<string>('credit-card');
  const [checkoutStep, setCheckoutStep] = useState<number>(1);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);

  const cartTotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
  const deliveryFee = cartTotal > 30 ? 0 : 3.9;
  const finalTotal = cartTotal + deliveryFee;

  const handleCheckout = () => {
    if (checkoutStep === 1) {
      setCheckoutStep(2);
      return;
    }
    
    setIsProcessing(true);
    // Simuler le traitement du paiement
    setTimeout(() => {
      setIsProcessing(false);
      setCheckoutStep(3);
    }, 2000);
  };

  const resetCheckout = () => {
    setCheckoutStep(1);
    onClose();
  };

  const paymentMethods = [
    { id: 'credit-card', name: 'Carte bancaire', icon: <FiCreditCard /> },
    { id: 'edenred', name: 'Edenred', icon: <span className="font-bold">E</span> },
    { id: 'swile', name: 'Swile', icon: <span className="font-bold">S</span> },
    { id: 'up', name: 'Up Déjeuner', icon: <span className="font-bold">U</span> },
    { id: 'pluxee', name: 'Pluxee', icon: <span className="font-bold">P</span> },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 z-40"
            onClick={onClose}
          />
          
          {/* Cart Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', ease: 'easeInOut', duration: 0.3 }}
            className="fixed top-0 right-0 h-full w-full sm:w-96 bg-white shadow-xl z-50 overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
              <div className="flex items-center">
                <FiShoppingBag className="text-green-600 mr-2" size={20} />
                <h2 className="text-xl font-semibold text-gray-800">
                  {checkoutStep === 1 ? 'Votre panier' : 
                   checkoutStep === 2 ? 'Paiement' : 
                   'Commande confirmée'}
                </h2>
              </div>
              <button onClick={checkoutStep === 3 ? resetCheckout : onClose} className="text-gray-500 hover:text-gray-700">
                <FiX size={20} />
              </button>
            </div>

            {/* Content */}
            <div className="flex-grow overflow-y-auto">
              <AnimatePresence mode="wait">
                {checkoutStep === 1 && (
                  <motion.div
                    key="cart-items"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    {cartItems.length === 0 ? (
                      <div className="p-6 text-center">
                        <div className="bg-gray-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                          <FiShoppingBag className="text-gray-500" size={24} />
                        </div>
                        <h3 className="text-gray-600 font-medium mb-2">Votre panier est vide</h3>
                        <p className="text-gray-500 text-sm mb-4">Ajoutez des salades ou composez votre propre création.</p>
                        <button 
                          onClick={onClose} 
                          className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors duration-300"
                        >
                          Continuer vos achats
                        </button>
                      </div>
                    ) : (
                      <>
                        <div className="p-6">
                          <div className="space-y-4">
                            {cartItems.map((item) => (
                              <motion.div
                                key={item.id}
                                layout
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, height: 0, y: -10 }}
                                className="flex items-center bg-gray-50 p-3 rounded-lg"
                              >
                                <div className="flex-grow">
                                  <h3 className="font-medium text-gray-800">{item.name}</h3>
                                  <div className="flex items-center mt-1">
                                    <span className="text-sm text-gray-500">
                                      {item.price.toFixed(2)} € x {item.quantity}
                                    </span>
                                    <span className="mx-2 text-gray-400">|</span>
                                    <span className="text-sm font-medium text-green-600">
                                      {(item.price * item.quantity).toFixed(2)} €
                                    </span>
                                  </div>
                                </div>
                                <div className="flex items-center space-x-2">
                                  <button 
                                    onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                                    disabled={item.quantity <= 1}
                                    className={`p-1 rounded ${item.quantity <= 1 ? 'bg-gray-200 text-gray-400' : 'bg-gray-200 text-gray-600 hover:bg-gray-300'}`}
                                  >
                                    <FiMinus size={16} />
                                  </button>
                                  <span className="text-gray-800 w-6 text-center">{item.quantity}</span>
                                  <button 
                                    onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                                    className="p-1 rounded bg-gray-200 text-gray-600 hover:bg-gray-300"
                                  >
                                    <FiPlus size={16} />
                                  </button>
                                  <button 
                                    onClick={() => onRemoveItem(item.id)}
                                    className="p-1 rounded bg-red-100 text-red-600 hover:bg-red-200 ml-2"
                                  >
                                    <FiTrash2 size={16} />
                                  </button>
                                </div>
                              </motion.div>
                            ))}
                          </div>
                        </div>

                        <div className="p-6 bg-gray-50 space-y-3">
                          <div className="flex justify-between text-gray-700">
                            <span>Sous-total</span>
                            <span>{cartTotal.toFixed(2)} €</span>
                          </div>
                          <div className="flex justify-between text-gray-700">
                            <span>Frais de livraison</span>
                            <span>{deliveryFee === 0 ? 'Gratuit' : `${deliveryFee.toFixed(2)} €`}</span>
                          </div>
                          {deliveryFee > 0 && (
                            <div className="text-xs text-gray-500 italic">
                              Livraison gratuite à partir de 30€ d'achat
                            </div>
                          )}
                          <div className="pt-2 border-t border-gray-200 flex justify-between text-lg font-medium">
                            <span>Total</span>
                            <span className="text-green-600">{finalTotal.toFixed(2)} €</span>
                          </div>
                        </div>
                      </>
                    )}
                  </motion.div>
                )}

                {checkoutStep === 2 && (
                  <motion.div
                    key="payment"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="p-6"
                  >
                    <h3 className="text-lg font-medium text-gray-800 mb-4">Sélectionnez votre moyen de paiement</h3>
                    
                    <div className="space-y-3 mb-6">
                      {paymentMethods.map((method) => (
                        <div 
                          key={method.id}
                          onClick={() => setPaymentMethod(method.id)}
                          className={`p-4 border rounded-lg cursor-pointer flex items-center ${
                            paymentMethod === method.id ? 'border-green-500 bg-green-50' : 'border-gray-200'
                          }`}
                        >
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-3 ${
                            paymentMethod === method.id ? 'bg-green-600 text-white' : 'bg-gray-200 text-gray-600'
                          }`}>
                            {method.icon}
                          </div>
                          <span className="font-medium">{method.name}</span>
                          {paymentMethod === method.id && (
                            <motion.div 
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              className="ml-auto bg-green-600 text-white p-1 rounded-full"
                            >
                              <FiCheck size={16} />
                            </motion.div>
                          )}
                        </div>
                      ))}
                    </div>

                    <div className="space-y-4">
                      {paymentMethod === 'credit-card' && (
                        <>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Numéro de carte</label>
                            <input 
                              type="text"
                              placeholder="1234 5678 9012 3456"
                              className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-600"
                            />
                          </div>
                          <div className="flex space-x-4">
                            <div className="flex-1">
                              <label className="block text-sm font-medium text-gray-700 mb-1">Date d'expiration</label>
                              <input 
                                type="text"
                                placeholder="MM/AA"
                                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-600"
                              />
                            </div>
                            <div className="flex-1">
                              <label className="block text-sm font-medium text-gray-700 mb-1">CVV</label>
                              <input 
                                type="text"
                                placeholder="123"
                                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-600"
                              />
                            </div>
                          </div>
                        </>
                      )}

                      {paymentMethod !== 'credit-card' && (
                        <div className="bg-gray-50 p-4 rounded-md">
                          <p className="text-gray-600">Vous serez redirigé vers le service de paiement {
                            paymentMethod === 'edenred' ? 'Edenred' :
                            paymentMethod === 'swile' ? 'Swile' :
                            paymentMethod === 'up' ? 'Up Déjeuner' : 'Pluxee'
                          } pour finaliser votre transaction.</p>
                        </div>
                      )}
                    </div>

                    <div className="mt-6 bg-gray-50 p-4 rounded-md">
                      <div className="flex justify-between text-lg font-medium">
                        <span>Total à payer</span>
                        <span className="text-green-600">{finalTotal.toFixed(2)} €</span>
                      </div>
                    </div>
                  </motion.div>
                )}

                {checkoutStep === 3 && (
                  <motion.div
                    key="confirmation"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="p-6 text-center"
                  >
                    <motion.div 
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 300 }}
                      className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
                    >
                      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M20 6L9 17L4 12" stroke="#22C55E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </motion.div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-2">Merci pour votre commande !</h3>
                    <p className="text-gray-600 mb-6">
                      Votre commande #12345 a été confirmée et sera livrée dans les 30-45 minutes.
                    </p>
                    <button 
                      onClick={resetCheckout} 
                      className="bg-green-600 text-white px-6 py-3 rounded-md hover:bg-green-700 transition-colors duration-300"
                    >
                      Continuer vos achats
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Footer with action button */}
            {cartItems.length > 0 && checkoutStep < 3 && (
              <div className="px-6 py-4 border-t border-gray-200">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  disabled={isProcessing}
                  onClick={handleCheckout}
                  className="w-full bg-green-600 text-white py-3 rounded-md hover:bg-green-700 transition-colors duration-300 flex justify-center items-center"
                >
                  {isProcessing ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Traitement en cours...
                    </>
                  ) : (
                    checkoutStep === 1 ? 'Passer au paiement' : 'Confirmer et payer'
                  )}
                </motion.button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default Cart;

function FiCheck(props: { size: number }) {
  return (
    <svg width={props.size} height={props.size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 6L9 17L4 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}
