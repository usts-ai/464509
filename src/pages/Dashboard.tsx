import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import StatCard from '../components/StatCard';
import RecentDraws from '../components/RecentDraws';
import UpcomingDraw from '../components/UpcomingDraw';
import ActivityChart from '../components/ActivityChart';
import ParticipationHistory from '../components/ParticipationHistory';
import NotificationPanel from '../components/NotificationPanel';

const Dashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-indigo-900 via-blue-900 to-indigo-800 text-white">
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-grow px-4 lg:px-8 py-6">
        {/* Hero Section */}
        <motion.div 
          className="mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-2 text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-200">
            Bienvenue sur votre Tableau de Bord
          </h1>
          <p className="text-blue-200 text-lg md:text-xl">
            Suivez vos tirages et participations en temps réel
          </p>
        </motion.div>

        {/* Stats Overview */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-8"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          <StatCard 
            title="Participations" 
            value="24" 
            change="+12%" 
            icon="ticket" 
            variants={fadeInUp}
          />
          <StatCard 
            title="Gains Totaux" 
            value="245 €" 
            change="+85 €" 
            icon="money" 
            variants={fadeInUp}
          />
          <StatCard 
            title="Tirages Gagnants" 
            value="3" 
            change="+1" 
            icon="trophy" 
            variants={fadeInUp}
          />
          <StatCard 
            title="Tirages à Venir" 
            value="5" 
            change="" 
            icon="calendar" 
            variants={fadeInUp}
          />
        </motion.div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column */}
          <motion.div 
            className="lg:col-span-2 space-y-6"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {/* Featured Draw */}
            <UpcomingDraw />
            
            {/* Activity Chart */}
            <ActivityChart />
            
            {/* Recent Draws */}
            <RecentDraws />
          </motion.div>
          
          {/* Right Column */}
          <motion.div 
            className="space-y-6"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            {/* Notifications */}
            <NotificationPanel />
            
            {/* Participation History */}
            <ParticipationHistory />
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Dashboard;
