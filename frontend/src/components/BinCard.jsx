import React from 'react';
import { motion } from 'framer-motion';
import { BiTrash } from 'react-icons/bi';

const BinCard = ({ bin }) => {
  const isCritical = bin.level >= 80;
  const isWarning = bin.level >= 50 && bin.level < 80;
  
  const statusColor = isCritical 
    ? 'bg-alert shadow-[0_0_15px_rgba(239,68,68,0.3)]' 
    : isWarning 
      ? 'bg-yellow-500 shadow-[0_0_15px_rgba(234,179,8,0.3)]' 
      : 'bg-primary shadow-[0_0_15px_rgba(34,197,94,0.3)]';

  const barColor = isCritical ? 'bg-alert' : isWarning ? 'bg-yellow-500' : 'bg-primary';

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -8, transition: { duration: 0.2 } }}
      className="glass-card p-6 rounded-3xl border border-white/5 relative overflow-hidden group"
    >
      {/* Glow Effect */}
      <div className={`absolute -top-24 -right-24 w-48 h-48 rounded-full blur-[80px] opacity-20 transition-opacity group-hover:opacity-40 ${isCritical ? 'bg-alert' : 'bg-primary'}`}></div>

      <div className="flex justify-between items-start mb-6 relative z-10">
        <div>
          <h3 className="text-xl font-black text-white tracking-tight">{bin.name}</h3>
          <p className="text-[10px] text-gray-500 mt-1 flex items-center gap-1 font-mono uppercase tracking-widest">
            <span className="w-1.5 h-1.5 rounded-full bg-gray-600"></span> {bin.location}
          </p>
        </div>
        <div className={`p-3 rounded-2xl ${statusColor} bg-opacity-20 backdrop-blur-xl border border-white/10`}>
          <BiTrash className={`text-2xl ${isCritical ? 'text-alert' : isWarning ? 'text-yellow-500' : 'text-primary'}`} />
        </div>
      </div>

      <div className="mt-8 relative z-10">
        <div className="flex justify-between items-end mb-3">
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">Current Capacity</span>
          <span className={`text-2xl font-black ${isCritical ? 'text-alert' : 'text-white'}`}>{bin.level}%</span>
        </div>
        <div className="w-full bg-white/5 rounded-full h-3 overflow-hidden border border-white/5 p-[1px]">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${bin.level}%` }}
            transition={{ duration: 1.5, ease: "circOut" }}
            className={`h-full rounded-full relative ${barColor}`}
          >
            <div className="absolute inset-0 bg-white/20 animate-pulse-slow"></div>
          </motion.div>
        </div>
      </div>

      <div className="mt-6 pt-6 border-t border-white/5 flex justify-between items-center relative z-10">
        <div className="flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full animate-pulse ${isCritical ? 'bg-alert' : 'bg-primary'}`}></div>
          <span className={`text-[10px] font-bold uppercase tracking-widest ${isCritical ? 'text-alert' : 'text-primary'}`}>
            {bin.status}
          </span>
        </div>
        <span className="text-[9px] font-mono text-gray-500 opacity-60">ID: {bin.binId || 'REF_00'} • {bin.lastUpdated}</span>
      </div>
    </motion.div>

  );
};

export default BinCard;
