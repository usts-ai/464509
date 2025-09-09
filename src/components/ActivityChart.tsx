import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Legend
} from 'recharts';
import { FaChartLine, FaChartBar, FaExchangeAlt } from 'react-icons/fa';

const ActivityChart: React.FC = () => {
  const [chartType, setChartType] = useState<'area' | 'bar'>('area');
  const [timeRange, setTimeRange] = useState<'week' | 'month' | 'year'>('month');
  
  // Données mockées pour le graphique d'activité
  const weeklyData = [
    { name: 'Lun', participations: 4, gains: 0 },
    { name: 'Mar', participations: 3, gains: 50 },
    { name: 'Mer', participations: 6, gains: 0 },
    { name: 'Jeu', participations: 2, gains: 20 },
    { name: 'Ven', participations: 8, gains: 100 },
    { name: 'Sam', participations: 10, gains: 0 },
    { name: 'Dim', participations: 5, gains: 75 }
  ];
  
  const monthlyData = [
    { name: 'Sem 1', participations: 15, gains: 50 },
    { name: 'Sem 2', participations: 22, gains: 120 },
    { name: 'Sem 3', participations: 18, gains: 75 },
    { name: 'Sem 4', participations: 25, gains: 0 }
  ];
  
  const yearlyData = [
    { name: 'Jan', participations: 45, gains: 150 },
    { name: 'Fév', participations: 52, gains: 220 },
    { name: 'Mars', participations: 38, gains: 75 },
    { name: 'Avr', participations: 65, gains: 300 },
    { name: 'Mai', participations: 48, gains: 180 },
    { name: 'Juin', participations: 70, gains: 250 },
    { name: 'Juil', participations: 55, gains: 125 },
    { name: 'Août', participations: 75, gains: 350 },
    { name: 'Sept', participations: 40, gains: 100 }
  ];
  
  // Sélectionnez les données en fonction de la plage de temps
  const getChartData = () => {
    switch (timeRange) {
      case 'week':
        return weeklyData;
      case 'month':
        return monthlyData;
      case 'year':
        return yearlyData;
      default:
        return monthlyData;
    }
  };

  const data = getChartData();

  return (
    <motion.div 
      className="bg-indigo-800/40 backdrop-blur-sm rounded-xl p-5 shadow-lg border border-blue-700/30"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-5 gap-4">
        <h2 className="text-xl font-semibold text-white">Activité et Performance</h2>
        
        <div className="flex space-x-2 self-end">
          {/* Toggle Chart Type Button */}
          <motion.button 
            onClick={() => setChartType(chartType === 'area' ? 'bar' : 'area')}
            className="p-2 bg-indigo-700/60 rounded-lg text-blue-300 hover:text-white transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            title={`Changer pour graphique ${chartType === 'area' ? 'à barres' : 'en aire'}`}
          >
            <FaExchangeAlt />
          </motion.button>
          
          {/* Time Range Buttons */}
          <div className="bg-indigo-700/60 rounded-lg overflow-hidden flex">
            {(['week', 'month', 'year'] as const).map((range) => (
              <motion.button
                key={range}
                onClick={() => setTimeRange(range)}
                className={`px-3 py-1.5 text-xs font-medium ${
                  timeRange === range 
                    ? 'bg-blue-600 text-white' 
                    : 'text-blue-300 hover:text-white'
                }`}
                whileTap={{ scale: 0.95 }}
              >
                {range === 'week' ? '7J' : range === 'month' ? '1M' : '1A'}
              </motion.button>
            ))}
          </div>
        </div>
      </div>
      
      <div className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          {chartType === 'area' ? (
            <AreaChart
              data={data}
              margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
            >
              <defs>
                <linearGradient id="colorParticipations" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366F1" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#6366F1" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorGains" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10B981" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#10B981" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#4B5563" opacity={0.2} />
              <XAxis 
                dataKey="name" 
                tick={{ fill: '#94A3B8' }} 
                axisLine={{ stroke: '#4B5563', opacity: 0.3 }}
              />
              <YAxis 
                tick={{ fill: '#94A3B8' }} 
                axisLine={{ stroke: '#4B5563', opacity: 0.3 }}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1E293B', 
                  borderColor: '#4B5563',
                  borderRadius: '0.5rem',
                  color: '#F1F5F9'
                }}
              />
              <Legend 
                verticalAlign="top" 
                height={36}
                formatter={(value) => <span className="text-blue-200">{value === 'participations' ? 'Participations' : 'Gains (€)'}</span>}
              />
              <Area 
                type="monotone" 
                dataKey="participations" 
                stroke="#6366F1" 
                fillOpacity={1} 
                fill="url(#colorParticipations)" 
                activeDot={{ r: 8 }}
              />
              <Area 
                type="monotone" 
                dataKey="gains" 
                stroke="#10B981" 
                fillOpacity={1} 
                fill="url(#colorGains)" 
              />
            </AreaChart>
          ) : (
            <BarChart
              data={data}
              margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#4B5563" opacity={0.2} />
              <XAxis 
                dataKey="name" 
                tick={{ fill: '#94A3B8' }} 
                axisLine={{ stroke: '#4B5563', opacity: 0.3 }}
              />
              <YAxis 
                tick={{ fill: '#94A3B8' }} 
                axisLine={{ stroke: '#4B5563', opacity: 0.3 }}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#1E293B', 
                  borderColor: '#4B5563',
                  borderRadius: '0.5rem',
                  color: '#F1F5F9'
                }}
              />
              <Legend 
                verticalAlign="top" 
                height={36}
                formatter={(value) => <span className="text-blue-200">{value === 'participations' ? 'Participations' : 'Gains (€)'}</span>}
              />
              <Bar dataKey="participations" name="Participations" fill="#6366F1" radius={[4, 4, 0, 0]} />
              <Bar dataKey="gains" name="Gains (€)" fill="#10B981" radius={[4, 4, 0, 0]} />
            </BarChart>
          )}
        </ResponsiveContainer>
      </div>
      
      {/* Stats Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-5">
        {[
          { label: 'Total participations', value: '172', icon: <FaChartBar className="text-blue-400" />, change: '+12%' },
          { label: 'Gains moyens', value: '42 €', icon: <FaChartLine className="text-green-400" />, change: '+5%' }
        ].map((stat, index) => (
          <motion.div 
            key={index}
            className="bg-indigo-900/40 rounded-lg p-3 flex items-center"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + index * 0.1 }}
          >
            <div className="w-8 h-8 rounded-lg bg-indigo-700/50 flex items-center justify-center mr-3">
              {stat.icon}
            </div>
            <div>
              <p className="text-xs text-blue-300">{stat.label}</p>
              <div className="flex items-center">
                <p className="text-lg font-bold text-white mr-2">{stat.value}</p>
                <span className="text-xs font-medium text-green-400">{stat.change}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default ActivityChart;
