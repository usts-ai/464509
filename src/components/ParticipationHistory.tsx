import React from 'react';
import { motion } from 'framer-motion';
import { FaTicketAlt, FaCheckCircle, FaTimesCircle } from 'react-icons/fa';

const ParticipationHistory: React.FC = () => {
  // Données mockées pour l'historique des participations
  const participationHistory = [
    { 
      id: 1, 
      draw: "Super Jackpot Hebdomadaire", 
      date: "4 Sep 2025", 
      ticketNumber: "A123456", 
      status: "won",
      prize: "120€"
    },
    { 
      id: 2, 
      draw: "Tirage Spécial Weekend", 
      date: "30 Août 2025", 
      ticketNumber: "B789012", 
      status: "lost",
      prize: "0€"
    },
    { 
      id: 3, 
      draw: "Jackpot Surprise", 
      date: "25 Août 2025", 
      ticketNumber: "C345678", 
      status: "won",
      prize: "25€"
    },
    { 
      id: 4, 
      draw: "Tirage Flash", 
      date: "20 Août 2025", 
      ticketNumber: "D901234", 
      status: "lost",
      prize: "0€"
    },
    { 
      id: 5, 
      draw: "Tirage Mensuel", 
      date: "15 Août 2025", 
      ticketNumber: "E567890", 
      status: "won",
      prize: "100€"
    }
  ];

  const containerVariants = {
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
    visible: { opacity: 1, y: 0 }
  };

  return (
    <motion.div 
      className="bg-indigo-800/40 backdrop-blur-sm rounded-xl p-5 shadow-lg border border-blue-700/30"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="flex justify-between items-center mb-5">
        <h2 className="text-xl font-semibold text-white">Mon Historique</h2>
        <motion.button 
          className="text-sm text-blue-300 hover:text-white flex items-center"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Voir tout
        </motion.button>
      </div>
      
      <div className="space-y-3">
        {participationHistory.map((item, index) => (
          <motion.div 
            key={item.id}
            className="p-3 rounded-lg bg-indigo-900/40 border border-blue-800/30 flex items-center justify-between"
            variants={itemVariants}
            whileHover={{ backgroundColor: 'rgba(79, 70, 229, 0.2)' }}
            transition={{ duration: 0.2 }}
          >
            <div className="flex items-center">
              <div className="mr-3 w-8 h-8 rounded-full bg-indigo-700/50 flex items-center justify-center">
                <FaTicketAlt className="text-blue-300" />
              </div>
              <div>
                <div className="font-medium text-white text-sm">{item.draw}</div>
                <div className="text-xs text-blue-300 flex items-center space-x-2">
                  <span>{item.date}</span>
                  <span className="w-1 h-1 rounded-full bg-blue-500"></span>
                  <span>Ticket #{item.ticketNumber}</span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center">
              <div className={`font-medium ${item.status === 'won' ? 'text-green-400' : 'text-red-400'} text-right mr-2`}>
                {item.prize}
              </div>
              {item.status === 'won' ? (
                <FaCheckCircle className="text-green-400" />
              ) : (
                <FaTimesCircle className="text-red-400" />
              )}
            </div>
          </motion.div>
        ))}
      </div>
      
      {/* Résumé statistique */}
      <div className="mt-4 pt-4 border-t border-blue-800/30 grid grid-cols-2 gap-3 text-center">
        <motion.div 
          className="bg-indigo-900/40 rounded-lg p-2"
          variants={itemVariants}
        >
          <div className="text-sm text-blue-300">Taux de Réussite</div>
          <div className="text-xl font-bold text-white">60%</div>
        </motion.div>
        
        <motion.div 
          className="bg-indigo-900/40 rounded-lg p-2"
          variants={itemVariants}
        >
          <div className="text-sm text-blue-300">Gain Total</div>
          <div className="text-xl font-bold text-white">245€</div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default ParticipationHistory;
