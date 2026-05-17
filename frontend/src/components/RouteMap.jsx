import React from 'react';
import { BiMapAlt } from 'react-icons/bi';

const RouteMap = () => {
  return (
    <div className="glass p-6 rounded-xl border border-gray-800 h-full flex flex-col relative overflow-hidden group">
      <div className="flex justify-between items-center mb-4 relative z-10">
        <h3 className="text-lg font-semibold text-gray-100 flex items-center gap-2">
          <BiMapAlt className="text-primary" />
          Smart Route Optimization
        </h3>
        <span className="text-xs font-medium px-2 py-1 bg-primary/20 text-primary rounded-md">Live</span>
      </div>
      
      {/* Map Placeholder Container */}
      <div className="flex-1 w-full bg-gray-900/50 rounded-lg border border-gray-700/50 relative overflow-hidden flex items-center justify-center min-h-[250px]">
        
        {/* Decorative Grid Background simulating a map */}
        <div className="absolute inset-0 opacity-20" 
             style={{ backgroundImage: 'radial-gradient(#4B5563 1px, transparent 1px)', backgroundSize: '20px 20px' }}>
        </div>

        {/* Dummy Nodes */}
        <div className="absolute top-1/4 left-1/4 w-4 h-4 bg-primary rounded-full shadow-[0_0_15px_rgba(34,197,94,0.8)] z-10 animate-pulse"></div>
        <div className="absolute bottom-1/3 left-1/2 w-4 h-4 bg-alert rounded-full shadow-[0_0_15px_rgba(239,68,68,0.8)] z-10 animate-pulse"></div>
        <div className="absolute top-1/2 right-1/4 w-4 h-4 bg-yellow-500 rounded-full shadow-[0_0_15px_rgba(234,179,8,0.8)] z-10 animate-pulse"></div>

        {/* Dummy Route Line (SVG) */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" preserveAspectRatio="none">
           <path 
             d="M 25% 25% L 50% 66% L 75% 50%" 
             fill="none" 
             stroke="#3B82F6" 
             strokeWidth="2" 
             strokeDasharray="5,5" 
             className="opacity-60"
           />
        </svg>

        {/* Truck Icon moving (CSS Animation) */}
        <div className="absolute top-1/4 left-1/4 w-6 h-6 bg-secondary rounded-sm z-20 shadow-lg flex items-center justify-center text-xs"
             style={{ 
               offsetPath: 'path("M 25% 25% L 50% 66% L 75% 50%")',
               animation: 'moveTruck 10s linear infinite',
             }}>
          🚚
        </div>
        
        <style jsx>{`
          @keyframes moveTruck {
            0% { offset-distance: 0%; }
            100% { offset-distance: 100%; }
          }
        `}</style>

        <div className="relative z-30 bg-gray-900/80 backdrop-blur-sm px-4 py-2 rounded-lg border border-gray-700 text-sm text-gray-400 group-hover:opacity-0 transition-opacity duration-300">
          Interactive Map Integration Pending
        </div>
      </div>
    </div>
  );
};

export default RouteMap;
