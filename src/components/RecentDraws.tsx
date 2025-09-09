import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaCheck, FaTimes, FaClock } from 'react-icons/fa';

const RecentDraws: React.FC = () => {
  const [hovered, setHovered] = useState<number | null>(null);

  // Données mockées pour les tirages récents
  const recentDraws = [
    { 
      id: 1, 
      title: "Super Jackpot Hebdomadaire", 
      date: "4 Septembre 2025", 
      prize: "1000€", 
      status: "won",
      numbers: [7, 12, 23, 34, 45]
    },
    { 
      id: 2, 
      title: "Tirage Spécial Weekend", 
      date: "30 Août 2025", 
      prize: "250€", 
      status: "lost",
      numbers: [3, 16, 25, 38, 49]
    },
    { 
      id: 3, 
      title: "Jackpot Surprise", 
      date: "25 Août 2025", 
      prize: "500€", 
      status: "won",
      numbers: [5, 18, 22, 33, 41]
    },
    { 
      id: 4, 
      title: "Tirage Flash", 
      date: "20 Août 2025", 
      prize: "150€", 
      status: "pending",
      numbers: [2, 14, 29, 37, 43]
    },
  ];

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
    hover: { scale: 1.02, backgroundColor: 'rgba(79, 70, 229, 0.2)' }
  };

  const renderStatus = (status: string) => {
    switch(status) {
      case 'won':
        return (
          <div className="flex items-center text-green-400 text-sm font-medium">
            <FaCheck className="mr-1" />
            <span>Gagné</span>
          </div>
        );
      case 'lost':
        return (
          <div className="flex items-center text-red-400 text-sm font-medium">
            <FaTimes className="mr-1" />
            <span>Perdu</span>
          </div>
        );
      case 'pending':
        return (
          <div className="flex items-center text-yellow-400 text-sm font-medium">
            <FaClock className="mr-1" />
            <span>En attente</span>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <motion.div 
      className="bg-indigo-800/40 backdrop-blur-sm rounded-xl p-5 shadow-lg border border-blue-700/30"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex justify-between items-center mb-5">
        <h2 className="text-xl font-semibold text-white">Tirages Récents</h2>
        <motion.button 
          className="text-sm text-blue-300 hover:text-white flex items-center"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Voir tout
        </motion.button>
      </div>
      
      <div className="space-y-3">
        {recentDraws.map((draw, index) => (
          <motion.div 
            key={draw.id}
            className="p-4 rounded-lg bg-indigo-900/40 border border-blue-800/30 cursor-pointer"
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            whileHover="hover"
            transition={{ 
              duration: 0.3,
              delay: index * 0.1
            }}
            onMouseEnter={() => setHovered(draw.id)}
            onMouseLeave={() => setHovered(null)}
          >
            <div className="flex justify-between">
              <div>
                <h3 className="font-medium text-white mb-1">{draw.title}</h3>
                <p className="text-blue-300 text-sm">{draw.date}</p>
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-white">{draw.prize}</div>
                {renderStatus(draw.status)}
              </div>
            </div>
            
            {/* Numéros tirés - s'affichent uniquement au survol */}
            <motion.div 
              className="mt-3 flex space-x-2 items-center"
              initial={{ opacity: 0, height: 0 }}
              animate={{ 
                opacity: hovered === draw.id ? 1 : 0,
                height: hovered === draw.id ? 'auto' : 0
              }}
              transition={{ duration: 0.3 }}
            >
              <span className="text-xs text-blue-300 mr-1">Numéros tirés:</span>
              {draw.numbers.map((number, idx) => (
                <motion.div 
                  key={idx}
                  className="w-6 h-6 rounded-full bg-blue-700/50 flex items-center justify-center text-xs font-medium text-white"
                  initial={{ scale: 0 }}
                  animate={{ scale: hovered === draw.id ? 1 : 0 }}
                  transition={{ delay: idx * 0.05 }}
                >
                  {number}
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default RecentDraws;
