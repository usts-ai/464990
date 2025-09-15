import React from 'react';
import { motion } from 'framer-motion';
import { FiFacebook, FiInstagram, FiTwitter, FiMail, FiPhone, FiMapPin } from 'react-icons/fi';

const Footer: React.FC = () => {
  const socialIcons = [
    { Icon: FiFacebook, href: '#', ariaLabel: 'Facebook' },
    { Icon: FiInstagram, href: '#', ariaLabel: 'Instagram' },
    { Icon: FiTwitter, href: '#', ariaLabel: 'Twitter' },
  ];

  const footerLinks = [
    { 
      title: 'À propos',
      links: [
        { name: 'Notre histoire', href: '#' },
        { name: 'Nos valeurs', href: '#' },
        { name: 'Nos engagements', href: '#' },
        { name: 'Nos restaurants', href: '#' },
      ] 
    },
    { 
      title: 'Aide',
      links: [
        { name: 'FAQ', href: '#' },
        { name: 'Livraison', href: '#' },
        { name: 'Retours', href: '#' },
        { name: 'Contact', href: '#' },
      ] 
    },
    { 
      title: 'Légal',
      links: [
        { name: 'Conditions d\'utilisation', href: '#' },
        { name: 'Politique de confidentialité', href: '#' },
        { name: 'Mentions légales', href: '#' },
        { name: 'Cookies', href: '#' },
      ] 
    },
  ];

  const contactInfo = [
    { Icon: FiMail, info: 'contact@saladecomposee.fr', href: 'mailto:contact@saladecomposee.fr' },
    { Icon: FiPhone, info: '01 23 45 67 89', href: 'tel:0123456789' },
    { Icon: FiMapPin, info: '123 Avenue des Champs-Élysées, Paris', href: 'https://maps.google.com' },
  ];

  return (
    <footer className="bg-white border-t border-gray-200 pt-12 pb-6">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="col-span-1"
          >
            <div className="flex items-center mb-4">
              <span className="text-xl font-bold text-red-600">Salade</span>
              <span className="text-xl font-bold text-green-600">Composée</span>
            </div>
            <p className="text-gray-600 mb-6">
              Des salades fraîches et personnalisables pour des repas sains et délicieux. Commandez en ligne pour une livraison rapide ou à emporter.
            </p>
            <div className="flex space-x-4">
              {socialIcons.map((item, index) => (
                <motion.a
                  key={index}
                  href={item.href}
                  aria-label={item.ariaLabel}
                  whileHover={{ scale: 1.1, color: '#4CAF50' }}
                  className="text-gray-600 hover:text-green-600 transition-colors duration-300"
                >
                  <item.Icon size={20} />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Footer Links */}
          {footerLinks.map((column, columnIndex) => (
            <motion.div
              key={columnIndex}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: columnIndex * 0.1 }}
              viewport={{ once: true }}
              className="col-span-1"
            >
              <h3 className="text-lg font-semibold mb-4 text-gray-800">{column.title}</h3>
              <ul className="space-y-3">
                {column.links.map((link, linkIndex) => (
                  <motion.li key={linkIndex}>
                    <a 
                      href={link.href} 
                      className="text-gray-600 hover:text-green-600 transition-colors duration-300 inline-block relative group"
                    >
                      {link.name}
                      <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-green-600 group-hover:w-full transition-all duration-300"></span>
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Contact & Newsletter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-12 pt-8 border-t border-gray-200"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="col-span-1">
              <h3 className="text-lg font-semibold mb-4 text-gray-800">Contactez-nous</h3>
              <ul className="space-y-3">
                {contactInfo.map((item, index) => (
                  <li key={index} className="flex items-center text-gray-600">
                    <item.Icon className="mr-2 text-green-600" size={18} />
                    <a href={item.href} className="hover:text-green-600 transition-colors duration-300">{item.info}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-1">
              <h3 className="text-lg font-semibold mb-4 text-gray-800">Newsletter</h3>
              <p className="text-gray-600 mb-4">Inscrivez-vous à notre newsletter pour recevoir nos offres exclusives.</p>
              <form className="flex w-full max-w-md">
                <input 
                  type="email" 
                  placeholder="Votre email" 
                  className="flex-grow px-4 py-2 rounded-l-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-transparent"
                  required
                />
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="bg-green-600 text-white px-4 py-2 rounded-r-md hover:bg-green-700 transition-colors duration-300"
                >
                  S'inscrire
                </motion.button>
              </form>
            </div>
          </div>
        </motion.div>

        {/* Copyright */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-8 pt-6 border-t border-gray-200 text-center"
        >
          <p className="text-gray-600 text-sm">
            &copy; {new Date().getFullYear()} SaladeComposée. Tous droits réservés.
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
