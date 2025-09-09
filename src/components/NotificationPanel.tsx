import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBell, FaTrophy, FaTicketAlt, FaInfoCircle, FaExclamationCircle } from 'react-icons/fa';

const NotificationPanel: React.FC = () => {
  const [showAll, setShowAll] = useState(false);

  // Données mockées pour les notifications
  const notifications = [
    { 
      id: 1, 
      type: 'win', 
      title: "Félicitations ! Vous avez gagné !",
      message: "Votre ticket A123456 a gagné 120€ lors du Super Jackpot Hebdomadaire.", 
      time: "Il y a 2 heures",
      read: false
    },
    { 
      id: 2, 
      type: 'draw', 
      title: "Nouveau tirage disponible",
      message: "Le tirage Super Jackpot Mensuel est maintenant ouvert aux inscriptions.", 
      time: "Il y a 5 heures",
      read: true
    },
    { 
      id: 3, 
      type: 'ticket', 
      title: "Ticket confirmé",
      message: "Votre achat de ticket pour le Tirage Spécial Weekend a été confirmé.", 
      time: "Il y a 1 jour",
      read: true
    },
    { 
      id: 4, 
      type: 'info', 
      title: "Mise à jour des règles",
      message: "Les conditions générales du service ont été mises à jour. Veuillez les consulter.", 
      time: "Il y a 3 jours",
      read: true
    },
    { 
      id: 5, 
      type: 'alert', 
      title: "Rappel de tirage",
      message: "Le tirage Jackpot Surprise aura lieu dans 24 heures. N'oubliez pas de valider votre participation.", 
      time: "Il y a 5 jours",
      read: false
    },
    { 
      id: 6, 
      type: 'win', 
      title: "Petit gain !",
      message: "Votre ticket C345678 a gagné 25€ lors du Jackpot Surprise.", 
      time: "Il y a 2 semaines",
      read: true
    },
  ];

  const displayedNotifications = showAll ? notifications : notifications.slice(0, 3);

  // Fonction pour obtenir l'icône en fonction du type de notification
  const getIcon = (type: string) => {
    switch (type) {
      case 'win':
        return <FaTrophy className="text-yellow-400" />;
      case 'draw':
        return <FaBell className="text-blue-400" />;
      case 'ticket':
        return <FaTicketAlt className="text-purple-400" />;
      case 'info':
        return <FaInfoCircle className="text-cyan-400" />;
      case 'alert':
        return <FaExclamationCircle className="text-red-400" />;
      default:
        return <FaBell className="text-blue-400" />;
    }
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        when: "beforeChildren",
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -10 },
    visible: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -10, transition: { duration: 0.2 } }
  };

  return (
    <motion.div 
      className="bg-indigo-800/40 backdrop-blur-sm rounded-xl p-5 shadow-lg border border-blue-700/30"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="flex justify-between items-center mb-5">
        <div className="flex items-center">
          <FaBell className="text-blue-400 mr-2" />
          <h2 className="text-xl font-semibold text-white">Notifications</h2>
          <div className="ml-2 w-5 h-5 rounded-full bg-red-500 flex items-center justify-center text-xs font-bold">
            2
          </div>
        </div>
        <motion.button 
          className="text-sm text-blue-300 hover:text-white"
          onClick={() => setShowAll(!showAll)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          {showAll ? "Voir moins" : "Voir tout"}
        </motion.button>
      </div>
      
      <AnimatePresence initial={false}>
        <div className="space-y-3">
          {displayedNotifications.map((notification) => (
            <motion.div 
              key={notification.id}
              className={`p-3 rounded-lg ${notification.read ? 'bg-indigo-900/30' : 'bg-indigo-700/30 border-l-4 border-blue-500'} transition-all`}
              variants={itemVariants}
              whileHover={{ backgroundColor: 'rgba(79, 70, 229, 0.25)' }}
              layout
            >
              <div className="flex">
                <div className="mr-3 mt-1 w-8 h-8 rounded-full bg-indigo-900/70 flex items-center justify-center">
                  {getIcon(notification.type)}
                </div>
                <div>
                  <h4 className={`font-medium ${notification.read ? 'text-white' : 'text-blue-200'} text-sm`}>
                    {notification.title}
                  </h4>
                  <p className="text-xs text-blue-300 my-1">
                    {notification.message}
                  </p>
                  <div className="flex items-center text-xs text-blue-400">
                    <span>{notification.time}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </AnimatePresence>
      
      {/* Actions */}
      <div className="flex items-center justify-between mt-4 pt-4 border-t border-blue-800/30">
        <motion.button
          className="text-sm text-blue-300 hover:text-white flex items-center"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Marquer tout comme lu
        </motion.button>
        
        <motion.button
          className="text-sm text-blue-300 hover:text-white flex items-center"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Paramètres
        </motion.button>
      </div>
    </motion.div>
  );
};

export default NotificationPanel;
