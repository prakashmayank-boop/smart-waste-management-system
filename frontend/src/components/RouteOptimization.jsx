import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BiNavigation, BiMap, BiTrendingUp, BiTimeFive, BiTargetLock, BiStats } from 'react-icons/bi';
import { FaTruckMoving, FaRecycle, FaBiohazard } from 'react-icons/fa';
import { fetchOptimizedRoute } from '../services/api';

const RouteOptimization = () => {
  const [routeData, setRouteData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadRoute = async () => {
      const data = await fetchOptimizedRoute();
      if (data) {
        setRouteData(data);
      }
      setLoading(false);
    };

    loadRoute();
    const interval = setInterval(loadRoute, 3000); // 3s real-time refresh
    return () => clearInterval(interval);
  }, []);

  const route = routeData?.route || [];
  const analytics = routeData?.analytics || {};

  // Define fixed coordinates for the 2 bins and disposal center on our grid
  const nodePositions = {
    'BIN_01': { x: 100, y: 50 },
    'BIN_02': { x: 300, y: 150 },
    'BASE': { x: 20, y: 100 },
    'CENTER': { x: 450, y: 80 }
  };

  // Build a dynamic path based on the prioritized route
  const getDynamicPath = () => {
    if (route.length === 0) return "M 20 100 H 450";
    
    let path = `M ${nodePositions.BASE.x} ${nodePositions.BASE.y}`;
    route.forEach(node => {
      const pos = nodePositions[node.binId] || { x: 200, y: 100 };
      path += ` L ${pos.x} ${pos.y}`;
    });
    path += ` L ${nodePositions.CENTER.x} ${nodePositions.CENTER.y}`;
    return path;
  };

  const dynamicPath = getDynamicPath();

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="glass-card rounded-3xl p-6 border border-white/5 flex flex-col h-full bg-[#0B1220]/50 backdrop-blur-xl"
    >
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-primary/10 border border-primary/20 rounded-xl">
            <BiNavigation className="text-2xl text-primary animate-pulse" />
          </div>
          <div>
            <h3 className="text-xl font-black text-white">Smart Route Optimization</h3>
            <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold opacity-60">AI-Powered Logic: P = 0.5O + 0.25F + 0.15R - 0.1D</p>
          </div>
        </div>
        <div className="flex flex-col items-end">
          <span className="px-3 py-1 bg-primary/20 border border-primary/30 rounded-full text-[10px] text-primary font-black tracking-tighter">
            {route.length > 0 ? 'NEURAL ENGINE ACTIVE' : 'CALIBRATING'}
          </span>
        </div>
      </div>

      {/* Dynamic Route Visualization */}
      <div className="relative w-full h-48 bg-black/40 rounded-3xl border border-white/5 mb-6 overflow-hidden group/map">
        {/* Grid Background Effect */}
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#22C55E 0.5px, transparent 0.5px)', backgroundSize: '15px 15px' }}></div>
        
        <div className="absolute inset-0 flex items-center justify-center">
          {route.length > 0 ? (
            <div className="relative w-full h-full">
              {/* Animated Path */}
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 500 200" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="routeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#22C55E" stopOpacity="0.2" />
                    <stop offset="100%" stopColor="#06B6D4" stopOpacity="0.8" />
                  </linearGradient>
                </defs>
                
                {/* Static Shadow Path */}
                <path d={dynamicPath} stroke="#ffffff05" strokeWidth="6" fill="none" />
                
                {/* Animated Dash Path */}
                <motion.path 
                  d={dynamicPath} 
                  stroke="url(#routeGradient)" 
                  strokeWidth="2" 
                  fill="none" 
                  strokeDasharray="10, 5"
                  animate={{ strokeDashoffset: [0, -30] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                />
              </svg>

              {/* Truck Animation */}
              <motion.div 
                animate={{ 
                   offsetDistance: ["0%", "100%"]
                }}
                transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
                style={{ 
                  offsetPath: `path('${dynamicPath}')`,
                  position: 'absolute',
                  top: 0,
                  left: 0
                }}
                className="text-primary text-3xl"
              >
                <div className="relative -translate-x-1/2 -translate-y-1/2">
                  <FaTruckMoving className="filter drop-shadow-[0_0_15px_#22C55E]" />
                  <div className="absolute -top-1 -right-1 w-2 h-2 bg-cyan-400 rounded-full animate-ping"></div>
                </div>
              </motion.div>

              {/* Node Markers */}
              {route.map((node, i) => {
                 const pos = nodePositions[node.binId];
                 return (
                   <div 
                     key={node.binId}
                     className="absolute bg-black/60 backdrop-blur-md border border-white/20 p-2 rounded-lg -translate-x-1/2 -translate-y-1/2 group/node"
                     style={{ 
                       left: `${(pos.x / 500) * 100}%`, 
                       top: `${(pos.y / 200) * 100}%` 
                     }}
                   >
                    <p className="text-[8px] font-black text-primary uppercase leading-none">{node.binId}</p>
                    <div className={`w-2 h-2 rounded-full mx-auto mt-1 border border-white/20 ${i === 0 ? 'bg-primary' : 'bg-cyan-500'}`}></div>
                    <div className="absolute -inset-2 bg-primary/20 rounded-full blur-xl opacity-0 group-hover/node:opacity-100 transition-opacity"></div>
                   </div>
                 );
              })}
              
              {/* Disposal Center Marker */}
              <div 
                className="absolute bg-secondary/20 backdrop-blur-md border border-secondary/40 p-2 rounded-lg -translate-x-1/2 -translate-y-1/2"
                style={{ 
                   left: `${(nodePositions.CENTER.x / 500) * 100}%`, 
                   top: `${(nodePositions.CENTER.y / 200) * 100}%` 
                }}
              >
                  <p className="text-[8px] font-black text-secondary uppercase leading-none">Center</p>
                  <FaRecycle className="text-[10px] text-secondary mx-auto mt-1" />
              </div>
            </div>
          ) : (
            <div className="text-center">
               <BiTargetLock className="text-4xl text-gray-700 mx-auto mb-2 animate-spin-slow" />
               <p className="text-[10px] text-gray-600 font-bold uppercase tracking-widest">Scanning Grid for Optimal Path</p>
            </div>
          )}
        </div>
        
        {/* Status Overlay */}
        <div className="absolute bottom-4 left-4 bg-black/80 backdrop-blur-md px-4 py-1.5 rounded-xl border border-white/10 shadow-2xl">
          <p className="text-[10px] text-gray-300 flex items-center gap-2 font-bold uppercase tracking-wider">
            <div className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse"></div>
            {route.length > 0 ? `Optimizing ${route.length} Target Nodes` : 'System Standby'}
          </p>
        </div>
      </div>

      {/* Route Sequence / Collection Order */}
      <div className="space-y-4 flex-1 overflow-y-auto custom-scrollbar pr-2 max-h-[220px]">
        <AnimatePresence>
          {route.map((node, index) => (
            <motion.div 
              key={node.binId}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ delay: index * 0.1 }}
              className="relative flex items-start space-x-4 group/point"
            >
              <div className="absolute left-4 top-8 w-0.5 h-12 bg-gradient-to-b from-primary/50 to-transparent opacity-10"></div>
              
              {/* Order Number */}
              <div className={`z-10 w-8 h-8 rounded-xl flex items-center justify-center border-2 transition-all shadow-[0_0_15px_rgba(34,197,94,0.1)] ${
                index === 0 ? 'bg-primary/20 border-primary text-primary scale-110' : 'bg-white/5 border-white/10 text-white/40'
              }`}>
                <span className="text-[10px] font-black">{index + 1}</span>
              </div>

              {/* Node Card */}
              <div className={`flex-1 rounded-2xl p-4 border transition-all ${
                index === 0 ? 'bg-primary/5 border-primary/20 shadow-[0_0_20px_rgba(34,197,94,0.05)]' : 'bg-white/5 border-white/5 hover:border-white/10'
              }`}>
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-sm font-black text-white flex items-center gap-2">
                      {node.binId}
                      {node.organic > 60 && <FaBiohazard className="text-alert text-xs animate-bounce" title="High Organic Content" />}
                    </h4>
                    <p className="text-[10px] text-gray-500 font-bold uppercase tracking-tighter opacity-60">
                      Score: <span className="text-primary">{node.score}</span> | Dist: {node.distance}km
                    </p>
                  </div>
                  <div className="text-right">
                    <span className={`text-[8px] font-black px-2 py-0.5 rounded-md uppercase tracking-tighter ${
                      node.urgency === 'Critical' ? 'bg-alert/20 text-alert animate-pulse' : 
                      node.urgency === 'Medium' ? 'bg-yellow-500/20 text-yellow-500' : 
                      'bg-primary/20 text-primary'
                    }`}>{node.urgency}</span>
                    <p className="text-[8px] text-gray-500 mt-1 font-bold">{node.overflowTiming}</p>
                  </div>
                </div>

                {/* Mini Stats Bar */}
                <div className="mt-3 flex gap-2 overflow-hidden">
                   <div className="flex-1 h-1 bg-white/5 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${node.fill}%` }}
                        className="h-full bg-cyan-500"
                      />
                   </div>
                   <div className="flex-1 h-1 bg-white/5 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${node.organic}%` }}
                        className="h-full bg-primary"
                      />
                   </div>
                </div>
                <div className="flex justify-between mt-1">
                   <span className="text-[7px] text-gray-600 font-bold">FILL: {node.fill}%</span>
                   <span className="text-[7px] text-gray-600 font-bold text-right">ORGANIC: {node.organic}%</span>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        
        {/* Final Stop */}
        <div className="relative flex items-start space-x-4 opacity-40">
            <div className="z-10 w-8 h-8 rounded-xl flex items-center justify-center border-2 border-secondary/30 bg-secondary/10 text-secondary">
              <FaRecycle className="text-[10px]" />
            </div>
            <div className="flex-1 rounded-2xl p-3 border border-white/5 bg-white/5">
                <p className="text-[10px] font-black text-white">Disposal Center Alpha</p>
                <p className="text-[8px] text-gray-500 font-bold uppercase">Final Route Termination</p>
            </div>
        </div>
      </div>

      {/* Intelligence Metrics */}
      <div className="mt-4 pt-4 border-t border-white/5 flex justify-center">
        <div className="bg-white/5 py-2 px-4 rounded-xl border border-white/5 text-center group hover:bg-secondary/5 transition-colors">
          <p className="text-[7px] text-gray-500 font-black uppercase tracking-widest mb-0.5 opacity-60">Optimization Status</p>
          <div className="flex items-center justify-center gap-1.5">
            <BiStats className="text-secondary text-sm" />
            <p className="text-xs font-black text-secondary uppercase tracking-tight">AI Core Active</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default RouteOptimization;
