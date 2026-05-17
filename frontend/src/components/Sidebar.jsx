import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { BiHomeAlt, BiMap, BiChart, BiBell, BiLogOut } from 'react-icons/bi';
import { motion } from 'framer-motion';

const Sidebar = () => {
  const navigate = useNavigate();
  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: <BiHomeAlt /> },
    { name: 'Analytics', path: '/analytics', icon: <BiChart /> },
    { name: 'Alerts', path: '/alerts', icon: <BiBell /> },
  ];

  const handleLogout = () => {
    // Perform any logout logic here (clear tokens, etc.)
    navigate('/');
  };

  return (
    <aside className="hidden lg:flex flex-col w-64 glass-card h-[calc(100vh-2rem)] m-4 rounded-3xl sticky top-4 border-white/5">
      <div className="p-8 pb-2">
        <h2 className="text-[10px] uppercase text-gray-500 font-black tracking-[0.2em] opacity-50">System Console</h2>
      </div>
      
      <nav className="flex-1 px-4 space-y-3 mt-6">
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center space-x-3 px-5 py-4 rounded-2xl transition-all duration-500 group relative ${
                isActive
                  ? 'bg-primary/10 text-primary border border-primary/20 shadow-[0_0_20px_rgba(34,197,94,0.15)]'
                  : 'text-gray-500 hover:bg-white/5 hover:text-gray-200 border border-transparent'
              }`
            }
          >
            {({ isActive }) => (
              <>
                {isActive && (
                  <motion.div 
                    layoutId="activeGlow"
                    className="absolute inset-0 bg-primary/5 rounded-2xl blur-md"
                  />
                )}
                <span className={`text-2xl transition-transform duration-300 group-hover:scale-110 ${isActive ? 'filter drop-shadow-[0_0_8px_currentColor]' : ''}`}>
                  {item.icon}
                </span>
                <span className="font-black text-xs uppercase tracking-wider">{item.name}</span>
                {isActive && <div className="absolute right-4 w-1.5 h-1.5 bg-primary rounded-full shadow-[0_0_8px_#22C55E]"></div>}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="p-6 border-t border-white/5">
        <button 
          onClick={handleLogout}
          className="flex items-center space-x-3 px-5 py-4 w-full rounded-2xl text-gray-500 hover:bg-red-500/10 hover:text-red-400 border border-transparent hover:border-red-500/20 transition-all duration-300 group"
        >
          <BiLogOut className="text-xl group-hover:rotate-12 transition-transform" />
          <span className="font-black text-xs uppercase tracking-wider">Terminate Session</span>
        </button>
      </div>
    </aside>

  );
};

export default Sidebar;
