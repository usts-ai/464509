import React from 'react';
import { motion } from 'framer-motion';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaEnvelope } from 'react-icons/fa';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const footerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: 0.5,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.3 }
    }
  };

  const socialLinks = [
    { icon: <FaFacebook />, label: 'Facebook' },
    { icon: <FaTwitter />, label: 'Twitter' },
    { icon: <FaInstagram />, label: 'Instagram' },
    { icon: <FaLinkedin />, label: 'LinkedIn' },
    { icon: <FaEnvelope />, label: 'Email' }
  ];

  const footerLinks = [
    { title: 'À Propos', links: ['Notre histoire', 'Comment ça marche', 'Équipe', 'Presse'] },
    { title: 'Support', links: ['Centre d\'aide', 'FAQ', 'Contact', 'Signaler un problème'] },
    { title: 'Légal', links: ['Conditions d\'utilisation', 'Politique de confidentialité', 'Cookies', 'Mentions légales'] }
  ];

  return (
    <motion.footer 
      className="bg-indigo-950 pt-12 pb-6 mt-10 relative overflow-hidden"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      variants={footerVariants}
    >
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500"></div>
      <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full -translate-y-1/2 translate-x-1/4 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-600/10 rounded-full translate-y-1/2 -translate-x-1/3 blur-3xl"></div>
      
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <motion.div 
            className="col-span-1 lg:col-span-1"
            variants={itemVariants}
          >
            <motion.div 
              className="flex items-center mb-4"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-indigo-600 rounded-lg flex items-center justify-center mr-3">
                <span className="text-white font-bold text-xl">L</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">LottoMVP</h3>
                <p className="text-xs text-blue-300">Système de Tirage au Sort</p>
              </div>
            </motion.div>
            <p className="text-blue-200 mb-5 text-sm">
              Notre plateforme innovante de tirage au sort offre une expérience utilisateur transparente et équitable.
              Participez à des tirages passionnants et suivez vos résultats en temps réel.
            </p>
            
            {/* Social Links */}
            <div className="flex space-x-3 mb-5">
              {socialLinks.map((social, index) => (
                <motion.a 
                  key={index} 
                  href="#" 
                  className="w-9 h-9 rounded-full bg-blue-900/60 flex items-center justify-center text-blue-300 hover:bg-blue-700 hover:text-white transition-all"
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                  title={social.label}
                  variants={itemVariants}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Footer Links */}
          {footerLinks.map((column, colIndex) => (
            <motion.div key={colIndex} className="col-span-1" variants={itemVariants}>
              <h4 className="text-white text-lg font-semibold mb-4">{column.title}</h4>
              <ul className="space-y-2">
                {column.links.map((link, linkIndex) => (
                  <motion.li key={linkIndex} variants={itemVariants}>
                    <a 
                      href="#" 
                      className="text-blue-300 hover:text-white transition-colors text-sm flex items-center"
                    >
                      <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mr-2 inline-block"></span>
                      {link}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
        
        {/* Bottom Section */}
        <motion.div 
          className="pt-6 mt-8 border-t border-blue-900/50 flex flex-col md:flex-row justify-between items-center text-sm text-blue-400"
          variants={itemVariants}
        >
          <p>&copy; {currentYear} LottoMVP. Tous droits réservés.</p>
          <div className="mt-3 md:mt-0 flex flex-wrap gap-x-6 gap-y-2 justify-center">
            <a href="#" className="hover:text-white transition-colors">Conditions d'utilisation</a>
            <a href="#" className="hover:text-white transition-colors">Politique de confidentialité</a>
            <a href="#" className="hover:text-white transition-colors">Accessibilité</a>
          </div>
        </motion.div>
      </div>
    </motion.footer>
  );
};

export default Footer;
