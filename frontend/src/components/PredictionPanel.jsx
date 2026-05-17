import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BiBrain } from 'react-icons/bi';
import { fetchPredictions } from '../services/api';

const PredictionPanel = ({ setInsights, setPredictionsData }) => {
  const [predictions, setPredictions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPredictions = async () => {
      const data = await fetchPredictions();
      if (data) {
        setPredictions(data.predictions || []);
        if (setInsights && data.insights) {
          setInsights(data.insights);
        }
        if (setPredictionsData) {
          setPredictionsData(data.predictions || []);
        }
      }
      setLoading(false);
    };

    loadPredictions();
    const interval = setInterval(loadPredictions, 5000); // 5-second refresh
    return () => clearInterval(interval);
  }, [setInsights]);

  return (
    <div className="glass p-6 rounded-xl border border-gray-800 relative overflow-hidden h-full flex flex-col group">
      {/* AI Glow Effect */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl -mr-10 -mt-10 animate-pulse group-hover:bg-primary/20 transition-colors duration-700"></div>
      
      {/* Scanning Line Effect */}
      <div className="absolute left-0 top-0 w-full h-[2px] bg-gradient-to-r from-transparent via-primary/40 to-transparent animate-[scan_3s_linear_infinite] z-20"></div>

      <div className="flex items-center space-x-3 mb-6 relative z-10">
        <div className="p-2 bg-primary/10 rounded-lg border border-primary/20">
          <BiBrain className="text-2xl text-primary drop-shadow-[0_0_8px_rgba(34,197,94,0.8)]" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-gray-100">AI Intelligence</h3>
          <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Neural Analysis Active</p>
        </div>
      </div>

      <div className="space-y-3 relative z-10 flex-1 overflow-y-auto pr-2 custom-scrollbar">
        {loading ? (
          <div className="flex flex-col items-center justify-center h-full space-y-3">
             <div className="w-8 h-8 border-2 border-primary/30 border-t-primary rounded-full animate-spin"></div>
             <div className="text-gray-400 text-xs animate-pulse font-mono">CALIBRATING_MODELS...</div>
          </div>
        ) : predictions.length === 0 ? (
          <div className="text-gray-500 text-xs text-center py-10 italic">No prediction streams detected.</div>
        ) : (
          predictions.map((pred, index) => (
            <motion.div 
              key={pred.binId}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex flex-col bg-gray-900/60 p-3 rounded-xl border border-gray-800/50 hover:border-primary/30 transition-all duration-300 group/item"
            >
              <div className="flex items-start space-x-3 mb-2">
                <div className={`mt-1.5 w-2.5 h-2.5 rounded-full flex-shrink-0 ${
                  pred.riskLevel === 'Critical' ? 'bg-alert shadow-[0_0_10px_rgba(239,68,68,0.8)] animate-pulse' : 
                  pred.riskLevel === 'Medium' ? 'bg-yellow-500 shadow-[0_0_10px_rgba(234,179,8,0.8)]' : 
                  'bg-primary shadow-[0_0_10px_rgba(34,197,94,0.8)]'
                }`}></div>
                <div className="flex-1">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-sm text-gray-100 group-hover/item:text-primary transition-colors">Bin {pred.binId}</span>
                    <div className="flex items-center space-x-2">
                       <span className="text-[10px] text-gray-500 font-mono">FILL</span>
                       <span className={`text-xs font-bold ${pred.currentFill > 80 ? 'text-alert' : 'text-gray-300'}`}>{Math.round(pred.currentFill)}%</span>
                    </div>
                  </div>
                  <p className="text-[11px] text-gray-400 mt-1 line-clamp-1">{pred.message}</p>
                </div>
              </div>
              <div className="ml-5 flex justify-between items-center">
                <div className="text-[10px] text-blue-400 font-bold bg-blue-500/10 px-2 py-0.5 rounded-md border border-blue-500/20">
                  EST: {pred.predictedOverflowTime}
                </div>
                <div className="text-[9px] text-gray-600 font-mono">
                  RATE: +{pred.growthRatePerHour}%/h
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
};

export default PredictionPanel;
