import React, { useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'framer-motion';

const Hero: React.FC = () => {
  const controls = useAnimation();
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      controls.start('visible');
    }
  }, [controls, isInView]);

  const fadeInUp = {
    hidden: { opacity: 0, y: 60 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } }
  };

  const staggerChildren = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  return (
    <section className="relative min-h-[80vh] md:min-h-screen flex items-center overflow-hidden">
      {/* Background Image with Parallax Effect */}
      <div className="absolute inset-0 z-0">
        <motion.div
          className="w-full h-full"
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
        >
          <div 
            className="w-full h-full bg-cover bg-center"
            style={{ 
              backgroundImage: 'url(https://images.pexels.com/photos/1640771/pexels-photo-1640771.jpeg)',
              backgroundAttachment: 'fixed'
            }}
          />
          <div className="absolute inset-0 bg-black bg-opacity-50" />
        </motion.div>
      </div>

      <div className="container mx-auto px-4 relative z-10 pt-24 pb-12 md:pt-0 md:pb-0">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <motion.div
            ref={ref}
            initial="hidden"
            animate={controls}
            variants={staggerChildren}
            className="text-white"
          >
            <motion.div variants={fadeInUp}>
              <span className="inline-block bg-green-600 text-white text-sm font-medium px-3 py-1 rounded-full mb-4">
                Nouveau concept
              </span>
            </motion.div>
            
            <motion.h1 
              variants={fadeInUp}
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight"
            >
              Composez votre salade <span className="text-green-400">idéale</span>
            </motion.h1>
            
            <motion.p 
              variants={fadeInUp}
              className="text-lg text-gray-100 mb-8 max-w-xl"
            >
              Créez une salade sur mesure avec nos ingrédients frais et de qualité. 
              Personnalisez chaque détail pour un repas sain et délicieux qui vous ressemble.
            </motion.p>
            
            <motion.div 
              variants={fadeInUp}
              className="flex flex-wrap gap-4"
            >
              <motion.a
                href="#composer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-green-600 text-white font-medium px-6 py-3 rounded-md hover:bg-green-700 transition-colors duration-300"
              >
                Composer ma salade
              </motion.a>
              <motion.a
                href="#salades"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="border-2 border-white text-white font-medium px-6 py-3 rounded-md hover:bg-white hover:text-green-800 transition-colors duration-300"
              >
                Nos recettes
              </motion.a>
            </motion.div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 100, rotate: -5 }}
            animate={{ opacity: 1, x: 0, rotate: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="hidden md:block"
          >
            <div className="relative">
              <motion.img
                src="https://images.pexels.com/photos/406152/pexels-photo-406152.jpeg"
                alt="Salade fraîche"
                className="rounded-lg shadow-2xl max-w-full h-auto transform rotate-3"
                whileHover={{ 
                  scale: 1.03, 
                  rotate: 0,
                  transition: { duration: 0.3 } 
                }}
              />
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2, duration: 0.5 }}
                className="absolute -bottom-8 -left-8 bg-white p-4 rounded-lg shadow-lg"
              >
                <div className="flex items-center">
                  <span className="text-green-600 text-3xl font-bold mr-2">4.9</span>
                  <div>
                    <div className="flex text-yellow-500">
                      {Array(5).fill('★').map((star, index) => (
                        <span key={index}>{star}</span>
                      ))}
                    </div>
                    <p className="text-gray-600 text-sm">Plus de 200 avis</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Animated Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 hidden md:flex flex-col items-center"
          animate={{ 
            y: [0, 10, 0],
          }}
          transition={{ 
            repeat: Infinity,
            duration: 1.5
          }}
        >
          <span className="text-white text-sm mb-2">Découvrir</span>
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            width="24" 
            height="24" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            className="text-white"
          >
            <line x1="12" y1="5" x2="12" y2="19"></line>
            <polyline points="19 12 12 19 5 12"></polyline>
          </svg>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
