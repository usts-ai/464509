import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaHome, FaTrophy, FaTicketAlt, FaBell, FaUserCircle, FaBars, FaTimes } from 'react-icons/fa';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { id: 'dashboard', label: 'Tableau de bord', icon: <FaHome /> },
    { id: 'draws', label: 'Tirages', icon: <FaTrophy /> },
    { id: 'tickets', label: 'Mes tickets', icon: <FaTicketAlt /> },
    { id: 'notifications', label: 'Notifications', icon: <FaBell /> },
  ];

  const headerVariants = {
    hidden: { opacity: 0, y: -25 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  const menuItemVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.3 } }
  };

  const mobileMenuVariants = {
    closed: { opacity: 0, x: "100%" },
    open: { opacity: 1, x: 0, transition: { type: "spring", stiffness: 300, damping: 30 } }
  };

  return (
    <motion.header 
      className={`fixed top-0 left-0 right-0 z-50 ${
        scrolled 
          ? 'bg-indigo-900/90 backdrop-blur-md shadow-lg' 
          : 'bg-transparent'
      } transition-all duration-300`}
      variants={headerVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="container mx-auto px-4 py-3">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <motion.div 
            className="flex items-center"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
          >
            <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-indigo-600 rounded-lg flex items-center justify-center mr-3 shadow-lg">
              <span className="text-white font-bold text-xl">L</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">LottoMVP</h1>
              <p className="text-xs text-blue-300">Système de Tirage au Sort</p>
            </div>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {menuItems.map((item, index) => (
              <motion.button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`px-4 py-2 rounded-md flex items-center space-x-2 transition-all ${
                  activeTab === item.id
                    ? 'bg-blue-600 text-white'
                    : 'text-blue-200 hover:bg-blue-800/40'
                }`}
                variants={menuItemVariants}
                initial="hidden"
                animate="visible"
                transition={{ delay: 0.1 * index }}
                whileHover={{ scale: 1.05 }}
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </motion.button>
            ))}
          </div>

          {/* User Profile & Mobile Menu Button */}
          <div className="flex items-center space-x-3">
            <motion.div 
              className="hidden md:flex items-center space-x-2 px-3 py-1.5 rounded-full bg-blue-800/40 cursor-pointer"
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
            >
              <FaUserCircle className="text-xl text-blue-300" />
              <span className="text-sm text-blue-200">Mon Profil</span>
            </motion.div>

            <motion.button 
              className="md:hidden text-white p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              whileTap={{ scale: 0.9 }}
            >
              {mobileMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
            </motion.button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            className="fixed top-16 right-0 bottom-0 left-0 bg-indigo-900/95 backdrop-blur-md md:hidden"
            initial="closed"
            animate="open"
            exit="closed"
            variants={mobileMenuVariants}
          >
            <div className="flex flex-col p-5 space-y-4">
              {menuItems.map((item, index) => (
                <motion.button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`p-4 rounded-lg flex items-center space-x-3 transition-all ${
                    activeTab === item.id
                      ? 'bg-blue-600 text-white'
                      : 'text-blue-200 bg-blue-800/40'
                  }`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="text-xl">{item.icon}</span>
                  <span className="text-lg">{item.label}</span>
                </motion.button>
              ))}
              
              <motion.div 
                className="p-4 rounded-lg flex items-center space-x-3 text-blue-200 bg-blue-800/40 mt-auto"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                whileTap={{ scale: 0.95 }}
              >
                <FaUserCircle className="text-xl" />
                <span className="text-lg">Mon Profil</span>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;
