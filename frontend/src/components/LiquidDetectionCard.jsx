import React from 'react';
import { motion } from 'framer-motion';
import { BiDroplet, BiXCircle, BiCheckShield } from 'react-icons/bi';

const LiquidDetectionCard = ({ liquidData }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="glass-card p-6 rounded-3xl border border-white/5 relative overflow-hidden h-full bg-gradient-to-br from-blue-900/10 to-transparent"
    >
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-black text-white tracking-tight uppercase flex items-center gap-2">
          <BiDroplet className="text-blue-400" /> Liquid Analysis
        </h3>
        <div className="px-3 py-1 bg-blue-500/10 rounded-full border border-blue-500/20">
          <span className="text-[10px] text-blue-400 font-bold uppercase tracking-wider">Single Node Sync</span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {liquidData.map((bin, index) => (
          <div key={bin.binId} className="relative">
            <div className={`p-4 rounded-2xl border ${bin.detected ? 'border-red-500/30 bg-red-500/5' : 'border-emerald-500/30 bg-emerald-500/5'} transition-all duration-500`}>
              <div className="flex justify-between items-start mb-4">
                <div>
                  <p className="text-[10px] text-gray-400 uppercase font-bold tracking-widest">Sensor Node</p>
                  <h4 className="text-lg font-black text-white">{bin.binId}</h4>
                </div>
                {bin.detected ? (
                  <BiXCircle className="text-2xl text-red-500 animate-pulse" />
                ) : (
                  <BiCheckShield className="text-2xl text-emerald-500" />
                )}
              </div>

              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${bin.detected ? 'bg-red-500/20 text-red-400' : 'bg-emerald-500/20 text-emerald-400'}`}>
                  <BiDroplet className={`text-2xl ${bin.detected ? 'animate-bounce' : ''}`} />
                </div>
                <div>
                  <p className="text-xs font-bold text-gray-300 uppercase">Detection State</p>
                  <p className={`text-sm font-black ${bin.detected ? 'text-red-400' : 'text-emerald-400'}`}>
                    {bin.detected ? 'LIQUID DETECTED' : 'DRY / OPTIMAL'}
                  </p>
                </div>
              </div>

              {bin.detected && (
                <div className="mt-4 p-2 bg-red-500/10 rounded-lg border border-red-500/10">
                  <p className="text-[10px] text-red-300/80 leading-tight">
                    Warning: Moisture levels exceeded threshold. Possible contamination or leakage detected in {bin.binId}.
                  </p>
                </div>
              )}
            </div>
            
            {/* Background Decorative Element */}
            <div className={`absolute -right-2 -bottom-2 w-16 h-16 rounded-full blur-3xl opacity-20 ${bin.detected ? 'bg-red-500' : 'bg-emerald-500'}`}></div>
          </div>
        ))}
      </div>

      <div className="mt-6 pt-4 border-t border-white/5 flex justify-between items-center text-[10px] font-mono text-gray-500">
        <div className="flex items-center gap-1">
          <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>
          <span>HYDROSENSE_CORE_V2</span>
        </div>
        <span>SYSTEM_SCAN: {new Date().toLocaleTimeString()}</span>
      </div>
    </motion.div>
  );
};

export default LiquidDetectionCard;
