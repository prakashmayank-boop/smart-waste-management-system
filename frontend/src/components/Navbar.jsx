import React from 'react';
import { BiBell, BiUserCircle } from 'react-icons/bi';

const Navbar = () => {
  const [time, setTime] = React.useState(new Date());

  React.useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <nav className="glass sticky top-0 z-50 w-full px-6 py-4 flex justify-between items-center mb-6 rounded-b-xl">
      <div className="flex items-center space-x-2">
        <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white font-bold text-xl">
          S
        </div>
        <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
          SmartWaste
        </span>
      </div>

      <div className="hidden md:flex items-center space-x-4 bg-black/30 px-4 py-2 rounded-full border border-primary/20">
        <div className="relative">
          <div className="w-2 h-2 bg-primary rounded-full"></div>
          <div className="absolute inset-0 w-2 h-2 bg-primary rounded-full animate-ping"></div>
        </div>
        <span className="text-xs font-bold text-primary tracking-widest uppercase">Live System Active</span>
        <div className="flex space-x-1 h-3 items-end">
          <div className="w-0.5 bg-primary/40 h-1 animate-pulse"></div>
          <div className="w-0.5 bg-primary/60 h-2 animate-pulse" style={{ animationDelay: '0.2s' }}></div>
          <div className="w-0.5 bg-primary/40 h-1.5 animate-pulse" style={{ animationDelay: '0.4s' }}></div>
          <div className="w-0.5 bg-primary/80 h-3 animate-pulse" style={{ animationDelay: '0.1s' }}></div>
        </div>
      </div>

      <div className="flex items-center space-x-6 text-gray-300">

        <div className="hidden md:flex flex-col items-end">
          <span className="text-sm font-bold text-white leading-none">
            {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
          </span>
          <span className="text-[10px] text-gray-500 uppercase tracking-wider mt-1">
            {time.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
          </span>
        </div>
        
        <button className="relative p-2 hover:bg-gray-800 rounded-full transition-colors">
          <BiBell className="text-2xl" />
          <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-alert rounded-full border-2 border-[#0B1220]"></span>
        </button>
        
        <button className="flex items-center space-x-2 p-2 hover:bg-gray-800 rounded-lg transition-colors">
          <BiUserCircle className="text-2xl" />
          <span className="hidden md:block text-sm font-medium">Admin</span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
