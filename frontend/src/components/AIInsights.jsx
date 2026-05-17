import React from 'react';
import { BiTrendingUp, BiBarChartAlt2, BiTargetLock } from 'react-icons/bi';
import { motion } from 'framer-motion';

const AIInsights = ({ insights }) => {
  if (!insights) return null;

  return (
    <div className="glass p-6 rounded-xl border border-gray-800 relative overflow-hidden h-full flex flex-col">
      <div className="absolute top-0 right-0 w-40 h-40 bg-blue-500/10 rounded-full blur-3xl -mr-10 -mt-10"></div>
      
      <div className="flex items-center space-x-3 mb-6 relative z-10">
        <BiTargetLock className="text-3xl text-blue-400 drop-shadow-[0_0_8px_rgba(96,165,250,0.8)]" />
        <h3 className="text-lg font-semibold text-gray-100">Predictive Analytics</h3>
      </div>

      <div className="grid grid-cols-2 gap-4 relative z-10 flex-1">
        
        <motion.div 
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className="bg-gray-800/40 p-4 rounded-lg border border-gray-700/50 flex flex-col justify-center"
        >
          <div className="flex items-center gap-2 text-gray-400 mb-2">
            <BiBarChartAlt2 className="text-blue-400" />
            <span className="text-xs uppercase font-semibold">City Average</span>
          </div>
          <span className="text-2xl font-bold text-gray-100">{insights.averageFill}%</span>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
          className="bg-gray-800/40 p-4 rounded-lg border border-gray-700/50 flex flex-col justify-center"
        >
          <div className="flex items-center gap-2 text-gray-400 mb-2">
            <BiTrendingUp className={`text-lg ${insights.overallTrend === 'Increasing' ? 'text-red-400' : 'text-green-400'}`} />
            <span className="text-xs uppercase font-semibold">Trend</span>
          </div>
          <span className="text-lg font-bold text-gray-100">{insights.overallTrend}</span>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
          className="bg-gray-800/40 p-4 rounded-lg border border-gray-700/50 col-span-2"
        >
          <div className="flex items-center justify-between">
             <div className="flex flex-col">
               <span className="text-xs uppercase font-semibold text-gray-400 mb-1">Most Critical Target</span>
               <span className="text-lg font-bold text-red-400">{insights.mostCriticalBin !== "None" ? `Bin ${insights.mostCriticalBin}` : "All Clear"}</span>
             </div>
             <div className="flex flex-col items-end">
               <span className="text-xs uppercase font-semibold text-gray-400 mb-1">At Risk Count</span>
               <span className="text-xl font-bold text-gray-100">{insights.criticalBinsCount}</span>
             </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
};

export default AIInsights;
