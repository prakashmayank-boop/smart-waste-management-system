import React from 'react';
import { motion } from 'framer-motion';

const ClassificationCard = ({ binId, organic, inorganic, lastUpdated }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card p-6 rounded-3xl border border-white/5 relative overflow-hidden h-full"
    >
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-black text-white tracking-tight uppercase">Waste Analysis: {binId}</h3>
        <div className="flex flex-col items-end">
          <span className="text-[10px] text-gray-400 uppercase tracking-widest">Live Status</span>
          <span className="text-[10px] text-primary font-bold animate-pulse uppercase">Active Monitoring</span>
        </div>
      </div>

      <div className="space-y-6">
        {/* Organic Progress */}
        <div>
          <div className="flex justify-between items-end mb-2">
            <span className="text-sm font-bold text-green-400 uppercase">Organic Waste</span>
            <span className="text-xl font-black text-green-400">{organic}%</span>
          </div>
          <div className="w-full bg-white/5 rounded-full h-3 overflow-hidden border border-white/5 p-[1px]">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${organic}%` }}
              transition={{ duration: 1, ease: "circOut" }}
              className="h-full rounded-full bg-gradient-to-r from-green-600 to-green-400 shadow-[0_0_10px_rgba(34,197,94,0.3)]"
            />
          </div>
        </div>

        {/* Inorganic Progress */}
        <div>
          <div className="flex justify-between items-end mb-2">
            <span className="text-sm font-bold text-blue-400 uppercase">Inorganic Waste</span>
            <span className="text-xl font-black text-blue-400">{inorganic}%</span>
          </div>
          <div className="w-full bg-white/5 rounded-full h-3 overflow-hidden border border-white/5 p-[1px]">
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: `${inorganic}%` }}
              transition={{ duration: 1, ease: "circOut" }}
              className="h-full rounded-full bg-gradient-to-r from-blue-600 to-blue-400 shadow-[0_0_10px_rgba(59,130,246,0.3)]"
            />
          </div>
        </div>
      </div>

      <div className="mt-8 pt-6 border-t border-white/5 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-ping"></div>
          <span className="text-[10px] font-mono text-gray-400">SENSOR_ID: MST_01</span>
        </div>
        <span className="text-[10px] font-mono text-gray-500 opacity-60">UPDATED: {lastUpdated}</span>
      </div>
    </motion.div>
  );
};

export default ClassificationCard;
