import React from 'react';
import { motion } from 'framer-motion';
import { FaTicketAlt, FaMoneyBillWave, FaTrophy, FaCalendarAlt } from 'react-icons/fa';

interface StatCardProps {
  title: string;
  value: string;
  change: string;
  icon: string;
  variants?: any;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, change, icon, variants }) => {
  const getIcon = () => {
    switch (icon) {
      case 'ticket':
        return <FaTicketAlt className="text-blue-400" />;
      case 'money':
        return <FaMoneyBillWave className="text-green-400" />;
      case 'trophy':
        return <FaTrophy className="text-amber-400" />;
      case 'calendar':
        return <FaCalendarAlt className="text-purple-400" />;
      default:
        return <FaTicketAlt className="text-blue-400" />;
    }
  };

  const isPositiveChange = change.startsWith('+');

  return (
    <motion.div
      className="bg-indigo-800/60 backdrop-blur-sm rounded-xl p-5 shadow-lg hover:shadow-xl transition-all border border-blue-700/30"
      variants={variants}
      whileHover={{ 
        y: -5,
        boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.2)",
        background: "rgba(67, 56, 202, 0.7)"
      }}
    >
      <div className="flex justify-between items-start mb-3">
        <div className="w-10 h-10 rounded-lg bg-indigo-700/50 flex items-center justify-center text-xl">
          {getIcon()}
        </div>
        {change && (
          <div className={`text-xs font-medium px-2 py-1 rounded-full flex items-center ${isPositiveChange ? 'text-green-300 bg-green-900/30' : 'text-red-300 bg-red-900/30'}`}>
            {change}
          </div>
        )}
      </div>
      <h3 className="text-sm text-blue-200 mb-1">{title}</h3>
      <div className="text-2xl font-bold text-white">{value}</div>
      <div className="mt-2 h-1 w-full bg-indigo-700/30 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-blue-400 to-indigo-500"
          initial={{ width: 0 }}
          animate={{ width: '75%' }}
          transition={{ duration: 1, delay: 0.5 }}
        />
      </div>
    </motion.div>
  );
};

export default StatCard;
