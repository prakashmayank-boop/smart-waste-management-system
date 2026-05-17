import React from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'react-icons/bi';

const StatsCard = ({ stat, index }) => {
  const IconComponent = Icons[stat.icon];

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      whileHover={{ y: -5 }}
      className="glass-card p-6 rounded-3xl border border-white/5 flex items-center justify-between"
    >
      <div className="space-y-1">
        <p className="text-gray-400 text-xs font-bold tracking-wider uppercase opacity-70">{stat.title}</p>
        <h3 className="text-4xl font-black text-white">{stat.value}</h3>
      </div>
      <div className={`p-4 rounded-2xl bg-white/5 border border-white/5 shadow-inner ${stat.color}`}>
        {IconComponent && <IconComponent className="text-3xl filter drop-shadow-[0_0_8px_currentColor]" />}
      </div>
    </motion.div>

  );
};

export default StatsCard;
