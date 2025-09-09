import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaClock, FaTicketAlt, FaUsers, FaTrophy } from 'react-icons/fa';

const UpcomingDraw: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 2,
    hours: 14,
    minutes: 35,
    seconds: 42
  });

  // Timer pour le compte à rebours
  useEffect(() => {
    const timer = setInterval(() => {
      if (timeLeft.seconds > 0) {
        setTimeLeft({ ...timeLeft, seconds: timeLeft.seconds - 1 });
      } else if (timeLeft.minutes > 0) {
        setTimeLeft({ ...timeLeft, minutes: timeLeft.minutes - 1, seconds: 59 });
      } else if (timeLeft.hours > 0) {
        setTimeLeft({ ...timeLeft, hours: timeLeft.hours - 1, minutes: 59, seconds: 59 });
      } else if (timeLeft.days > 0) {
        setTimeLeft({ ...timeLeft, days: timeLeft.days - 1, hours: 23, minutes: 59, seconds: 59 });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  // Variants pour les animations
  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.6,
        when: "beforeChildren",
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 }
  };

  const pulseVariants = {
    pulse: {
      scale: [1, 1.02, 1],
      transition: {
        duration: 2,
        repeat: Infinity,
        repeatType: "reverse" as const
      }
    }
  };

  return (
    <motion.div 
      className="bg-gradient-to-r from-indigo-800/70 to-blue-900/70 backdrop-blur-sm rounded-xl overflow-hidden shadow-lg border border-indigo-700/30 relative"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Image de fond avec overlay */}
      <div className="absolute inset-0 overflow-hidden z-0">
        <img 
          src="https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1920&q=80" 
          alt="Tirage au sort" 
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-indigo-900/90 to-indigo-800/30"></div>
      </div>
      
      <div className="relative z-10 p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between">
          <motion.div variants={itemVariants} className="mb-4 md:mb-0">
            <div className="inline-block bg-blue-700/70 text-blue-200 text-xs px-2.5 py-1 rounded-full mb-3">
              Prochain Tirage
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-white mb-1.5">Super Jackpot Mensuel</h2>
            <div className="flex items-center text-blue-300">
              <FaClock className="mr-2 text-sm" />
              <span>11 Septembre 2025 à 20:00</span>
            </div>
          </motion.div>
          
          <motion.div 
            variants={pulseVariants}
            animate="pulse"
            className="py-2 px-4 bg-gradient-to-r from-green-500 to-emerald-600 rounded-lg text-white font-bold text-xl md:text-3xl shadow-lg flex items-center justify-center"
          >
            <FaTrophy className="mr-2 text-yellow-200" />
            <span>2500 €</span>
          </motion.div>
        </div>
        
        {/* Countdown Timer */}
        <motion.div 
          variants={itemVariants}
          className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-6"
        >
          {[
            { label: 'Jours', value: timeLeft.days },
            { label: 'Heures', value: timeLeft.hours },
            { label: 'Minutes', value: timeLeft.minutes },
            { label: 'Secondes', value: timeLeft.seconds }
          ].map((item, index) => (
            <div key={index} className="bg-indigo-900/50 backdrop-blur-md rounded-lg border border-blue-700/30 p-3 text-center">
              <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-white">
                {item.value < 10 ? `0${item.value}` : item.value}
              </div>
              <div className="text-xs text-blue-300">{item.label}</div>
            </div>
          ))}
        </motion.div>
        
        {/* Stats & Action */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mt-4">
          <motion.div variants={itemVariants} className="flex space-x-4 w-full sm:w-auto">
            <div className="flex items-center">
              <FaUsers className="text-blue-400 mr-2" />
              <div>
                <div className="text-sm text-blue-300">Participants</div>
                <div className="text-xl font-bold text-white">147</div>
              </div>
            </div>
            <div className="flex items-center">
              <FaTicketAlt className="text-blue-400 mr-2" />
              <div>
                <div className="text-sm text-blue-300">Tickets</div>
                <div className="text-xl font-bold text-white">312</div>
              </div>
            </div>
          </motion.div>
          
          <motion.button 
            variants={itemVariants}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-full sm:w-auto px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-medium rounded-lg flex items-center justify-center transition-all shadow-lg"
          >
            <FaTicketAlt className="mr-2" />
            Participer maintenant
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default UpcomingDraw;
