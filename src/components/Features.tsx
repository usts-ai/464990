import React from 'react';
import { motion } from 'framer-motion';
import { FiClock, FiThumbsUp, FiShield, FiRefreshCw } from 'react-icons/fi';

const Features: React.FC = () => {
  const features = [
    {
      icon: <FiClock />,
      title: 'Commandez en 2 minutes',
      description: 'Notre processus de commande simplifié vous permet de personnaliser et commander votre salade en un temps record.'
    },
    {
      icon: <FiThumbsUp />,
      title: 'Ingrédients frais',
      description: 'Nous sélectionnons soigneusement des ingrédients frais et locaux pour une salade savoureuse et nutritive.'
    },
    {
      icon: <FiShield />,
      title: 'Paiement sécurisé',
      description: 'Payez en toute sécurité avec votre carte bancaire ou vos tickets restaurant (Edenred, Swile, Up Déjeuner, Pluxee).'
    },
    {
      icon: <FiRefreshCw />,
      title: 'Personnalisation totale',
      description: 'Doublez vos ingrédients préférés et créez une salade qui correspond exactement à vos goûts.'
    }
  ];

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: 'easeOut'
      }
    }
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-block bg-green-100 text-green-800 text-sm font-medium px-3 py-1 rounded-full mb-3">
            Pourquoi nous choisir
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Une expérience de commande optimisée
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Nous avons repensé notre processus de commande pour vous offrir la meilleure expérience possible,
            de la sélection des ingrédients jusqu'à la livraison.
          </p>
        </motion.div>

        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={fadeInUp}
              className="bg-white rounded-xl shadow-md p-6 transition-transform hover:scale-105"
            >
              <div className="bg-green-100 text-green-600 w-12 h-12 rounded-full flex items-center justify-center mb-4 text-xl">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Features;
